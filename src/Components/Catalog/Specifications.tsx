"use client"
import React from 'react'
import card from "../../../public/images/img.png"
import card2 from "../../../public/images/image2.png"
import card3 from "../../../public/images/img3.png"
import subcard from "../../../public/images/subcard.png"
import subcard2 from "../../../public/images/subcard2.png"
import Link from 'next/link'
import { Button } from '@mui/material'
import ExportedImage from 'next-image-export-optimizer'

export default function Specifications() {
  const specifications = [
    { id: 1, name: "Диапазон входа", value: "1-45 мм" },
    { id: 2, name: "Размеры изделия", value: "63х37х48 см" },
    { id: 3, name: "Среднее производство", value: "Свыше 500 кг" },
    { id: 4, name: "Мощность двигателя", value: "1,5 кВт" },
    { id: 5, name: "Напряжение", value: "220 Вольт" }
  ]

  const relatedProducts = [
    { 
      id: '1', 
      title: "S2-3 Автоматический мини", 
      price: "34 990 ₽", 
      oldPrice: "24 450 ₽", 
      image: card, 
      subImage: subcard,
      specs: [
        { name: "Вес", value: "13кг" },
        { name: "Двигатель", value: "180 Вт" },
        { name: "Диам. обраб.", value: "от 1,5 до 25мм" }
      ]
    },
    { 
      id: '2', 
      title: "S2-3 Автоматический мини", 
      price: "34 990 ₽", 
      oldPrice: "24 450 ₽", 
      image: card, 
      subImage: subcard,
      specs: [
        { name: "Вес", value: "13кг" },
        { name: "Двигатель", value: "180 Вт" },
        { name: "Диам. обраб.", value: "от 1,5 до 25мм" }
      ]
    },
    { 
      id: '3', 
      title: "S2-3 Автоматический мини", 
      price: "34 990 ₽", 
      image: card3,
      specs: [
        { name: "Вес", value: "13кг" },
        { name: "Двигатель", value: "180 Вт" },
        { name: "Диам. обраб.", value: "от 1,5 до 25мм" }
      ]
    },
    { 
      id: '4', 
      title: "S2-3 Автоматический мини", 
      price: "34 990 ₽", 
      oldPrice: "24 450 ₽", 
      image: card2, 
      subImage: subcard2,
      specs: [
        { name: "Вес", value: "13кг" },
        { name: "Двигатель", value: "180 Вт" },
        { name: "Диам. обраб.", value: "от 1,5 до 25мм" }
      ]
    },
  ]

  const buttonStyles = {
    width: { xs: "100%", sm: "249px" },
    height: "44px",
    backgroundColor: "#202226",
    '&:hover': {
      backgroundColor: "#202226",
      opacity: 0.9
    }
  }

  return (
    <div className='px-4 sm:px-10 mb-10 sm:mb-16'>
      {/* Specifications Section */}
      <section className='mb-10 sm:mb-16'>
        <h2 className="text-2xl font-bold text-[#161616] mb-6">Характеристики</h2>
        <div className='w-full sm:w-[692px] bg-white rounded-lg p-4 sm:p-6'>
          {specifications.map((spec, index) => (
            <React.Fragment key={spec.id}>
              <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center py-3'>
                <p className="text-base text-[#757575] mb-2 sm:mb-0 sm:mr-4">{spec.name}</p>
                <p className="text-base text-[#161616] font-medium">{spec.value}</p>
              </div>
              {index < specifications.length - 1 && (
                <hr className='border-[#E9E9E9] my-2 sm:my-3' />
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Related Products Section */}
      <section>
        <h2 className="text-2xl font-bold text-[#161616] mb-6">С этим товаром также смотрят</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {relatedProducts.map((product) => (
            <div key={product.id} className='bg-[#F4F5F8] rounded-lg p-2 h-full sm:h-[512px]'>
              <div className="relative w-full h-[200px] bg-white rounded-t-lg overflow-hidden">
                <ExportedImage
                  src={product.image}
                  alt={product.title}
                  width={273}
                  height={200}
                  className="w-full h-full object-cover"
                />
                {product.subImage && (
                  <div className="absolute top-0 left-0 w-full h-[100px] flex items-center justify-center">
                    <ExportedImage
                      src={product.subImage}
                      alt="Product variant"
                      width={product.id === '1' ? 122 : 173}
                      height={product.id === '1' ? 23 : 24}
                      className="object-contain"
                    />
                  </div>
                )}
              </div>
              
              <div className='p-4 sm:p-5'>
                <h3 className="text-base text-[#161616] mt-2 sm:mt-5 mb-4">{product.title}</h3>
                
                <div className='space-y-2 mb-4 sm:mb-6'>
                  {product.specs.map((spec, index) => (
                    <React.Fragment key={index}>
                      <div className='flex justify-between'>
                        <span className="text-sm text-[#757575]">{spec.name}</span>
                        <span className="text-sm text-[#000]">{spec.value}</span>
                      </div>
                      {index < product.specs.length - 1 && (
                        <hr className='border-[#E9E9E9]' />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6'>
                  <div className='flex items-center'>
                    <p className="text-xl font-bold text-[#161616]">{product.price}</p>
                    {product.oldPrice && (
                      <p className="text-sm text-[#757575] ml-2 line-through">{product.oldPrice}</p>
                    )}
                  </div>
                </div>

                <Button 
                  variant="contained" 
                  sx={buttonStyles}
                  className='w-full'
                  component={Link}
                  href={`/catalog/all/${product.id}`}
                  disableRipple
                >
                  <span className='text-white text-base sm:text-[16px]'>Купить</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}