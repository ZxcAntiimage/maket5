'use client'
import React from 'react'
import Header from '@/Components/Header/Header'
import Footer from '@/Components/Footer/Footer'
import { Button } from '@mui/material'
import { useForm, SubmitHandler } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '@/store/store'
import { setFormData } from '@/store/slices/formSlice'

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
export default function Delivery() {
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
        <Header/>
        <div className='mx-[40px]'>
          <p className="title my-[60px] text-[40px] text-[#161616] font-bold">Доставка и оплата</p>
          <div className='flex flex-col mb-[60px]'>
            <p className="title mb-[24px] text-[#161616] text-[24px] font-medium ">Тестирование товара</p>
            <p className="sub-title text-[#161616] text-[16px] font-normal">
              На странице с нашими контактами указан адрес склада. Перед покупкой <br />
               вы можете испытать каждый станок на складе, взяв с собой образцы <br />
                кабеля, которые вы бы хотели разделывать.
            </p>
          </div>
          <div className='flex flex-col mb-[60px]'>
            <p className="title mb-[24px] text-[#161616] text-[24px] font-medium ">Доставка</p>
            <p className="sub-title text-[#161616] text-[16px] font-normal">
              Доступны следующие способы доставки:
              <br />
– Транспортной компанией По всей России (оплата при получении) <br />
– Почтовыми отправлениями (до 10кг) По всей России (оплата при получении) <br />
– Самовывоз со склада  <br />
– Курьером по Москве и МО <br />
            </p>
          </div>
          <div className='flex flex-col mb-[120px]'>
            <p className="title mb-[24px] text-[#161616] text-[24px] font-medium ">Оплата</p>
            <p className="sub-title text-[#161616] text-[16px] font-normal">
              Оплата возможна следующими способами: <br />
– Наложенным платежом, т.е. вы оплачиваете при получении <br />
 (если груз был отправлен Транспортной компанией или Почтой России) <br />
– Наличными при самовывозе и доставке в пределах Москвы и Области <br />
– Банковским переводом* (для юр. лиц)
<br />
* После выставления счета и подтверждения нашими менеджерами <br />
 его оплаты, вы получаете товар любым вышеперечисленным способом <br />
  со всеми сопроводительными документами.
            </p>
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
        <Footer/>
    </div>
  )
}
