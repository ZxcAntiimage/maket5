import React from 'react'
import ExportedImage from "next-image-export-optimizer"
import { useForm, SubmitHandler } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '@/store/store'
import { setFormData } from '@/store/slices/formSlice'
import { Button } from '@mui/material'

import icon13 from "../../../public/images/icon13.png"
import icon14 from "../../../public/images/icon14.png"
import bg2 from "../../../public/images/bg2.png"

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

export default function ContactsContent() {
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
    <div className='mx-4 md:mx-[40px]'>

      <div className='flex flex-col lg:flex-row justify-between items-center mb-[80px]'>
        <div className='flex flex-col w-full lg:w-auto'>
          <p className="title font-bold text-[#161616] text-[40px] mb-[40px]">Контакты</p>
          <p className="subaddres text-[#757575] text-[16px] mb-2">Адрес</p>
          <p className="addres text-[20px] text-[#161616] mb-[40px] ">
            Тураевское шоссе дом 17, д. Островцы, <br />
             Раменский район, МО, Россия</p>
            <p className="sub-time text-[#757575] text-[16px] mb-2">Рабочее время</p>
            <div className='flex flex-row mb-[40px]'>
              <div className='flex flex-col mr-[32px]'>
                <span className='text-[#161616] text-[20px] mb-2'>Пн - Пт</span>
                <span className='text-[#161616] text-[20px]'>Сб - Вс</span>
              </div>
              <div className='flex flex-col'>
                <span className='text-[#161616] text-[20px] mb-2'>8:00 до 22:00</span>
                <span className='text-[#161616] text-[20px]'>8:00 до 20:00</span>
              </div>
            </div>
            <p className="sub-email text-[#757575] text-[16px] mb-2">Email</p>
            <p className="email text-[20px] text-[#161616] mb-[40px]">okoprom@gmail.com</p>
            <p className="sub-phone text-[#757575] text-[16px] mb-2">Телефон</p>
            <p className="phone text-[20px] text-[#161616] mb-[40px]">+7 (800) 707-31-01</p>
            <div className='mb-[40px]'>
              <p className="menagers text-[#757575] text-[16px] mb-2">Мессенджеры</p>
              <div className='flex flex-row'>
                  <Button variant="contained" sx={{backgroundColor: "#202226", width: "119px", height: "44px", px:"20px", py:"12px", mr:"8px"}}><span className='text-white text-[16px] font-medium'>Whatsapp</span></Button>
                  <Button variant="contained" sx={{backgroundColor: "#202226", width: "119px", height: "44px", px:"20px", py:"12px"}}><span className='text-white text-[16px] font-medium'>Telegram</span></Button>
              </div>
            </div>
            <p className="social text-[#757575] text-[16px] mb-2">Мы в социальных сетях</p>
            <div className='flex flex-row'>
              <ExportedImage className='mr-2' src={icon13} alt=""/>
              <ExportedImage src={icon14} alt=""/>
            </div>
        </div>
        <ExportedImage className='w-full lg:w-[592px] h-auto lg:h-[592px]' src={bg2} alt='' />
      </div>

      <p className="info text-[#161616] text-[24px] font-medium mb-[40px]">Юридическая информация</p>
      <div className='flex flex-col lg:flex-row items-start lg:items-center mb-[140px] gap-10'>
        <div className='flex flex-col lg:mr-[117px] w-full lg:w-[491px] h-auto lg:h-[400px]'>
          <p className="title text-[20px] text-[#161616] mb-2 font-bold">Производство</p>
          <div className='flex flex-row mb-[20px]'>
            <p className="p1 text-[#757575] text-[16px] w-[187] mr-[16px]">Наименование <br /> компании</p>
            <p className="p2 text-[#161616] text-[16px]">Общество с ограниченной <br /> ответственностью «Окопром»</p>
          </div>
          <hr className='w-full border border-[#E9E9E9] mb-[20px]' />
           <div className='flex flex-row mb-[20px]'>
            <p className="p1 text-[#757575] text-[16px] w-[187] mr-[16px]">ОГРН</p>
            <p className="p2 text-[#161616] text-[16px]">1205000045821</p>
          </div>
          <hr className='w-full border border-[#E9E9E9] mb-[20px]' />
           <div className='flex flex-row mb-[20px]'>
            <p className="p1 text-[#757575] text-[16px] w-[187] mr-[16px]">ИНН</p>
            <p className="p2 text-[#161616] text-[16px]">5032318518</p>
          </div>
          <hr className='w-full border border-[#E9E9E9] mb-[20px]' />
           <div className='flex flex-row mb-[20px]'>
            <p className="p1 text-[#757575] text-[16px] w-[187] mr-[16px]">Адрес производства</p>
            <p className="p2 text-[#161616] text-[16px]">
              Россия, Московская область, <br />
             д. Островцы, Тураевская улица, <br />
              дом 58
              </p>
          </div>
          <hr className='w-full border border-[#E9E9E9] mb-[20px]' />
          <div className='flex flex-row mb-[20px]'>
            <p className="p1 text-[#757575] text-[16px] w-[187] mr-[16px]">Почтовый адрес</p>
            <p className="p2 text-[#161616] text-[16px]">
              143072, Московская обл., р-н <br />
               Одинцовский, п. ВНИИССОК, ул. <br />
                Дружбы, д. 4
            </p>
          </div>
          <hr className='w-full border border-[#E9E9E9] mb-[20px]' />
        </div>
        <div className='flex flex-col w-full lg:w-[491px] h-auto lg:h-[400px]'>
          <p className="title text-[20px] text-[#161616] mb-2 font-bold">Продажи</p>
          <div className='flex flex-row mb-[20px]'>
            <p className="p1 text-[#757575] text-[16px] w-[187] mr-[16px]">Наименование <br /> компании</p>
            <p className="p2 text-[#161616] text-[16px]">
              Общество с ограниченной <br /> ответственностью «Сином Групп»
              </p>
          </div>
          <hr className='w-full border border-[#E9E9E9] mb-[20px]' />
           <div className='flex flex-row mb-[20px]'>
            <p className="p1 text-[#757575] text-[16px] w-[187] mr-[16px]">ОГРН</p>
            <p className="p2 text-[#161616] text-[16px]">1177746129010</p>
          </div>
          <hr className='w-full border border-[#E9E9E9] mb-[20px]' />
           <div className='flex flex-row mb-[20px]'>
            <p className="p1 text-[#757575] text-[16px] w-[187] mr-[16px]">ИНН</p>
            <p className="p2 text-[#161616] text-[16px]">7726396387</p>
          </div>
          <hr className='w-full border border-[#E9E9E9] mb-[20px]' />
           <div className='flex flex-row mb-[20px]'>
            <p className="p1 text-[#757575] text-[16px] w-[187] mr-[16px]">Адрес производства</p>
            <p className="p2 text-[#161616] text-[16px]">
              Россия, Московская область, <br />
             д. Островцы, Тураевская улица, <br />
              дом 58
              </p>
          </div>
          <hr className='w-full border border-[#E9E9E9] mb-[20px]' />
          <div className='flex flex-row mb-[20px]'>
            <p className="p1 text-[#757575] text-[16px] w-[187] mr-[16px]">Почтовый адрес</p>
            <p className="p2 text-[#161616] text-[16px]">
              115191, г. Москва, пер. Духовской, <br /> д. 17, пом. 1
            </p>
          </div>
          <hr className='w-full border border-[#E9E9E9] mb-[20px]' />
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
  )
}
