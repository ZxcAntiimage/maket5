import React from 'react'
import ExportedImage from 'next-image-export-optimizer'
import icon7 from "../../../public/images/icon7.png"
import icon8 from "../../../public/images/icon8.png"
import icon9 from "../../../public/images/icon9.png"
import icon10 from "../../../public/images/icon10.png"
import icon11 from "../../../public/images/icon11.png"
import icon12 from "../../../public/images/icon12.png"
import bg from "../../../public/images/bg.png"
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

export default function AboutContent() {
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

  const stats = [
    {
      preTitle: "Клиентов",
      title: "1200+",
      description: "За время работы в этой области у нас более одной тысячи клиентов в базе в том числе и представленные ниже"
    },
    {
      preTitle: "Лет в области",
      title: "6",
      description: "Что дает контакты и прямое общение с предпринимателями, выявление прямых потребностей."
    },
    {
      preTitle: "Пробуем новое",
      title: "24/7",
      description: "Всегда ищем новые решения, которые будут полезны нашим клиентам"
    }
  ]

  const icons = [
    { src: icon7 },
    { 
      src: icon8,
      title: "Группа компаний",
      subtitle: "МОСКАБЕЛЬМЕТ" 
    },
    { src: icon9 },
    { src: icon10 },
    { src: icon11 },
    { src: icon12 }
  ]

  return (
    <div className='container mx-auto px-4 sm:px-10 mt-10 sm:mt-16'>
      {/* About Section */}
      <section className='mb-16 sm:mb-32'>
        <h1 className="text-3xl sm:text-5xl text-[#161616] mb-6 sm:mb-10 font-bold">О нас</h1>
        <p className="text-base sm:text-lg text-[#161616] leading-relaxed">
          Наша история начинается с 2015 года когда мы впервые занялись переработкой небольших объемов кабелей, 
          которые у нас были накоплены со временем. В то время еще не были так распространены станки для переработки 
          кабеля и различные сепараторы. Мы начали с торговли такими аппаратами, параллельно организовав прием кабелей 
          и различного вторсырья. Накопив большой опыт и знание проблем наших клиентов, большая часть которых так же 
          занимались переработкой, и добавив ко всему этому наш личный опыт в этой сфере мы решили предложить некоторые 
          свои решения этому рынку. В данный момент мы занимаемся производством оборудования для сепарации, 
          автомобильных весов и периферии для линий.
        </p>
      </section>

      <hr className='w-full border border-[#E9E9E9] mb-10 sm:mb-16' />

      {/* Stats Section */}
      <section className='mb-16 sm:mb-32 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8'>
        {stats.map((stat, index) => (
          <div key={index} className='mb-6 sm:mb-0'>
            <p className="text-[#757575] text-base sm:text-lg mb-4 sm:mb-5">{stat.preTitle}</p>
            <p className="text-[#161616] text-3xl sm:text-5xl mb-3 sm:mb-4 font-medium">{stat.title}</p>
            <p className="text-[#161616] text-base sm:text-lg leading-relaxed">
              {stat.description}
            </p>
          </div>
        ))}
      </section>

      {/* Why Us Section */}
      <section className='w-full min-h-[390px] mb-16 sm:mb-32'>
        <div className='flex flex-col lg:flex-row gap-6 sm:gap-8 items-start'>
          <div className='w-full lg:w-1/2 bg-[#F4F5F8] px-4 sm:px-10 pb-5 sm:pb-10 rounded-2xl'>
            <h2 className="text-xl sm:text-4xl text-[#161616] mt-4 sm:mt-10 font-bold">Почему именно мы?</h2>
            <div className="mt-5 sm:mt-16 space-y-4">
              <p className="text-[#757575] text-sm sm:text-base">
                За долгое время работы в этой области у нас более одной тысячи клиентов в базе в том числе и представленные выше. 
                В основном это компании по переработке вторсырья.
              </p>
              <p className="text-[#757575] text-sm sm:text-base">
                Мы уже прошли тот путь который вам предстоит пройти после приобретения нашей продукции и лучше подскажем: 
                что вам лучше подойдет, чего надо избегать и как более эффективно использовать то что есть.
              </p>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {icons.map((icon, index) => (
              <div key={index} className="w-full h-28 sm:h-40 bg-[#F4F5F8] px-3 sm:px-8 py-3 sm:py-8 flex flex-col items-center justify-center">
                <ExportedImage 
                  className='h-10 sm:h-16 w-auto' 
                  src={icon.src} 
                  alt={`Partner logo ${index + 1}`}
                />
                {icon.title && (
                  <>
                    <p className="mt-2 sm:mt-3 text-xs sm:text-sm font-bold text-[#161616]">{icon.title}</p>
                    <p className="text-xs sm:text-sm text-[#161616] font-bold">{icon.subtitle}</p>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section>
        <h2 className="text-3xl sm:text-5xl text-[#161616] font-bold mb-10 sm:mb-16">
          Ваша рост – наш интерес, ведь тогда нам будет к чему стремиться
        </h2>
        
        <div className='flex flex-col lg:flex-row gap-8 sm:gap-16 mb-16 sm:mb-32'>
          <ExportedImage 
            className='w-full lg:w-1/2 h-auto max-h-[564px] object-cover rounded-lg' 
            src={bg} 
            alt='Наше производство'
          />
          
          <div className='w-full lg:w-1/2 space-y-10 sm:space-y-16'>
            <div>
              <h3 className="text-xl sm:text-2xl font-medium text-[#161616] mb-4 sm:mb-6">Мы надежный партнер</h3>
              <p className="text-[#161616] text-base sm:text-lg">
                За все это время работы не найдется клиент который был бы оставлен или проигнорирован, 
                столкнувшись с какой либо проблемой товара который у нас приобрел. Мы на связи всегда 
                и разберемся с любыми вопросами возникшими во время эксплуатации нашего оборудования.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl sm:text-2xl font-medium text-[#161616] mb-4 sm:mb-6">Меняем рынок</h3>
              <p className="text-[#161616] text-base sm:text-lg">
                В 2015 году было очень мало компаний занимающихся продажей или производством оборудования 
                для переработки кабеля. Например по статистике запросов в Яндекс в то время по словам 
                связанными с этими значениями, такие как &quot;переработка кабеля&quot;, &quot;станки для разделки кабеля&quot; 
                и прочее было ~200 и ~350 соответсвенно. Сейчас эти показатели выросли в разы до 550 и 1500. 
                Так же сейчас компаний продающих больше в разы, но производителей так же мало. Мы хотели бы 
                это тоже изменить, развивать производство важнейшая задача в данный период времени для России.
              </p>
            </div>
          </div>
        </div>
      </section>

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