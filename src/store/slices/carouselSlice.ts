import { createSlice } from '@reduxjs/toolkit';


type CarouselItem = {
  id: number;
  image: string;
  title: string;
  description1: string;
  subDescription1: string;
  description2: string;
  subDescription2: string;
  description3: string;
  subDescription3: string;
  price: string;
};

type CarouselState = {
  items: CarouselItem[];
  currentIndex: number;
};

const initialState: CarouselState = {
  items: [
    {
      id: 1,
      image: "/images/img.png",
      title: `Новый зверь для всех типов кабелей`,
      description1: "Диаметр обработки",
      subDescription1: "от 1,5 до 130мм",
      description2: "Размеры",
      subDescription2: "90*68*120 см",
      description3: "Мощность",
      subDescription3: "3 кВт 380 В",
      price: "209 000 ₽"
    },
    {
      id: 2,
      image: "/images/image2.png",
      title: "SG-006-1 Станок для разделки кабеля (Автоматический)",
      description1: "Вес",
      subDescription1: "13 кг",
      description2: "Двигатель",
      subDescription2: "180 Вт",
      description3: "Диам. обраб.",
      subDescription3: "от 1,5 до 25мм",
      price: "34 990 ₽"
    },
    {
      id: 3,
      image: "/images/img3.png",
      title: "S2-3 Автоматический мини",
      description1: "Вес",
      subDescription1: "13 кг",
      description2: "Двигатель",
      subDescription2: "180 Вт",
      description3: "Диам. обраб.",
      subDescription3: "от 1,5 до 25мм",
      price: "34 990 ₽"
    }
  ],
  currentIndex: 0,
};

export const carouselSlice = createSlice({
  name: 'carousel',
  initialState,
  reducers: {
    nextSlide: (state) => {
      state.currentIndex = (state.currentIndex + 1) % state.items.length;
    },
    prevSlide: (state) => {
      state.currentIndex = (state.currentIndex - 1 + state.items.length) % state.items.length;
    },
  },
});

export const { nextSlide, prevSlide } = carouselSlice.actions;
export default carouselSlice.reducer;
