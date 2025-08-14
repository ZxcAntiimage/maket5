'use client'
import React from 'react'
import { AppBar, Button, Toolbar} from '@mui/material'
import ExportedImage from "next-image-export-optimizer"
import { useForm, SubmitHandler } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '@/store/store'
import { setFormData } from '@/store/slices/formSlice'

import img from "../../../public/images/img.png"
import img2 from "../../../public/images/img4.png"
import img3 from "../../../public/images/img5.png"
import img4 from "../../../public/images/img6.png"
import img5 from "../../../public/images/img7.png"
import img6 from "../../../public/images/img8.png"

import icon from "../../../public/images/icon.png"
import icon2 from "../../../public/images/icon2.png"
import icon3 from "../../../public/images/icon3.png"
import icon4 from "../../../public/images/icon4.png"
import icon5 from "../../../public/images/icon5.png"
import icon6 from "../../../public/images/icon6.png"
import icon7 from "../../../public/images/icon7.png"
import icon8 from "../../../public/images/icon8.png"
import icon9 from "../../../public/images/icon9.png"
import icon10 from "../../../public/images/icon10.png"
import icon11 from "../../../public/images/icon11.png"
import icon12 from "../../../public/images/icon12.png"

const cardData = [
  {
    image: img,
    title: <>Станки<br/>для разделки кабеля</>
  },
  {
    image: img2,
    title: <>Сепараторы</>
  },
  {
    image: img3,
    title: <>Станок для разделки <br/> теплообменников</>
  },
  {
    image: img4,
    title: <>Разделка радиаторов</>
  },
  {
    image: img5,
    title: <>Запасные части</>
  },
  {
    image: img6,
    title: <>Другое</>
  }
]

const formSchema: yup.ObjectSchema<FormValues> = yup.object({
  name: yup.string().required('Имя обязательно'),
  phone: yup
    .string()
    .required('Телефон обязателен')
    .matches(/^\+7 \(\d{3}\) \d{3} \d{2} \d{2}$/, 'Введите корректный телефон'),
  email: yup.string().email('Введите корректный email').optional(),
})

type FormValues = {
  name: string
  phone: string
  email?: string
}

