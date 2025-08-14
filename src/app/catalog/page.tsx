import Header from '@/Components/Header/Header'
import Footer from '@/Components/Footer/Footer'
import React from 'react'
import CatalogContent from '@/Components/MainContent/CatalogContent'

export default function CatalogPage() {
  return (
    <div>
      <Header/>
      <CatalogContent/>
      <Footer/>
    </div>
  )
}