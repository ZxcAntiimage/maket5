import React from 'react'
import ExportedImage from 'next-image-export-optimizer'
import img from "../../../public/images/img9.png"
import img2 from "../../../public/images/img10.png"
import img3 from "../../../public/images/img11.png"
import img4 from "../../../public/images/img12.png"
import { Button } from '@mui/material'
import card from "../../../public/images/img.png"
import card2 from "../../../public/images/image2.png"
import card3 from "../../../public/images/img3.png"
import subcard from "../../../public/images/subcard.png"
import subcard2 from "../../../public/images/subcard2.png"
import Link from 'next/link'

export default function SpareParts() {
  const spareParts = [
    { 
      id: '1', 
      title: "Звездочка для цепи", 
      price: "600 ₽", 
      image: img 
    },
    { 
      id: '2', 
      title: "Кнопка Стопа аварийная", 
      price: "500 ₽", 
      image: img2 
    },
    { 
      id: '3', 
      title: "Рукоятка", 
      price: "200 ₽", 
      image: img3 
    },
    { 
      id: '4', 
      title: "Нож дисковый", 
      price: "400 ₽", 
      image: img4 
    },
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
      {/* Spare Parts Section */}
      <section className='mb-10 sm:mb-16'>
        <h2 className="text-2xl font-bold text-[#161616] mb-6">Запасные части</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'>
          {spareParts.map((part) => (
            <div key={part.id} className='bg-[#F4F5F8] rounded-xl p-2 sm:p-0 h-full sm:h-[512px]'>
              <div className='p-2 sm:p-0'>
                <ExportedImage 
                  className='mx-auto mt-2 mb-4 sm:mb-5' 
                  width={273} 
                  height={200} 
                  alt={part.title} 
                  src={part.image}
                />
              </div>
              <div className='px-4 sm:px-5 pb-4 sm:pb-5'>
                <h3 className="text-base sm:text-[16px] text-[#161616] mb-4 sm:mb-[156px]">{part.title}</h3>
                <p className="text-xl sm:text-[20px] text-[#161616] mb-4 sm:mb-5">{part.price}</p>
                <Button 
                  variant="contained" 
                  sx={buttonStyles}
                  className='w-full sm:w-[249px]'
                >
                  <span className='text-white text-base sm:text-[16px]'>Купить</span>
                </Button>
              </div>
            </div>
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