export default function HomeContent() {
  const dispatch = useDispatch<AppDispatch>()
  const formData = useSelector((state: RootState) => state.form.data)


  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<FormValues>({
    resolver: yupResolver(formSchema),
    defaultValues: formData,
  })

  React.useEffect(() => {
    const subscription = watch((value) => {
      localStorage.setItem('formData', JSON.stringify(value))
      dispatch(setFormData(value as FormValues))
    })
    return () => subscription.unsubscribe()
  }, [watch, dispatch])

  React.useEffect(() => {
    const savedData = localStorage.getItem('formData')
    if (savedData) {
      const parsedData = JSON.parse(savedData) as FormValues
      reset(parsedData)
      dispatch(setFormData(parsedData))
    }
  }, [reset, dispatch])

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log('Form submitted:', data)
  }

  const formatPhone = (value: string) => {
    if (!value) return value
    const phoneNumber = value.replace(/[^\d]/g, '')
    const phoneNumberLength = phoneNumber.length
    if (phoneNumberLength < 1) return ''
    if (phoneNumberLength <= 1) return `+7 (${phoneNumber}`
    if (phoneNumberLength <= 4) return `+7 (${phoneNumber.slice(1, 4)}`
    if (phoneNumberLength <= 7) return `+7 (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4, 7)}`
    if (phoneNumberLength <= 9) return `+7 (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4, 7)} ${phoneNumber.slice(7, 9)}`
    return `+7 (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4, 7)} ${phoneNumber.slice(7, 9)} ${phoneNumber.slice(9, 11)}`
  }

  return (
    <div>
      <AppBar position="static" color="default" elevation={0} sx={{
        backgroundColor: "white",
        pl: { xs: "16px", md: "40px" },
        pr: { xs: "16px", md: "40px" }
      }}>
        <Toolbar>
          <div className='flex flex-col w-full'>
            <p className="title text-[24px] md:text-[40px] text-[#161616] mb-[12px] md:mb-[20px]">
              Сепараторы, конвейеры, шнековые <br className="hidden md:block" />
              транспортеры и линии для переработки
            </p>
            <p className="sub-title text-[#757575] text-[14px] md:text-[20px]">
              Мы на связи всегда и разберемся с любыми вопросами возникшими во время <br className="hidden md:block" /> эксплуатации нашего оборудования.
            </p>
            
            <div className='cards grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mt-[30px] md:mt-[60px] mb-[60px] md:mb-[120px] w-full'>
              {cardData.map((card, index) => (
                <div 
                  key={index}
                  className="flex flex-col justify-between p-4 md:p-6 bg-[#fbfbfd] rounded-3xl md:rounded-4xl h-[300px] md:h-[384px]"
                >
                  <p className="title text-left items-start mb-[16px] md:mb-[24px] font-bold text-[#161616] text-lg md:text-xl mt-2 md:mt-4">
                    {card.title}
                  </p>
                  <ExportedImage
                    className="w-full h-[180px] md:h-[240px] object-contain mx-auto" 
                    src={card.image} 
                    alt={`Оборудование ${index + 1}`}
                  />
                </div>
              ))}
            </div>

            <div className='h-auto md:h-[380px] flex-wrap mb-[60px] md:mb-[120px]'>
              <p className="title text-[#161616] text-[24px] md:text-[40px] font-bold">
                Ваш рост – наш интерес, ведь тогда нам <br className="hidden md:block" />
                будет к чему стремиться
              </p>
              <div className='items flex flex-col md:flex-row flex-wrap w-full md:w-[1240px] items-center mt-[30px] md:mt-[60px]'>
                {[icon, icon2, icon3, icon4, icon5, icon6].map((iconSrc, index) => (
                  <div key={index} className={`mb-[20px] md:mb-[40px] w-full md:w-[389px] h-auto md:h-[92px] flex flex-row ${index % 3 !== 2 && 'md:mx-[16px]'}`}>
                    <ExportedImage className="w-[40px] h-[40px] md:w-[60px] md:h-[60px]" src={iconSrc} alt=""/>
                    <div className="ml-[12px] md:ml-[16px]">
                      <p className="title text-[#161616] text-[16px] md:text-[20px] font-bold">
                        {[
                          "Всегда на связи",
                          "Опыт в сфере",
                          "Наличие запчастей",
                          "Доставка по всей России",
                          "Аренда станков",
                          "Гарантия на всё"
                        ][index]}
                      </p>
                      <p className="sub-title text-[#757575] text-[14px] md:text-[16px] mt-[4px] md:mt-[8px]">
                        {[
                          "Консультируем при покупке и в дальнейшем при эксплуатации нашего оборудования",
                          "Большой опыт в переработке вторсырья позволяет глубоко изучать проблемы и находить лучшие решения",
                          "Преимуществом производства своими силами является замена любых комплектующих и ремонт при поломке",
                          "Отправим товар транспортной компанией или почтовым отправлением (оплата при получении)",
                          "Станки можно брать на временное использование с залогом",
                          "Предоставляется гарантия сроком до 1 года со дня приобретения товара"
                        ][index]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className='w-full min-h-[390px] mb-[60px] md:mb-[120px]'>
              <div className='flex flex-col lg:flex-row gap-6 items-start'>
                <div className='w-full lg:w-[592px] bg-[#F4F5F8] px-[16px] md:px-[40px] pb-[20px] md:pb-[40px] rounded-2xl'>
                  <p className="title text-[20px] md:text-[40px] text-[#161616] mt-[16px] md:mt-[40px] font-bold">Почему именно мы?</p>
                  <p className="sub-title mt-[20px] md:mt-[102px] flex flex-col">
                    <span className="text-[#757575] text-[12px] md:text-[16px]">
                      За долгое время работы в этой области у нас более одной тысячи клиентов в базе в том числе и представленные выше. В основном это компании по переработке вторсырья.
                    </span>
                    <br />
                    <span className="text-[#757575] text-[12px] md:text-[16px]">
                      Мы уже прошли тот путь который вам предстоит пройти после приобретения нашей продукции и лучше подскажем: что вам лучше подойдет, чего надо избегать и как более эффективно использовать то что есть.
                    </span>
                  </p>
                </div>

                <div className="icons grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4 w-full lg:w-auto">
                  {[icon7, icon8, icon9, icon10, icon11, icon12].map((iconSrc, index) => (
                    <div key={index} className="icon w-full h-[120px] sm:h-[160px] md:h-[187px] bg-[#F4F5F8] px-[12px] sm:px-[20px] md:px-[32px] py-[12px] sm:py-[20px] md:py-[32px] flex flex-col items-center">
                      <ExportedImage className='mx-auto h-[40px] md:h-[60px] w-auto' src={iconSrc} alt=""/>
                      {index === 1 && (
                        <>
                          <p className="sib-title mt-[8px] md:mt-[12px] text-[10px] sm:text-[12px] md:text-[14px] font-bold text-[#161616]">Группа компаний</p>
                          <p className="title text-[12px] sm:text-[14px] md:text-[18px] text-[#161616] font-bold">МОСКАБЕЛЬМЕТ</p>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className='bg-[#202226] w-full h-auto md:h-[404px] px-[20px] md:px-[40px] rounded-2xl mb-[60px] md:mb-[120px]'>
              <div className='flex flex-col md:flex-row flex-wrap items-center justify-between py-[30px] md:py-0'>
                <div className='mt-[30px] md:mt-[60px] flex flex-col mb-[20px] md:mb-0'>
                  <p className="title text-[24px] md:text-[40px] text-white mb-[12px] md:mb-[20px] leading-[32px] md:leading-[48px] font-bold">
                    Будем рады ответить <br />
                    на все интересующие <br />
                    вопросы
                  </p>
                  <p className="sub-title text-[#9F9F9F] text-[14px] md:text-[16px]">
                    Оставьте заявку и мы вам вскоре позвоним <br className="hidden md:block" />
                    и проконсультируем по всем интересующим вопросам
                  </p>
                </div>

                <div className='w-full md:w-[552px] h-auto md:h-[284px] mt-[20px] md:mt-[60px]'>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className='mb-[12px] md:mb-[16px]'>
                      <input
                        className='text-[14px] md:text-[16px] text-[#9F9F9F] bg-transparent w-full focus:outline-none'
                        placeholder='Ваше имя'
                        {...register('name')}
                      />
                      <hr className='border border-white w-full mt-2' />
                      {errors.name && (
                        <p className='text-red-500 text-xs md:text-sm mt-1'>{errors.name.message}</p>
                      )}
                    </div>

                    <div className='mb-[12px] md:mb-[16px]'>
                      <input
                        className='text-[14px] md:text-[16px] text-[#9F9F9F] bg-transparent w-full focus:outline-none'
                        placeholder='+7 (___) ___ __ __'
                        {...register('phone')}
                        onChange={(e) => {
                          const formattedPhone = formatPhone(e.target.value)
                          e.target.value = formattedPhone
                        }}
                      />
                      <hr className='border border-white w-full mt-2' />
                      {errors.phone && (
                        <p className='text-red-500 text-xs md:text-sm mt-1'>{errors.phone.message}</p>
                      )}
                    </div>

                    <div className='mb-[12px] md:mb-[16px]'>
                      <input
                        className='text-[14px] md:text-[16px] text-[#9F9F9F] bg-transparent w-full focus:outline-none'
                        placeholder='E-mail (необязательно)'
                        {...register('email')}
                      />
                      <hr className='border border-white w-full mt-2' />
                      {errors.email && (
                        <p className='text-red-500 text-xs md:text-sm mt-1'>{errors.email.message}</p>
                      )}
                    </div>

                    <Button
                      type='submit'
                      variant='contained'
                      className='w-full md:w-[125px] h-[44px] px-[20px] py-[12px] rounded-2xl bg-white hover:bg-gray-200 mb-[20px] md:mb-0'
                      style={{ backgroundColor: 'white', color: '#161616' }}
                    >
                      <span className='text-[#161616] text-[14px] md:text-[16px]'>Отправить</span>
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </Toolbar>
      </AppBar>
    </div>
  )
}