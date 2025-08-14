import { ReduxProvider } from '@/store/providers';
import Header from '@/Components/Header/Header';
import Footer from '@/Components/Footer/Footer';
import MainContent from '@/Components/MainContent/MainContent';

export default function Home() {
  return (
    <>
      <ReduxProvider>
        <Header/>
        <MainContent/>
        <Footer/>
      </ReduxProvider>
    </>
  );
}
