import ProductCard from '@/Components/Catalog/ProductCard';
import { products } from '@/lib/productsData';
import { notFound } from 'next/navigation';

// Определяем типы для параметров маршрута
interface RouteParams {
  category: string;
  productId: string;
}

// Обновляем интерфейс PageProps
interface PageProps {
  params: Promise<RouteParams>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { productId, category } = await params;
  
  const product = products.find(p => {
    const sameId = String(p.id) === String(productId)
    if (!sameId) return false
    if (category === 'all') return true
    return p.category === category
  });

  if (!product) {
    notFound();
  }

  return <ProductCard product={product} />;
}

// Исправленная функция generateStaticParams
export async function generateStaticParams() {
  const withRealCategory = products.map(product => ({
    category: product.category,
    productId: String(product.id),
  }))
  const withAllCategory = products.map(product => ({
    category: 'all',
    productId: String(product.id),
  }))
  return [...withRealCategory, ...withAllCategory]
}
