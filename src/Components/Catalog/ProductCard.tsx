'use client';

import React, { useState, useEffect, useMemo } from 'react';
import ExportedImage from 'next-image-export-optimizer';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { Button, Snackbar, Alert } from '@mui/material';
import { useForm, SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { setFormData } from '@/store/slices/formSlice';
import { useDispatch } from 'react-redux';
import { debounce } from 'lodash';
import { useDispatch as useReduxDispatch, useSelector } from 'react-redux';
import { addItem } from '@/store/slices/cartSlice';
import dynamic from 'next/dynamic';
const Description = dynamic(() => import('./Description'), { ssr: false });
const Specifications = dynamic(() => import('./Specifications'), { ssr: false });
const Video = dynamic(() => import('./Video'), { ssr: false });
const SpareParts = dynamic(() => import('./SpareParts'), { ssr: false });

interface Product {
  id: string;
  title: string;
  price: string;
  oldPrice?: string;
  image: string;
  subImage?: string;
  weight?: string;
  engine?: string;
  diameter?: string;
}

const DEFAULT_SPECS = [
  { name: 'Вес', value: '13кг' },
  { name: 'Двигатель', value: '180 Вт' },
  { name: 'Диам. обраб.', value: 'от 1,5 до 25мм' }
] as const;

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
type TabType = 'description' | 'specifications' | 'video' | 'spareParts';

const ProductCard = ({ product }: { product: Product }) => {
  const dispatch = useDispatch();
  const reduxDispatch = useReduxDispatch();
  const [snackOpen, setSnackOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('description');
  
  const {
    title = 'Название не указано',
    price = 'Цена не указана',
    oldPrice,
    image,
    weight = DEFAULT_SPECS[0].value,
    engine = DEFAULT_SPECS[1].value,
    diameter = DEFAULT_SPECS[2].value
  } = product;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<FormValues>({
    resolver: yupResolver(formSchema),
    defaultValues: { name: '', phone: '', email: '' },
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('formData');
      if (savedData) {
        const parsedData = JSON.parse(savedData) as FormValues;
        reset(parsedData);
        dispatch(setFormData(parsedData));
      }
    }
  }, [dispatch, reset]);

  const debouncedSave = useMemo(
    () =>
      debounce((value: FormValues) => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('formData', JSON.stringify(value));
        }
        dispatch(setFormData(value));
      }, 500),
    [dispatch]
  );

  useEffect(() => {
    const subscription = watch((value) => {
      debouncedSave(value as FormValues);
    });
    return () => {
      subscription.unsubscribe();
      debouncedSave.cancel();
    };
  }, [watch, debouncedSave]);

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log('Form submitted:', data);
  };

  const handleAddToCart = () => {
    const numericPrice = Number(String(price).replace(/[^\d]/g, '')) || 0;
    reduxDispatch(addItem({ id: product.id, title, price: numericPrice, image }));
    setSnackOpen(true);
  };

  const formatPhone = (value: string) => {
    if (!value) return value;
    const phoneNumber = value.replace(/[^\d]/g, '');
    const phoneNumberLength = phoneNumber.length;
    if (phoneNumberLength < 1) return '';
    if (phoneNumberLength <= 1) return `+7 (${phoneNumber}`;
    if (phoneNumberLength <= 4) return `+7 (${phoneNumber.slice(1, 4)}`;
    if (phoneNumberLength <= 7) return `+7 (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4, 7)}`;
    if (phoneNumberLength <= 9) return `+7 (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4, 7)} ${phoneNumber.slice(7, 9)}`;
    return `+7 (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4, 7)} ${phoneNumber.slice(7, 9)} ${phoneNumber.slice(9, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedPhone = formatPhone(e.target.value);
    setValue('phone', formattedPhone);
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'description':
        return <Description />;
      case 'specifications':
        return <Specifications />;
      case 'video':
        return <Video />;
      case 'spareParts':
        return <SpareParts />;
      default:
        return <Description />;
    }
  };

  if (!image) {
    return (
      <div className="bg-[#F4F5F8] p-8 text-center rounded-lg">
        <p>Изображение товара отсутствует</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white w-full">
      <Header />

      <section className="mx-4 md:mx-[40px] mb-6 md:mb-[40px] py-6 md:py-12 px-4 md:px-8 bg-[#F4F5F8] rounded-lg overflow-hidden">
        <div className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-8">
          {/* Левая колонка с информацией */}
          <div className="flex flex-col flex-grow space-y-6 md:space-y-10">
            <h1 className="text-2xl md:text-3xl font-bold">{title}</h1>

            <div className="space-y-4 md:space-y-4">
              {[
                { label: 'Вес', value: weight },
                { label: 'Двигатель', value: engine },
                { label: 'Диам. обраб.', value: diameter }
              ].map((item, i) => (
                <React.Fragment key={i}>
                  <div className="flex justify-between items-center py-2 text-gray-700">
                    <span className="text-sm md:text-base">{item.label}</span>
                    <span className="text-black text-sm md:text-base">{item.value}</span>
                  </div>
                  {i < 2 && <hr className="border-[#E9E9E9] my-1" />}
                </React.Fragment>
              ))}
            </div>

            <div className="flex items-center">
              <p className="text-xl md:text-2xl font-semibold text-black">{price}</p>
              {oldPrice && (
                <p className="text-base md:text-lg text-gray-500 line-through ml-2 md:ml-3">
                  {oldPrice}
                </p>
              )}
            </div>

            <div className="mt-6 md:mt-10 flex flex-col md:flex-row items-start gap-4 md:gap-8">
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full md:w-auto">
                <Button
                  variant="contained"
                  className="!bg-[#202226] hover:!bg-[#303236] !py-2 md:!py-3 w-full"
                >
                  Проконсультироваться
                </Button>
                <Button
                  variant="outlined"
                  className="!border-[#202226] !text-[#202226] hover:!border-[#303236] hover:!text-[#303236] !py-2 md:!py-3 w-full"
                  onClick={handleAddToCart}
                >
                  Добавить в корзину
                </Button>
              </div>

              <div className="flex flex-col gap-1 md:gap-2 w-full md:w-auto">
                <p className="font-medium text-sm md:text-base mb-1">Связаться со специалистом</p>
                <div className="flex flex-col sm:flex-row sm:space-x-3 md:space-x-6 text-[#202226] text-sm md:text-base">
                  <span>+7 (800) 707‑31‑01</span>
                  <span>+7 (963) 656‑66‑26</span>
                </div>
              </div>
            </div>
          </div>

          {/* Правая колонка с изображением */}
          <div className="flex-shrink-0 mt-6 md:mt-0 w-full md:w-auto">
            <div className="bg-white w-full md:w-[608px] h-[280px] md:h-[420px] flex items-center justify-center rounded-lg overflow-hidden">
              {image && (
                <ExportedImage
                  src={image.startsWith('/') ? image : `/${image}`}
                  alt={title}
                  width={528}
                  height={372}
                  className="object-contain w-full h-full"
                  priority
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Табы с дополнительной информацией */}
      <div className='flex items-center no-scrollbar flex-row mb-8 md:mb-[60px] overflow-x-auto px-4 md:px-[40px] hide-scrollbar'>
        <button 
          onClick={() => handleTabChange('description')}
          className={`mx-2 md:mx-[20px] text-sm md:text-[16px] whitespace-nowrap ${
            activeTab === 'description' 
              ? 'text-[#161616] font-medium' 
              : 'text-[#757575]'
          } hover:text-[#161616] hover:font-medium relative pb-4`}
        >
          Описание
          {activeTab === 'description' && (
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#161616]"></span>
          )}
        </button>
        <button 
          onClick={() => handleTabChange('specifications')}
          className={`mx-2 md:mx-[20px] text-sm md:text-[16px] whitespace-nowrap ${
            activeTab === 'specifications' 
              ? 'text-[#161616] font-medium' 
              : 'text-[#757575]'
          } hover:text-[#161616] hover:font-medium relative pb-4`}
        >
          Характеристики
          {activeTab === 'specifications' && (
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#161616]"></span>
          )}
        </button>
        <button 
          onClick={() => handleTabChange('video')}
          className={`mx-2 md:mx-[20px] text-sm md:text-[16px] whitespace-nowrap ${
            activeTab === 'video' 
              ? 'text-[#161616] font-medium' 
              : 'text-[#757575]'
          } hover:text-[#161616] hover:font-medium relative pb-4`}
        >
          Видео
          {activeTab === 'video' && (
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#161616]"></span>
          )}
        </button>
        <button 
          onClick={() => handleTabChange('spareParts')}
          className={`mx-2 md:mx-[20px] text-sm md:text-[16px] whitespace-nowrap ${
            activeTab === 'spareParts' 
              ? 'text-[#161616] font-medium' 
              : 'text-[#757575]'
          } hover:text-[#161616] hover:font-medium relative pb-4`}
        >
          Запасные части
          {activeTab === 'spareParts' && (
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#161616]"></span>
          )}
        </button>
      </div>
      <hr className='w-full border border-[#E9E9E9] mb-8 md:mb-[60px]' />

      {/* Контент табов */}
      <div className='mx-4 md:mx-[40px] mb-8 md:mb-[60px]'>
        {renderTabContent()}
      </div>

      {/* Форма обратной связи */}
      <div className='bg-[#202226] w-full h-auto md:h-[404px] px-4 md:px-[40px] rounded-xl md:rounded-2xl mb-8 md:mb-[120px]'>
        <div className='flex flex-col md:flex-row flex-wrap items-center justify-between py-6 md:py-0'>
          <div className='mt-6 md:mt-[60px] flex flex-col mb-4 md:mb-0'>
            <p className="title text-xl md:text-[40px] text-white mb-3 md:mb-[20px] leading-7 md:leading-[48px] font-bold">
              Будем рады ответить <br />
              на все интересующие <br />
              вопросы
            </p>
            <p className="sub-title text-[#9F9F9F] text-xs md:text-[16px]">
              Оставьте заявку и мы вам вскоре позвоним <br className="hidden md:block" />
              и проконсультируем по всем интересующим вопросам
            </p>
          </div>

          <div className='w-full md:w-[552px] h-auto md:h-[284px] mt-4 md:mt-[60px]'>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className='mb-3 md:mb-[16px]'>
                <input
                  className='text-xs md:text-[16px] text-[#9F9F9F] bg-transparent w-full focus:outline-none'
                  placeholder='Ваше имя'
                  {...register('name')}
                />
                <hr className='border border-white w-full mt-1 md:mt-2' />
                {errors.name && (
                  <p className='text-red-500 text-xs md:text-sm mt-1'>{errors.name.message}</p>
                )}
              </div>

              <div className='mb-3 md:mb-[16px]'>
                <input
                  className='text-xs md:text-[16px] text-[#9F9F9F] bg-transparent w-full focus:outline-none'
                  placeholder='+7 (___) ___ __ __'
                  {...register('phone')}
                  onChange={handlePhoneChange}
                />
                <hr className='border border-white w-full mt-1 md:mt-2' />
                {errors.phone && (
                  <p className='text-red-500 text-xs md:text-sm mt-1'>{errors.phone.message}</p>
                )}
              </div>

              <div className='mb-3 md:mb-[16px]'>
                <input
                  className='text-xs md:text-[16px] text-[#9F9F9F] bg-transparent w-full focus:outline-none'
                  placeholder='E-mail (необязательно)'
                  {...register('email')}
                />
                <hr className='border border-white w-full mt-1 md:mt-2' />
                {errors.email && (
                  <p className='text-red-500 text-xs md:text-sm mt-1'>{errors.email.message}</p>
                )}
              </div>

              <Button
                type='submit'
                variant='contained'
                className='w-full md:w-[125px] h-[40px] md:h-[44px] px-4 md:px-[20px] py-2 md:py-[12px] rounded-xl md:rounded-2xl bg-white hover:bg-gray-200 mb-4 md:mb-0'
                style={{ backgroundColor: 'white', color: '#161616' }}
              >
                <span className='text-[#161616] text-xs md:text-[14px]'>Отправить</span>
              </Button>
            </form>
          </div>
        </div>
      </div>

      <Footer />

      <Snackbar
        open={snackOpen}
        autoHideDuration={2000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" sx={{ width: '100%' }} onClose={() => setSnackOpen(false)}>
          Товар добавлен в корзину
        </Alert>
      </Snackbar>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar {
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default ProductCard;