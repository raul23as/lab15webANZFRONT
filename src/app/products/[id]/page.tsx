import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { API_URL } from '@/lib/api';
import { ApiResponse, Product } from '@/types/product';

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API_URL}/products/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;

    const data: ApiResponse<Product> = await res.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/"
        className="inline-block mb-6 text-gray-600 hover:text-gray-900 transition-colors"
      >
        Volver a products
      </Link>

      <div className="bg-white border border-gray-200 rounded-lg p-8">
        {product.ImageUrl && (
          <div className="relative mb-8 aspect-square max-h-[420px] w-full overflow-hidden rounded-md border border-gray-200 bg-gray-50">
            <Image
              src={product.ImageUrl}
              alt={product.nombre}
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-contain p-4"
              priority
            />
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-4">
          <h1 className="text-4xl font-bold text-gray-900">
            {product.nombre}
          </h1>
          {product.Category && (
            <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600">
              {product.Category.name}
            </span>
          )}
        </div>

        <div className="text-3xl font-bold text-gray-900 mb-6">
          S/ {product.precio}
        </div>

        {product.descripcion && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Descripcion
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {product.descripcion}
            </p>
          </div>
        )}

        <div className="pt-6 border-t border-gray-200 text-sm text-gray-500">
          ID del producto: {product.id}
        </div>
      </div>
    </div>
  );
}
