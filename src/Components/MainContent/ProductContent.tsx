'use client'
import { useAppDispatch } from '@/store/hooks/hooks'
import { useEffect } from 'react'
import { setProductPage } from '@/store/slices/navigationSlice'
import { useParams } from 'next/navigation'
import ProductCard from '../Catalog/ProductCard'
import { products } from '@/lib/productsData'
import ErrorMessage from '@/Components/UI/ErrorMessage'

export default function ProductContent({ productId: propProductId }: { productId?: string }) {
  const dispatch = useAppDispatch()
  const { productId: urlProductId } = useParams<{ productId: string }>()

  const resolvedProductId = propProductId ?? urlProductId

  useEffect(() => {
    if (resolvedProductId) {
      dispatch(setProductPage(resolvedProductId))
    }
    return () => {
      dispatch(setProductPage(null))
    }
  }, [dispatch, resolvedProductId])

  if (!resolvedProductId) {
    return (
      <div className='p-4 md:p-8'>
        <ErrorMessage
          title='Не указан ID товара'
          message='Похоже, произошла ошибка. Выберите товар из каталога, чтобы продолжить.'
          variant='warning'
          actionText='Перейти в каталог'
          actionHref='/catalog'
        />
      </div>
    )
  }

  const product = products.find(p => p.id === resolvedProductId)
  
  if (!product) {
    return (
      <div className='p-4 md:p-8'>
        <ErrorMessage
          title='Товар не найден'
          message={
            <>
              Проверьте корректность ссылки или вернитесь к каталогу для выбора товара.
            </>
          }
          variant='error'
          actionText='Вернуться в каталог'
          actionHref='/catalog'
        />
      </div>
    )
  }

  return <ProductCard product={product} />
}