'use client'
import React from 'react'
import { Button, IconButton } from '@mui/material'
import Link from 'next/link'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store/store'
import { decrementQty, incrementQty, removeItem } from '@/store/slices/cartSlice'

export default function CartContent() {
	 const items = useSelector((state: RootState) => state.cart.items)
	 const dispatch = useDispatch()

	 const total = items.reduce((s, i) => s + i.price * i.qty, 0)

	 return (
		 <div className='px-4 md:px-[40px] py-6 md:py-10'>
			 <h1 className='text-2xl md:text-4xl font-bold text-[#161616] mb-4 md:mb-8'>Корзина</h1>

			 {items.length === 0 ? (
				 <div className='bg-[#F4F5F8] rounded-xl p-6 md:p-10'>
					 <p className='text-[#757575] mb-4'>Ваша корзина пуста.</p>
					 <Button component={Link} href='/catalog' variant='contained' sx={{ backgroundColor: '#202226', textTransform: 'none' }}>
						 <span className='text-white'>Перейти в каталог</span>
					 </Button>
				 </div>
			 ) : (
				 <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
					 <div className='lg:col-span-2 space-y-4'>
						 {items.map(item => (
							 <div key={item.id} className='bg-[#F4F5F8] rounded-xl p-4 md:p-6 flex items-center gap-4'>
								 <div className='w-20 h-20 bg-white rounded-lg overflow-hidden flex items-center justify-center'>
									 {item.image && (
										 // eslint-disable-next-line @next/next/no-img-element
										 <img src={item.image} alt={item.title} className='object-contain w-full h-full' />
									 )}
								 </div>
								 <div className='flex-1'>
									 <p className='font-medium text-[#161616]'>{item.title}</p>
									 <p className='text-[#757575]'>{item.price.toLocaleString('ru-RU')} ₽</p>
								 </div>
								 <div className='flex items-center gap-2'>
									 <Button variant='outlined' onClick={() => dispatch(decrementQty(item.id))}>-</Button>
									 <span className='w-8 text-center'>{item.qty}</span>
									 <Button variant='outlined' onClick={() => dispatch(incrementQty(item.id))}>+</Button>
								 </div>
								 <IconButton aria-label='remove' onClick={() => dispatch(removeItem(item.id))}>
									 ✕
								 </IconButton>
							 </div>
						 ))}
					 </div>
					 <div className='bg-[#F4F5F8] rounded-xl p-4 md:p-6 h-fit'>
						 <p className='text-[#161616] text-lg font-semibold mb-2'>Итого</p>
						 <p className='text-2xl font-bold mb-4'>{total.toLocaleString('ru-RU')} ₽</p>
						 <Button fullWidth variant='contained' sx={{ backgroundColor: '#202226', textTransform: 'none' }}>
							 <span className='text-white'>Оформить заказ</span>
						 </Button>
					 </div>
				 </div>
			 )}
		 </div>
	 )
}


