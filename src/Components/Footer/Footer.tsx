'use client'
import React from 'react'
import { AppBar, Toolbar, Button, Link, useMediaQuery } from '@mui/material'
import ExportedImage from 'next-image-export-optimizer'
import icon from "../../../public/Logo.png"
import icon2 from "../../../public/images/icon13.png"
import icon3 from "../../../public/images/icon14.png"

export default function Footer() {
  const isMobile = useMediaQuery('(max-width:768px)')

  return (
    <AppBar 
      component="footer"
      position="static" 
      elevation={0} 
      sx={{
        px: { xs: "20px", md: "40px" },
        backgroundColor: "#F4F5F8",
        width: "100%",
        mt: "auto" // Это обеспечивает прилипание к низу
      }}
    >
      <Toolbar sx={{ 
        width: '100%', 
        flexDirection: 'column',
        alignItems: 'flex-start',
        py: 3
      }}>
        <div className='flex flex-col w-full'>
          <ExportedImage 
            className='my-[16px] md:my-[24px]' 
            src={icon} 
            alt="Логотип"
            width={isMobile ? 100 : 150}
            height={isMobile ? 24 : 36}
            style={{ alignSelf: 'flex-start' }}
          />
          <hr className='border border-[#E9E9E9] w-full mb-[24px] md:mb-[40px]' />
        </div>
        
        <div className='flex flex-col md:flex-row justify-between w-full gap-8'>
          <div className='flex flex-col'>
            <p className="text-[#161616] text-[18px] md:text-[24px] font-bold mb-[16px] md:mb-[24px]">
              Тураевское шоссе дом 17, д. <br />
              Островцы, Раменский район, <br />
              МО, Россия
            </p>
            <p className="text-[#161616] text-[18px] md:text-[24px] font-bold mb-[4px] md:mb-[8px]">
              +7 (800) 707-31-01
            </p>
            <p className="text-[#161616] text-[18px] md:text-[24px] font-bold mb-[16px] md:mb-[24px]">
              okoprom@gmail.com
            </p>
            <div className='flex flex-row mb-[30px] md:mb-[60px] gap-2'>
              <Button 
                sx={{
                  backgroundColor: "#202226", 
                  width: { xs: "100px", md: "119px" },
                  height: "44px",
                  borderRadius: "16px",
                  '&:hover': {
                    backgroundColor: "#303236"
                  }
                }}
              >
                <span className='text-white text-[14px] md:text-[16px]'>Whatsapp</span>
              </Button>
              <Button 
                sx={{
                  backgroundColor: "#202226",
                  width: { xs: "100px", md: "119px" },
                  height: "44px",
                  borderRadius: "16px",
                  '&:hover': {
                    backgroundColor: "#303236"
                  }
                }}
              >
                <span className='text-white text-[14px] md:text-[16px]'>Telegram</span>
              </Button>
            </div>
            <div className='flex flex-row items-center'>
              <ExportedImage 
                className='w-[36px] h-[36px] md:w-[44px] md:h-[44px]' 
                src={icon2} 
                alt="Соцсеть 1"
              />
              <ExportedImage 
                className='ml-[8px] mr-[16px] md:mr-[24px] w-[36px] h-[36px] md:w-[44px] md:h-[44px]' 
                src={icon3} 
                alt="Соцсеть 2"
              />
              <p className="text-[#757575] text-[14px] md:text-[16px]">
                Подписывайтесь на нас <br />
                в социальных сетях
              </p>
            </div>
          </div>

            <div className='flex flex-col md:flex-row gap-8 md:gap-16 mt-8 md:mt-0'>
            <div className='flex flex-col'>
              <Link href="/catalog" underline="none" sx={{
                color: "#161616",
                fontSize: { xs: "16px", md: "20px" },
                marginBottom: { xs: "16px", md: "32px" },
                fontWeight: "bold"
              }}>
                Наша продукция
              </Link>
              {["Станки для разделки кабеля", "Сепараторы", "Станок для разделки теплообменников", "Разделка радиаторов", "Запасные части", "Другое"].map((text, index) => (
                <Link 
                  key={index} 
                  href="/catalog" 
                  underline="hover" 
                  sx={{
                    marginBottom: { xs: "8px", md: "12px" },
                    color: "#161616",
                    fontSize: { xs: "14px", md: "16px" },
                  }}
                >
                  {text}
                </Link>
              ))}
            </div>
            <div className='flex flex-col'>
              <Link href="/delivery" underline="none" sx={{
                color: "#161616",
                fontSize: { xs: "16px", md: "20px" },
                marginBottom: { xs: "16px", md: "32px" },
                fontWeight: "bold"
              }}>
                Информация
              </Link>
              <Link href="/delivery" underline="hover" sx={{ marginBottom: { xs: "8px", md: "12px" }, color: "#161616", fontSize: { xs: "14px", md: "16px" } }}>Доставка и оплата</Link>
              <Link href="/warranty" underline="hover" sx={{ marginBottom: { xs: "8px", md: "12px" }, color: "#161616", fontSize: { xs: "14px", md: "16px" } }}>Гарантия</Link>
              <Link href="/?section=contacts" underline="hover" sx={{ marginBottom: { xs: "8px", md: "12px" }, color: "#161616", fontSize: { xs: "14px", md: "16px" } }}>Служба контроля качества</Link>
              <Link href="/?section=production" underline="hover" sx={{ marginBottom: { xs: "8px", md: "12px" }, color: "#161616", fontSize: { xs: "14px", md: "16px" } }}>Наше производство</Link>
              <Link href="/?section=about" underline="hover" sx={{ marginBottom: { xs: "8px", md: "12px" }, color: "#161616", fontSize: { xs: "14px", md: "16px" } }}>О компании</Link>
              <Link href="/?section=contacts" underline="hover" sx={{ marginBottom: { xs: "8px", md: "12px" }, color: "#161616", fontSize: { xs: "14px", md: "16px" } }}>Контакты</Link>
            </div>
          </div>
        </div>

        <hr className='border border-[#E9E9E9] w-full mt-[24px] md:mt-[40px] mb-[16px] md:mb-[24px]' />
        <div className='flex flex-col md:flex-row items-center justify-between w-full gap-4 mb-[16px] md:mb-[24px]'>
          <p className='text-[#757575] text-[12px] md:text-[16px] text-center md:text-left'>
            Интернет магазин &quot;Окопром&quot; © 2021 Все права защищены
          </p>
          <p className='text-[#757575] text-[12px] md:text-[16px]'>
            Политика конфиденциальности
          </p>
        </div>
      </Toolbar>
    </AppBar>
  )
}