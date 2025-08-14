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

// Объявляем тип формы перед схемой валидации
type FormValues = {
  name: string
  phone: string
  email?: string
}


const formSchema: yup.ObjectSchema<FormValues> = yup.object({
  name: yup.string().required('Имя обязательно'),
  phone: yup
    .string()
    .required('Телефон обязателен')
    .matches(/^\+7 \(\d{3}\) \d{3} \d{2} \d{2}$/, 'Введите корректный телефон'),
  email: yup.string().email('Введите корректный email').optional(),
})

export default function Warranty() {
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
    if (typeof window !== 'undefined') {
      const subscription = watch((value) => {
        localStorage.setItem('formData', JSON.stringify(value))
        dispatch(setFormData(value as FormValues))
      })
      return () => subscription.unsubscribe()
    }
  }, [watch, dispatch])

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('formData')
      if (savedData) {
        try {
          const parsedData = JSON.parse(savedData) as FormValues
          reset(parsedData)
          dispatch(setFormData(parsedData))
        } catch (e) {
          console.error('Error parsing saved form data', e)
        }
      }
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
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className='mx-[40px]'>
          <p className="title my-[60px] text-[40px] text-[#161616] font-bold">Гарантия</p>
          <div className='flex flex-col mb-[60px]'>
            <p className="title mb-[24px] text-[#161616] text-[24px] font-medium ">
              Условия и срок , при которых осуществляется <br /> гарантийное обслуживания товара
            </p>
            <p className="sub-title text-[#161616] text-[16px] font-normal">
              При покупке товара с нашего сайта предоставляется гарантия сроком, <br />
               как правило, до 1 года (со дня приобретения товара). Основанием для <br />
                предоставления гарантийного обслуживания служит гарантийный талон <br />
                 или товарная накладная, который покупатель получает при приобретении <br />
                  товара и в которой прописан срок гарантии в определенной строке. На <br />
                   протяжении всего периода эксплуатации наше представительство <br />
                    предоставляет техническую поддержку поставляемого оборудования, так <br />
                     же у нас вы можете приобрести комплектующие и запасные части к <br />
                      оборудованию.
            </p>
          </div>
          <div className='flex flex-col mb-[60px]'>
            <p className="title mb-[24px] text-[#161616] text-[24px] font-medium ">
              Гарантийный ремонт не предоставляется <br /> в следующих случаях:
            </p>
            <p className="sub-title text-[#161616] text-[16px] font-normal">
              – в товаре есть механические, термические или электрические поломки <br /> (сюда относятся и скрытые);
<br />
– когда в товаре имеются какие –либо повреждения по причине <br /> неаккуратного обращения пользователя;
<br />
– в изделии есть признаки попадания внутрь веществ, каких-то <br /> предметов или жидкостей;
<br />
– техника вышла из строя из-за применения несовместимых <br /> комплектующих, неподходящих расходных материалов;
<br />
– на товаре есть повреждения, которые были вызваны стихийным <br /> бедствием, пожаром или какими-то бытовыми факторами;
<br />
– товар был поврежден при перевозке, хранении или нарушались правила <br /> его эксплуатации;
<br />
– если есть элементы с признаками перегрева;
<br />
– есть признаки того, что сделано вмешательство в строение устройства.
            </p>
          </div>
          <div className='flex flex-col mb-[60px]'>
            <p className="title mb-[24px] text-[#161616] text-[24px] font-medium ">
              Обмен товара
            </p>
            <p className="sub-title text-[#161616] text-[16px] font-normal">
              При обнаружении недостатков заводского характера, обмен товара <br />
               возможен на протяжении четырнадцати дней (без учета дня <br />
                приобретения товара). Продавец обязан осуществить замену товара в <br />
                 течение семи дней с момента обращения покупателя.
            </p>
          </div>
          <div className='flex flex-col mb-[120px]'>
            <p className="title mb-[24px] text-[#161616] text-[24px] font-medium ">
              Обмен продукции возможен в следующих <br />случаях:
            </p>
            <p className="sub-title text-[#161616] text-[16px] font-normal">
              – товар не использовался;
<br />
– товар имеет надлежащий товарный вид;
<br />
– не повреждены его первоначальные качества;
<br />
– на своих местах находятся фабричные ярлыки, а также – все пломбы <br /> на – своих местах и не нарушены;
<br />
– покупатель имеет при себе товарный чек или накладную.
            </p>
          </div>

          <div className='bg-[#202226] w-full h-auto md:h-[404px] px-[20px] md:px-[40px] rounded-2xl mb-[60px] md:mb-[120px]'>
            <div className='flex flex-col md:flex-row flex-wrap items-center justify-between py-[30px] md:py-0'>
              <div className='mt-[30px] md:mt-[60px] flex flex-col mb-[20px] md:mb-0'>
                <p className="title text-[24px] md:text-[40px] text-white mb-[12px] md:mb-[20px] leading-[32px] md:leading-[48px] font-bold">
                  Будем рады ответить на все вопросы
                </p>
                <p className="sub-title text-[#9F9F9F] text-[14px] md:text-[16px]">
                  Оставьте заявку и мы вам вскоре позвоним
                </p>
              </div>

              <div className='w-full md:w-[552px] h-auto md:h-[284px] mt-[20px] md:mt-[60px]'>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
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

                  <div>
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

                  <div>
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
                    className='w-full md:w-[125px] h-[44px] px-[20px] py-[12px] rounded-2xl bg-white hover:bg-gray-200'
                    style={{ backgroundColor: 'white', color: '#161616' }}
                  >
                    <span className='text-[#161616] text-[14px] md:text-[16px]'>Отправить</span>
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}