"use client"
import { useAppSelector } from '@/store/hooks/hooks';
import HomeContent from './HomeContent';
import CatalogContent from './CatalogContent';
import AboutContent from './AboutContent';
import ContactsContent from './ContactsContent';
import ProductContent from './ProductContent';
import type { RootState } from '@/store/store'; 

export default function MainContent() {
  const currentPage = useAppSelector((state: RootState) => state.navigation.currentPage);
  const productPage = useAppSelector((state: RootState) => state.navigation.productPage);

  if (productPage) {
    return <ProductContent />;
  }

  switch (currentPage) {
    case 'home':
      return <HomeContent />;
    case 'catalog':
      return <CatalogContent />;
    case 'production':
      return <CatalogContent />;
    case 'about':
      return <AboutContent />;
    case 'contacts':
      return <ContactsContent />;
    default:
      return <HomeContent />;
  }
}