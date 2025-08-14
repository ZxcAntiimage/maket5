"use client"
import React from 'react'
import ExportedImage from 'next-image-export-optimizer'
import card from "../../../../public/images/img3.png"
import card2 from "../../../../public/images/img.png"
import card3 from "../../../../public/images/image2.png"
import subcard from "../../../../public/images/subcard.png"
import subcard2 from "../../../../public/images/subcard2.png"
import { Button, useMediaQuery, useTheme } from '@mui/material'
import Link from 'next/link'

const AllProduct = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const products = [
    { id: '1', title: "S2-3 Автоматический мини", price: "34 990 ₽", oldPrice: "24 450 ₽", image: card, subImage: subcard },
    { id: '2', title: "S2-3 Автоматический мини", price: "34 990 ₽", oldPrice: "24 450 ₽", image: card2, subImage: subcard2 },
    { id: '3', title: "S2-3 Автоматический мини", price: "34 990 ₽", image: card3 },
    { id: '4', title: "S2-3 Автоматический мини", price: "34 990 ₽", oldPrice: "24 450 ₽", image: card2, subImage: subcard2 },
    { id: '5', title: "S2-3 Автоматический мини", price: "34 990 ₽", image: card3 },
    { id: '6', title: "S2-3 Автоматический мини", price: "34 990 ₽", image: card, subImage: subcard },
    { id: '7', title: "S2-3 Автоматический мини", price: "34 990 ₽", image: card, subImage: subcard },
    { id: '8', title: "S2-3 Автоматический мини", price: "34 990 ₽", oldPrice: "24 450 ₽", image: card2, subImage: subcard2 },
    { id: '9', title: "S2-3 Автоматический мини", price: "34 990 ₽", image: card3 }
  ]

  return (
    <div className={`grid ${isMobile ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'} gap-4 w-full`}>
      {products.map((product) => (
        <div key={product.id} className={`bg-[#F4F5F8] ${isMobile ? 'h-auto' : 'h-[512px]'} rounded-lg p-2 flex flex-col`}>
          <div className="relative w-full h-[200px] aspect-[1.365] bg-white">
            <ExportedImage
              src={product.image}
              alt="Main product"
              fill
              className="object-contain"
            />
            {product.subImage && (
              <div className="absolute top-0 left-0 w-[175px] h-[24px]">
                <ExportedImage
                  src={product.subImage}
                  alt="Product variant"
                  fill
                  className="object-contain"
                  style={{ objectPosition: 'left top' }}
                />
              </div>
            )}
          </div>
          <div className='mx-2 sm:mx-5 flex-grow flex flex-col'>
            <p className="title text-[#161616] mt-[20px] text-[16px] mb-[16px]">{product.title}</p>
            <div className='flex flex-col flex-grow'>
              <div className='flex flex-row items-center justify-between'>
                <p className="des text-[#757575] text-[14px]">Вес</p>
                <p className="subdes text-[#000] text-[14px]">13кг</p>
              </div>
              <hr className='border border-[#E9E9E9]' />
              <div className='flex flex-row items-center justify-between'>
                <p className="des text-[#757575] text-[14px]">Двигатель</p>
                <p className="subdes text-[#000] text-[14px]">180 Вт</p>
              </div>
              <hr className='border border-[#E9E9E9]' />
              <div className='flex flex-row items-center justify-between'>
                <p className="des text-[#757575] text-[14px]">Диам. обраб.</p>
                <p className="subdes text-[#000] text-[14px]">от 1,5 до 25мм</p>
              </div>
              <hr className='border border-[#E9E9E9]' />

              <div className='mb-[20px] flex flex-row items-center mt-auto'>
                <p className="price text-[#161616] text-[20px] font-bold">{product.price}</p>
                {product.oldPrice && (
                  <p className="oldprice text-[14px] text-[#757575] ml-2 line-through">{product.oldPrice}</p>
                )}
              </div>
              <div className='flex mx-auto w-full'>
                <Button 
                  disableRipple 
                  variant='contained' 
                  sx={{
                    backgroundColor: "#202226",
                    width: "100%",
                    height: "44px",
                  }}
                  component={Link}
                  href={`/catalog/all/${product.id}`}
                >
                  <span className='text-white text-[16px]'>Купить</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AllProduct