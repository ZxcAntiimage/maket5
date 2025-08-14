"use client"
import React from 'react'
import { AppBar, Toolbar, Button, Box, Typography, useMediaQuery, useTheme } from '@mui/material'
import ExportedImage from 'next-image-export-optimizer'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/store/store'
import icon from "../../../public/images/icon.png"
import icon4 from "../../../public/images/icon4.png"
import icon6 from "../../../public/images/icon6.png"
import { setSubCatalogCategory } from '@/store/slices/SubcatalogSlice'
import AllProducts from '../Catalog/subCatalog/AllProduct'
import Discounts from '../Catalog/subCatalog/Discounts'
import Category1 from '../Catalog/subCatalog/Category1'
import Category2 from '../Catalog/subCatalog/Category2'
import Category3 from '../Catalog/subCatalog/Category3'
import Category4 from '../Catalog/subCatalog/Category4'
import Category5 from '../Catalog/subCatalog/Category5'

type SubCatalogCategory = 
  | 'all'
  | 'discounts'
  | 'category1'
  | 'category2'
  | 'category3'
  | 'category4'
  | 'category5';

const CatalogContent = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const currentCategory = useSelector((state: RootState) => state.subcatalog.currentCategory)
  const dispatch = useDispatch()

  const subCategories = [
    { 
      id: 'all', 
      name: 'Вся продукция', 
      component: AllProducts, 
      count: 126,
      icon: '/images/All.png' 
    },
    { 
      id: 'discounts', 
      name: 'Скидки', 
      component: Discounts, 
      count: 3,
      icon: '/images/Sale.png',
      highlight: true 
    },
    { 
      id: 'category1', 
      name: 'Станки для разделки кабеля', 
      component: Category1, 
      count: 64,
      popular: true 
    },
    { 
      id: 'category2', 
      name: 'Сепараторы / Дробилки для кабеля', 
      component: Category2, 
      count: 64 
    },
    { 
      id: 'category3', 
      name: 'Запасные части', 
      component: Category3, 
      count: 64 
    },
    { 
      id: 'category4', 
      name: 'Станки для разделки теплообменников', 
      component: Category4, 
      count: 64 
    },
    { 
      id: 'category5', 
      name: 'Разделка радиаторов', 
      component: Category5, 
      count: 64 
    }
  ]

  const currentCategoryData = subCategories.find(cat => cat.id === currentCategory) || subCategories[0]
  const CurrentComponent = currentCategoryData.component

  return (
    <Box sx={{ backgroundColor: '#fff' }}>
      <AppBar position='static' elevation={0} sx={{ 
        backgroundColor: "white",
        boxShadow: 'none',
        padding: { xs: '0 16px', md: '0 40px' }
      }}>
        <Toolbar disableGutters sx={{ 
          flexDirection: 'column',
          alignItems: 'flex-start',
          padding: { xs: '16px 0', md: '24px 0' }
        }}>
          {/* Преимущества */}
          <Box sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            width: '100%',
            mb: { xs: 4, md: 6 },
            gap: { xs: 3, md: 2 }
          }}>
            {[icon, icon4, icon6].map((iconSrc, index) => (
              <Box key={index} sx={{
                display: 'flex',
                alignItems: 'flex-start',
                width: { xs: '100%', md: '30%' }
              }}>
                <ExportedImage 
                  src={iconSrc} 
                  alt=""
                  width={isMobile ? 40 : 60}
                  height={isMobile ? 40 : 60}
                  style={{ minWidth: isMobile ? 40 : 60 }}
                />
                <Box sx={{ ml: 2 }}>
                  <Typography variant="h6" sx={{
                    color: '#161616',
                    fontSize: { xs: '16px', md: '20px' },
                    fontWeight: 700,
                    lineHeight: 1.2
                  }}>
                    {[
                      "Всегда на связи",
                      "Доставка по всей России",
                      "Гарантия на всё"
                    ][index]}
                  </Typography>
                  <Typography variant="body2" sx={{
                    color: '#757575',
                    fontSize: { xs: '14px', md: '16px' },
                    mt: 1
                  }}>
                    {[
                      "Консультируем при покупке и в дальнейшем при эксплуатации нашего оборудования",
                      "Большой опыт в переработке вторсырья позволяет глубоко изучать проблемы и находить лучшие решения",
                      "Преимуществом производства своими силами является замена любых комплектующих и ремонт при поломке"
                    ][index]}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>

          {/* Заголовок категории */}
          <Box sx={{ 
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            mb: { xs: 3, md: 5 },
            width: '100%'
          }}>
            <Typography variant="h1" sx={{
              color: '#161616',
              fontSize: { xs: '24px', sm: '28px', md: '40px' },
              fontWeight: 700,
              mr: { xs: 0, sm: 4 },
              mb: { xs: 1, sm: 0 }
            }}>
              {currentCategoryData.name}
            </Typography>
            <Typography variant="body1" sx={{
              color: '#757575',
              fontSize: { xs: '14px', md: '16px' }
            }}>
              {currentCategoryData.count} товара
            </Typography>
          </Box>

          {/* Основной контент */}
          <Box sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            width: '100%',
            gap: { xs: 3, md: 4 }
          }}>
            {/* Боковое меню */}
            <Box sx={{
              width: { xs: '100%', md: '276px' },
              flexShrink: 0,
              display: { xs: currentCategory ? 'none' : 'block', md: 'block' }
            }}>
              {subCategories.map((category) => (
                <Button
                  key={category.id}
                  onClick={() => dispatch(setSubCatalogCategory(category.id as SubCatalogCategory))}
                  sx={{
                    backgroundColor: currentCategory === category.id ? "#202226" : "#f5f5f5",
                    color: currentCategory === category.id ? "white" : "#202226",
                    width: '100%',
                    height: '44px',
                    px: '12px',
                    py: '12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 1,
                    textAlign: 'left',
                    textTransform: 'none',
                    borderRadius: '4px',
                    '&:hover': {
                      backgroundColor: currentCategory === category.id ? "#202226" : "#e0e0e0"
                    },
                    position: 'relative',
                    overflow: 'hidden',
                    ...(category.highlight && {
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: '4px',
                        height: '100%',
                        backgroundColor: '#FF5252'
                      }
                    }),
                    ...(category.popular && {
                      '&::before': {
                        content: '"Популярное"',
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        backgroundColor: '#FF5252',
                        color: 'white',
                        fontSize: '10px',
                        padding: '2px 6px',
                        borderRadius: '0 0 0 4px'
                      }
                    })
                  }}
                >
                  <Typography sx={{
                    flexGrow: 1,
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: currentCategory === category.id ? 600 : 400
                  }}>
                    {category.name}
                  </Typography>
                  {category.icon && (
                    <ExportedImage
                      src={category.icon}
                      alt=""
                      width={24}
                      height={24}
                      style={{ marginLeft: '8px' }}
                    />
                  )}
                </Button>
              ))}
            </Box>

            {/* Контент категории */}
            <Box sx={{
              flexGrow: 1,
              minWidth: 0,
              backgroundColor: '#fafafa',
              borderRadius: '8px',
              padding: { xs: '12px', sm: '16px', md: '24px' },
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}>
              {isMobile && currentCategory && (
                <Button 
                  onClick={() => dispatch(setSubCatalogCategory(null))}
                  sx={{
                    mb: 2,
                    color: '#202226',
                    textTransform: 'none',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  ← Назад к категориям
                </Button>
              )}
              <CurrentComponent />
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default CatalogContent