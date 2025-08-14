"use client"
import React from 'react'
import ExportedImage from 'next-image-export-optimizer'
import Link from 'next/link'
import { Button } from '@mui/material'
import card from "../../../public/images/img.png"
import card2 from "../../../public/images/image2.png"
import card3 from "../../../public/images/img3.png"
import subcard from "../../../public/images/subcard.png"
import subcard2 from "../../../public/images/subcard2.png"

export default function Description() {
  const products = [
    { 
      id: '1', 
      title: "S2-3 Автоматический мини", 
      price: "34 990 ₽", 
      oldPrice: "24 450 ₽", 
      image: card, 
      subImage: subcard, 
    },
    { 
      id: '2', 
      title: "S2-3 Автоматический мини", 
      price: "34 990 ₽", 
      oldPrice: "24 450 ₽", 
      image: card, 
      subImage: subcard,  
    },
    { 
      id: '3', 
      title: "S2-3 Автоматический мини", 
      price: "34 990 ₽", 
      image: card3, 
    },
    { 
      id: '4', 
      title: "S2-3 Автоматический мини", 
      price: "34 990 ₽", 
      oldPrice: "24 450 ₽", 
      image: card2, 
      subImage: subcard2, 
    },
  ]

  const icons = [
    {
      title: "Доставка по всей России",
      description: "Отправим товар транспортной компанией или почтовым отправлением (оплата при получении)",
      image: "/images/icon4.png"
    },
    {
      title: "Гарантия на всё",
      description: "Предоставляется гарантия сроком до 1 года со дня приобретения товара",
      image: "/images/icon6.png"
    }
  ]

  return (
    <div>
      <div className='flex flex-col md:flex-row justify-between items-start mb-[60px]'>
        <div className='max-w-[692px] flex flex-col'>
          <span className='mb-[24px]'>
            Универсальность этого станка состоит в том что на нем можно разделать не только обычные кабеля в пвх изоляции, но и бронированные кабеля до 45 мм диаметром. Это возможно за счет редуктора и небольшого оборота двигателя, ведь бронированные кабеля тяжелее прорезаются и нужно больше силы на то что бы протянуть кабель через отверстие. На станках же с ременной передачей и быстрой скоростью работы бронированный кабель просто-напросто застрянет в станке. 
          </span>
          <span className='mb-[24px] text-[#161616] text-[16px]'> 
            На станке 7 отверстий первые два не только режут кабель но и давят. Остальные отверстия режут кабель с Двух сторон, что облегчает работу оператора.
          </span>
          <span className='mb-[24px] text-[#161616] text-[16px]'>
            У станка есть амортизационные пружины которые давят на верхний вал. Во время работы, пропуская кабель через отверстия верхние валы приподнимается и прорезает изоляцию. Двумя барашками сверху можно регулировать силу давления и настроиться под определенную глубину изоляции кабеля.
          </span>
          <span className='mb-[24px] text-[#161616] text-[16px]'>
            Установлены сменные дисковые ножи которые в случае необходимости можно легко заменить. Так же легко заменить ремни станка, это основные расходные материалы в работе со станком
          </span>
          <span className='mb-[24px] text-[#161616] text-[16px]'>
            Установлены сменные дисковые ножи которые в случае необходимости можно легко заменить. Так же легко заменить ремни станка, это основные расходные материалы в работе со станком
          </span>
          <span className='text-[#161616] text-[16px]'>
            На нем есть три кнопки: Аварийный Стоп (сверху) - нужен для мгновенной остановки двигателя в случае если застрял кабель или перчатку оператора затянуло в отверстие, кнопка старта и кнопка стоп. Последние два нужно использовать в обычном режиме, Аварийный же только в крайнем случае иначе это привет к его быстрому износу.
          </span>
        </div>
        
        <div className='w-full md:w-auto mt-[30px] md:mt-0 md:ml-[32px]'>
          <div className='flex flex-col gap-[32px] w-full'>
            {icons.map((icon, index) => (
              <div key={index} className='w-full md:w-[389px] flex items-start'>
                <ExportedImage 
                  className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] flex-shrink-0" 
                  src={icon.image} 
                  alt=""
                  width={60}
                  height={60}
                />
                <div className="ml-[12px] md:ml-[16px]">
                  <p className="title text-[#161616] text-[16px] md:text-[20px] font-bold">
                    {icon.title}
                  </p>
                  <p className="sub-title text-[#757575] text-[14px] md:text-[16px] mt-[4px] md:mt-[8px]">
                    {icon.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <p className="title text-[#161616] text-[24px] font-bold mb-[24px]">С этим товаром также смотрят</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <div key={product.id} className='bg-[#F4F5F8] rounded-lg p-2 h-full sm:h-[512px]'>
              <div className="relative w-full h-[200px] bg-white">
                <ExportedImage
                  src={product.image}
                  alt="Main product"
                  width={273}
                  height={200}
                  className="object-contain w-full h-full"
                />
                {product.subImage && (
                  <div className="absolute top-0 left-0 w-full h-[100px]">
                    <ExportedImage
                      src={product.subImage}
                      alt="Product variant"
                      width={product.id === '1' ? 122 : 173}
                      height={product.id === '1' ? 23 : 24}
                      className="absolute inset-0 object-contain"
                    />
                  </div>
                )}
              </div>
              <div className='mx-5'>
                <p className="title text-[#161616] mt-[20px] text-[16px] mb-[16px]">{product.title}</p>
                <div className='flex flex-col'>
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

                  <div className='mb-[20px] flex flex-row items-center'>
                    <p className="price text-[#161616] text-[20px] mt-[52px] font-bold">{product.price}</p>
                    {product.oldPrice && (
                      <p className="oldprice text-[14px] text-[#757575] ml-2 mt-[52px] line-through">{product.oldPrice}</p>
                    )}
                  </div>
                  <div className='flex mx-auto'>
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
      </div>
    </div>
  )
}