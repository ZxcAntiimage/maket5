import ProductContent from '@/Components/MainContent/ProductContent'
import { products } from '@/lib/productsData'

export async function generateStaticParams() {
  const categories = Array.from(new Set(products.map(product => product.category)))
  const allCategories = Array.from(new Set([...categories, 'all']))
  return allCategories.map(category => ({ category }))
}

interface RouteParams {
  category: string
}

interface PageProps {
  params: Promise<RouteParams>
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function ProductPage({ params }: PageProps) {
  const { category } = await params
  return <ProductContent />
}