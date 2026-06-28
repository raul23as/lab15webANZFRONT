export interface Product {
  id: number;
  nombre: string;
  precio: number;
  descripcion?: string;
  ImageUrl?: string;
  CategoryId?: number;
  Category?: Category;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
