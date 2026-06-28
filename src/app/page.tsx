import Image from 'next/image';
import Link from 'next/link';
import { API_URL } from '@/lib/api';
import { ApiResponse, Category, Product } from '@/types/product';

async function getProducts(categoryId?: string) {
  try {
    const query = categoryId ? `?categoryId=${categoryId}` : '';
    const res = await fetch(`${API_URL}/products${query}`, { cache: 'no-store' });

    if (!res.ok) return [];

    const data: ApiResponse<Product[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

async function getCategories() {
  try {
    const res = await fetch(`${API_URL}/categories`, { cache: 'no-store' });

    if (!res.ok) return [];

    const data: ApiResponse<Category[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ categoryId?: string }>;
}) {
  const { categoryId } = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts(categoryId),
    getCategories(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-500 mt-2">Explora el catalogo por categoria.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/"
            className={`px-3 py-2 rounded-md border text-sm transition-colors ${
              !categoryId
                ? 'bg-gray-900 text-white border-gray-900'
                : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
            }`}
          >
            Todas
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/?categoryId=${category.id}`}
              className={`px-3 py-2 rounded-md border text-sm transition-colors ${
                categoryId === String(category.id)
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
              }`}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">No hay productos disponibles</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="overflow-hidden bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-shadow"
            >
              {product.ImageUrl && (
                <div className="relative aspect-[4/3] w-full border-b border-gray-100 bg-gray-50">
                  <Image
                    src={product.ImageUrl}
                    alt={product.nombre}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-4"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {product.nombre}
                  </h2>
                  {product.Category && (
                    <span className="shrink-0 rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">
                      {product.Category.name}
                    </span>
                  )}
                </div>
                <p className="text-gray-500 mb-4 line-clamp-3">
                  {product.descripcion || 'Sin descripcion'}
                </p>
                <p className="text-lg font-semibold text-gray-900">S/ {product.precio}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
