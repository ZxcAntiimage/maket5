import React from 'react'
import card from "../../../public/images/img.png"
import card2 from "../../../public/images/image2.png"
import card3 from "../../../public/images/img3.png"
import subcard from "../../../public/images/subcard.png"
import subcard2 from "../../../public/images/subcard2.png"
import Link from 'next/link'
import { Button } from '@mui/material'
import ExportedImage from 'next-image-export-optimizer'

export default function Video() {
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
    <div className='px-4 sm:px-6 lg:px-8 mb-10 sm:mb-16'>
      {/* Video Section */}
      <section className='max-w-[1240px] mx-auto mb-10 sm:mb-16'>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#161616] mb-6 sm:mb-8">
          Видео
        </h2>
        <div className='relative pb-[56.25%] h-0 overflow-hidden rounded-lg shadow-md'>
          <iframe
            className='absolute top-0 left-0 w-full h-full'
            src="https://www.youtube.com/embed/X2JrvRSBaro"
            title="Демонстрация работы оборудования"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading='lazy'
          ></iframe>
        </div>
      </section>

      {/* Related Products Section */}
      <section className='max-w-[1240px] mx-auto'>
        <h2 className="text-2xl font-bold text-[#161616] mb-6 sm:mb-8">С этим товаром также смотрят</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {relatedProducts.map((product) => (
            <div key={product.id} className='bg-[#F4F5F8] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow'>
              <div className="relative w-full h-0 pb-[73.26%] bg-white">
                <ExportedImage
                  src={product.image}
                  alt={product.title}
                  fill
                  className="absolute top-0 left-0 w-full h-full object-cover"
                />
                {product.subImage && (
                  <div className="absolute top-0 left-0 w-full h-[30%] flex items-center justify-center">
                    <ExportedImage
                      src={product.subImage}
                      alt="Вариант продукта"
                      width={product.id === '1' ? 122 : 173}
                      height={product.id === '1' ? 23 : 24}
                      className="object-contain"
                    />
                  </div>
                )}
              </div>
              
              <div className='p-4 sm:p-5'>
                <h3 className="text-base sm:text-[16px] text-[#161616] font-medium mb-3 sm:mb-4">{product.title}</h3>
                
                <div className='space-y-2 mb-4 sm:mb-5'>
                  {product.specs.map((spec, index) => (
                    <React.Fragment key={index}>
                      <div className='flex justify-between'>
                        <span className="text-sm text-[#757575]">{spec.name}</span>
                        <span className="text-sm text-[#000] font-medium">{spec.value}</span>
                      </div>
                      {index < product.specs.length - 1 && (
                        <hr className='border-[#E9E9E9]' />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className='flex items-center mb-4 sm:mb-5'>
                  <p className="text-xl font-bold text-[#161616]">{product.price}</p>
                  {product.oldPrice && (
                    <p className="text-sm text-[#757575] ml-2 line-through">{product.oldPrice}</p>
                  )}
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