import React from 'react'
import { AppBar, Toolbar, Button, useMediaQuery } from '@mui/material'
import ExportedImage from "next-image-export-optimizer"
import Link from 'next/link'
import { useAppDispatch, useAppSelector } from '@/store/hooks/hooks'
import { nextSlide, prevSlide } from '@/store/slices/carouselSlice'

export default function Carousel() {
  const dispatch = useAppDispatch()
  const { items, currentIndex } = useAppSelector(state => state.carousel)
  const currentItem = items[currentIndex]
  const isMobile = useMediaQuery('(max-width:768px)')

  return (
    <div className='mb-[60px] md:mb-[120px]'>
      <AppBar position='relative' elevation={0} sx={{
        pl: { xs: "16px", md: "40px" },
        pr: { xs: "16px", md: "40px" },
        width: "100%",
        maxHeight: { xs: "auto", md: "560px" },
        backgroundColor: "#202226"
      }}>
        <Toolbar>
          <div className='flex flex-col w-full'>
            <div className='flex flex-col md:flex-row justify-between'>
              <div className='flex flex-col mt-[20px] md:mt-[40px] mb-[40px] md:mb-[88px]'>
                <p className="title mb-[16px] md:mb-[32px] text-white text-[24px] md:text-[40px]">
                  {currentItem.title}
                </p>
                <div className='flex flex-col gap-2 md:gap-4 max-w-[452px] w-full'>
                  <div className='flex flex-col'>
                    <div className='flex flex-row justify-between w-full'>
                      <p className="description1 text-[14px] md:text-[16px] text-[#9F9F9F]">
                        {currentItem.description1}
                      </p>
                      <p className="subDescription1 text-[14px] md:text-[16px] text-white">
                        {currentItem.subDescription1}
                      </p>
                    </div>
                    <hr className='w-full border-[#3E3E3E] my-1 md:my-2' />
                  </div>
                  
                  <div className='flex flex-col'>
                    <div className='flex flex-row justify-between w-full'>
                      <p className="description2 text-[14px] md:text-[16px] text-[#9F9F9F]">
                        {currentItem.description2}
                      </p>
                      <p className="subDescription2 text-[14px] md:text-[16px] text-white">
                        {currentItem.subDescription2}
                      </p>
                    </div>
                    <hr className='w-full border-[#3E3E3E] my-1 md:my-2' />
                  </div>
                  
                  <div className='flex flex-col'>
                    <div className='flex flex-row justify-between w-full'>
                      <p className="description3 text-[14px] md:text-[16px] text-[#9F9F9F]">
                        {currentItem.description3}
                      </p>
                      <p className="subDescription3 text-[14px] md:text-[16px] text-white">
                        {currentItem.subDescription3}
                      </p>
                    </div>
                    <hr className='w-full border-[#3E3E3E] my-1 md:my-2' />
                  </div>
                  
                  <p className="text-white text-[18px] md:text-[24px]">
                    {currentItem.price}
                  </p>
                </div>
              </div>
              <div className='bg-white flex items-center justify-center max-w-full md:max-w-[608px] mt-0 md:mt-[16px] mb-4 md:mb-0'>
                <ExportedImage 
                  src={currentItem.image} 
                  alt={currentItem.title} 
                  width={isMobile ? 300 : 528} 
                  height={isMobile ? 200 : 372}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = "/images/default-image.png";
                  }}
                />
              </div>
            </div>
            
            <div className='flex flex-row items-center justify-between mt-4'>
              <Button sx={{
                width: { xs: "100px", md: "129px" },
                height: "44px",
                px: "12px",
                py: "12px",
                backgroundColor: "white",
                marginBottom: { xs: "20px", md: "40px" },
                '&:hover': {
                  backgroundColor: "#e0e0e0"
                }
              }}>
                <Link 
                  className='text-[#161616] text-[14px] md:text-[16px]' 
                  href="#"
                >
                  Подробнее
                </Link>
              </Button>
              
              <div className='flex items-center gap-2'>
                <Button 
                  onClick={() => dispatch(prevSlide())}
                  sx={{
                    minWidth: '44px',
                    height: '44px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.2)'
                    }
                  }}
                >
                  &lt;
                </Button>
                <Button 
                  onClick={() => dispatch(nextSlide())}
                  sx={{
                    minWidth: '44px',
                    height: '44px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.2)'
                    }
                  }}
                >
                  &gt;
                </Button>
              </div>
            </div>
          </div>
        </Toolbar>
      </AppBar>
    </div>
  )
}