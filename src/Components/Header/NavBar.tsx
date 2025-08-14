import { useAppDispatch } from '@/store/hooks/hooks';
import { setCurrentPage } from '@/store/slices/navigationSlice';
import Link from 'next/link';
import { AppBar, Toolbar, Button, useMediaQuery, IconButton, Menu, MenuItem } from '@mui/material';
import ExportedImage from 'next-image-export-optimizer';
import Search from "../../../public/images/Search.png";
import Cart from "../../../public/images/Cart.png";
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from 'react';

export default function NavBar() {
    const dispatch = useAppDispatch();
    const isMobile = useMediaQuery('(max-width:768px)');
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleNavigation = (page: 'home' | 'catalog' | 'production' | 'about' | 'contacts') => {
        dispatch(setCurrentPage(page));
        setAnchorEl(null);
    };

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    return (
        <AppBar elevation={0} position='relative' sx={{
            pl: { xs: "16px", md: "40px" },
            pr: { xs: "16px", md: "40px" },
            backgroundColor: "white"
        }}>
            <Toolbar>
                <nav className="w-full">
                    {isMobile ? (
                        <div className="flex justify-between items-center w-full">
                            <IconButton
                                edge="start"
                                color="inherit"
                                aria-label="menu"
                                onClick={handleMenuOpen}
                                sx={{ color: '#161616' }}
                            >
                                <MenuIcon />
                            </IconButton>
                            <Menu
                                anchorEl={anchorEl}
                                open={open}
                                onClose={handleMenuClose}
                            >
                                <MenuItem component={Link} href="/catalog" onClick={handleMenuClose} sx={{ color: '#161616', whiteSpace: 'nowrap' }}>Каталог</MenuItem>
                                <MenuItem component={Link} href="/production" onClick={handleMenuClose} sx={{ color: '#161616', whiteSpace: 'normal' }}>
                                    <span className="text-[#161616]">Наше производство</span>
                                </MenuItem>
                                <MenuItem component={Link} href="/about" onClick={handleMenuClose} sx={{ color: '#161616', whiteSpace: 'nowrap' }}>
                                    <span className="text-[#161616]">О компании</span>
                                </MenuItem>
                                <MenuItem component={Link} href="/contacts" onClick={handleMenuClose} sx={{ color: '#161616', whiteSpace: 'nowrap' }}>
                                    <span className="text-[#161616]">Контакты</span>
                                </MenuItem>
                            </Menu>

                            <div className='flex'>
                                <IconButton sx={{ backgroundColor: "#F4F5F8", marginX: 1 }}>
                                    <ExportedImage alt='Search' width={24} height={24} src={Search} />
                                </IconButton>
                                <IconButton sx={{ backgroundColor: "#F4F5F8", marginX: 1 }} component={Link} href="/cart">
                                    <ExportedImage alt='Cart' width={24} height={24} src={Cart} />
                                </IconButton>
                            </div>
                        </div>
                    ) : (
                        <ul className="flex flex-row justify-between items-center">
                            <div className="flex">
                                <li className="mx-[8px]">
                                    <Button sx={{
                                        backgroundColor: "#F4F5F8",
                                        width: "104px",
                                        height: "44px",
                                        textTransform: 'none',
                                        color: '#161616',
                                        whiteSpace: 'nowrap'
                                    }} component={Link} href="/catalog" className="text-[#161616] text-[16px] md:text-[20px] flex justify-center items-center transition-colors my-[12px] mx-[20px]">
                                        Каталог
                                    </Button>
                                </li>
                                <li className="mx-[8px]">
                                    <Button sx={{
                                        backgroundColor: "#F4F5F8",
                                        width: 'auto',
                                        height: "44px",
                                        textTransform: 'none',
                                        color: '#161616',
                                        whiteSpace: 'nowrap',
                                        px: 2
                                    }}
                                        className="text-[#161616] text-[16px] md:text-[20px] flex justify-center items-center transition-colors my-[12px] mx-[20px]"
                                        component={Link}
                                        href="/production"
                                    >
                                        Наше производство
                                    </Button>
                                </li>
                                <li className="mx-[8px]">
                                    <Button sx={{
                                        backgroundColor: "#F4F5F8",
                                        width: "104px",
                                        height: "44px",
                                        textTransform: 'none',
                                        color: '#161616',
                                        whiteSpace: 'nowrap'
                                    }}
                                        className="text-[#161616] text-[16px] md:text-[20px] flex justify-center items-center transition-colors my-[12px] mx-[20px]"
                                        component={Link}
                                        href="/about"
                                    >
                                        О компании
                                    </Button>
                                </li>
                                <li className="mx-[8px]">
                                    <Button sx={{
                                        backgroundColor: "#F4F5F8",
                                        width: "104px",
                                        height: "44px",
                                        textTransform: 'none',
                                        color: '#161616',
                                        whiteSpace: 'nowrap'
                                    }}
                                        className="text-[#161616] text-[16px] md:text-[20px] flex justify-center items-center transition-colors my-[12px] mx-[20px]"
                                        component={Link}
                                        href="/contacts"
                                    >
                                        Контакты
                                    </Button>
                                </li>
                            </div>

                            <div className='flex flex-row'>
                                <li className="mx-[8px]">
                                    <Button sx={{
                                        backgroundColor: "#F4F5F8",
                                        width: "44px",
                                        height: "44px"
                                    }} 
                                        onClick={() => handleNavigation('contacts')}
                                        className="text-[#161616] text-[20px] flex justify-center items-center transition-colors my-[12px] mx-[20px]"
                                    >
                                        <ExportedImage alt='' width={24} height={24} src={Search}/>
                                    </Button>
                                </li>
                                <li className="mx-[8px]">
                                    <Button sx={{
                                        backgroundColor: "#F4F5F8",
                                        width: "44px",
                                        height: "44px"
                                    }} 
                                        className="text-[#161616] text-[20px] flex justify-center items-center transition-colors my-[12px] mx-[20px]"
                                        component={Link}
                                        href="/cart"
                                    >
                                        <ExportedImage alt='' width={24} height={24} src={Cart}/>
                                    </Button>
                                </li>
                                <li className="mx-[8px]">
                                    <Button 
                                        sx={{
                                            backgroundColor: "#202226",
                                            width: { xs: "180px", md: "240px" },
                                            height: "44px",
                                            textTransform: 'none',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis' 
                                        }} 
                                        onClick={() => handleNavigation('contacts')}
                                    >
                                        <Link 
                                            href="#" 
                                            className='text-[#FFFFFF] text-[14px] md:text-[16px] flex justify-center items-center w-full h-full'
                                            style={{
                                                padding: '12px 20px',
                                                whiteSpace: 'nowrap'
                                            }}
                                        >
                                            Запросить консультацию
                                        </Link>
                                    </Button>
                                </li>
                            </div>
                        </ul>
                    )}
                </nav>
            </Toolbar>
        </AppBar>
    );
}