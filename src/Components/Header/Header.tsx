"use client"
import React, { Suspense } from 'react';
import { AppBar, Toolbar, useMediaQuery, useTheme } from '@mui/material';
import { useAppSelector, useAppDispatch } from '@/store/hooks/hooks';
import { setCurrentPage, Page } from '@/store/slices/navigationSlice';
import NavBar from './NavBar';
import Carousel from './Carousel';
import ExportedImage from "next-image-export-optimizer";
import logo from "../../../public/Logo.png";
import Link from 'next/link';
import MenuIcon from '@mui/icons-material/Menu';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import { useRouter, useSearchParams } from 'next/navigation';

export default function Header() {
    const dispatch = useAppDispatch();
    const router = useRouter();
    const currentPage = useAppSelector((state) => state.navigation.currentPage);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [drawerOpen, setDrawerOpen] = React.useState(false);

    const toggleDrawer = (open: boolean) => () => {
        setDrawerOpen(open);
    };

    const handleLogoClick = () => {
        dispatch(setCurrentPage('home' as Page));
        router.push('/');
    };

    const handleDeliveryClick = () => {
        dispatch(setCurrentPage('delivery' as Page));
        router.push('/delivery');
    };

    const handleWarrantyClick = () => {
        dispatch(setCurrentPage('warranty' as Page));
        router.push('/warranty');
    };

    const HeaderSearchSync = () => {
        const sp = useSearchParams();
        React.useEffect(() => {
            const section = sp?.get('section') as Page | null;
            if (!section) return;
            const allowed: Page[] = ['home', 'catalog', 'production', 'about', 'contacts', 'delivery'];
            if (allowed.includes(section)) {
                dispatch(setCurrentPage(section));
            }
        }, [dispatch, sp]);
        return null;
    };

    return (
        <div className='flex flex-col'>
            <Suspense fallback={null}>
                <HeaderSearchSync />
            </Suspense>
            <AppBar position="static" color="default" elevation={0} sx={{
                pl: { xs: "16px", md: "40px" },
                pr: { xs: "16px", md: "40px" }
            }}>
                <Toolbar sx={{ padding: 0 }}>
                    <div className='h-[52px] bg-[#F4F5F8] flex flex-row items-center w-full justify-between px-4'>
                        <div onClick={handleLogoClick} className='cursor-pointer'>
                            <ExportedImage 
                                src={logo} 
                                alt="Company Logo"
                                width={119}
                                height={28}
                                className='mr-0 md:mr-[479px]'
                            />
                        </div>

                        {isMobile ? (
                            <IconButton
                                edge="start"
                                color="inherit"
                                aria-label="menu"
                                onClick={toggleDrawer(true)}
                            >
                                <MenuIcon />
                            </IconButton>
                        ) : (
                            <>
                                <div className="hidden md:flex flex-row">
                                    <p className="email text-[16px] mr-[32px] text-[#757575]">okoprom@gmail.com</p>
                                    <p className="phone text-[16px] mr-[80px] text-[#757575]">+7 (800) 707-31-01</p>
                                </div>
                                <div className="hidden md:flex gap-4">
                                    <button 
                                        onClick={handleDeliveryClick}
                                        className="text-[16px] mr-[32px] text-[#757575] hover:underline cursor-pointer"
                                    >
                                        Доставка и оплата
                                    </button>
                                    <button onClick={handleWarrantyClick} className="text-[16px] text-[#757575] hover:underline">Гарантия</button>
                                </div>
                            </>
                        )}
                    </div>
                </Toolbar>
            </AppBar>

            {/* Мобильное меню */}
            <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={toggleDrawer(false)}
            >
                <div
                    role="presentation"
                    onClick={toggleDrawer(false)}
                    onKeyDown={toggleDrawer(false)}
                    className="w-[250px] p-4"
                >
                    <List>
                        <ListItem disablePadding>
                            <ListItemText primary="okoprom@gmail.com" className="text-[#757575] px-2" />
                        </ListItem>
                        <ListItem disablePadding>
                            <ListItemText primary="+7 (800) 707-31-01" className="text-[#757575] px-2" />
                        </ListItem>
                        <ListItem disablePadding>
                            <ListItemButton 
                                onClick={() => {
                                    handleDeliveryClick();
                                    toggleDrawer(false)();
                                }}
                                sx={{
                                    color: '#757575',
                                    '&:hover': {
                                        textDecoration: 'underline'
                                    }
                                }}
                            >
                                <ListItemText primary="Доставка и оплата" />
                            </ListItemButton>
                        </ListItem>
                        <ListItem disablePadding>
                            <ListItemButton 
                                component={Link}
                                href="/warranty"
                                onClick={() => dispatch(setCurrentPage('warranty' as Page))}
                                sx={{
                                    color: '#757575',
                                    '&:hover': {
                                        textDecoration: 'underline'
                                    }
                                }}
                            >
                                <ListItemText primary="Гарантия" />
                            </ListItemButton>
                        </ListItem>
                    </List>
                </div>
            </Drawer>

            <NavBar />
            {currentPage === 'home' && <Carousel />}
        </div>
    );
}