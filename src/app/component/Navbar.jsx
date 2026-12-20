'use client'
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { BsGraphUpArrow } from 'react-icons/bs';
import { CiHeart, CiSearch } from 'react-icons/ci';
import { FiArrowRight, FiChevronRight, FiShoppingBag } from 'react-icons/fi';
import { RiAccountCircleLine, RiMenu3Line } from 'react-icons/ri';

const Navbar = () => {
    const [search, setSearch] = useState(false)

    const navLinks = (
        <>
            {/* <a href="/discounted-product" className="  hover:underline underline-offset-4 ">
                DISCOUNTED PRODUCT
            </a>
            <a href="/sneaker-studio" className="  hover:underline underline-offset-4">
                SNEAKER STUDIO
            </a>
            <a href="/brands" className="  hover:underline underline-offset-4">
                BRANDS
            </a>
            <a href="/men" className="  hover:underline underline-offset-4 ">
                MEN
            </a>
            <a href="/women" className="  hover:underline underline-offset-4 ">
                WOMEN
            </a>
            <a href="/children" className="  hover:underline underline-offset-4 ">
                CHILDREN
            </a>
            <a href="/accessories" className="  hover:underline underline-offset-4">
                ACCESSORIES
            </a>
            <a href="/digital-vouchers" className="  hover:underline underline-offset-4 ">
                DIGITAL VOUCHERS
            </a>
            <a href="/bata-club" className=" hover:underline underline-offset-4">
                BATA CLUB
            </a>
            <a href="/investors" className=" hover:underline underline-offset-4">
                INVESTORS
            </a> */}
        </>
    );
    return (
        <div className='w-full h-12 lg:h-24 relative sticky top-0 z-50 bg-white '>
            <div className='py-2 flex  justify-between max-w-6xl mx-auto items-center '>
                <div className="drawer lg:hidden">
                    <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />
                    <div className="drawer-content">
                        {/* Page content here */}
                        <label htmlFor="my-drawer-1" className="btn drawer-button border-none bg-transparent"><RiMenu3Line className='' /></label>
                    </div>
                    <div className="drawer-side">
                        <label htmlFor="my-drawer-1" aria-label="close sidebar" className="drawer-overlay"></label>
                        <ul className="menu bg-base-200 min-h-full w-80 p-4">
                            {/* Sidebar content here */}

                            <li><a className='w-full py-1.5 border-b border-neutral-200'>DISCOUNTED PRODUCT</a></li>

                            <li><a className='w-full py-1.5 border-b border-neutral-200'>SNEAKER STUDIO</a></li>

                            <div className="drawer">
                                <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
                                <div className="drawer-content ">
                                    {/* Page content here */}
                                    <label htmlFor="my-drawer-2" className="btn drawer-button border-none w-full"><a className='w-full py-1.5 border-b border-neutral-200 flex justify-between'>BRANDS <FiChevronRight /></a></label>
                                </div>
                                <div className="drawer-side">
                                    <label htmlFor="my-drawer-1" aria-label="close sidebar" className="drawer-overlay"></label>
                                    <ul className="menu bg-base-200 min-h-full w-80 p-4">
                                        {/* Sidebar content here */}
                                        <li><a>Sidebar Item 1</a></li>
                                        <li><a>Sidebar Item 2</a></li>
                                    </ul>
                                </div>
                            </div>
                            <li><a>BRANDS <FiChevronRight /></a></li>
                            <li><a>MEN <FiChevronRight /></a></li>
                            <li><a>WOMEN <FiChevronRight /></a></li>
                            <li><a>CHILDREN <FiChevronRight /></a></li>
                            <li><a>ACCESSORIES <FiChevronRight /></a></li>
                            <li><a>DIGITAL VOUCHERS</a></li>
                            <li><a>BATA CLUB <FiChevronRight /></a></li>
                            <li><a>INVESTORS</a></li>
                            <ul className="menu w-full gap-1 px-6 py-5 text-sm text-neutral-500">
                                <li>
                                    <a href={"../login"} className="flex items-center gap-4 px-0 py-2.5 hover:bg-transparent hover:text-neutral-900">
                                        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                            <circle cx="12" cy="8" r="3.5" />
                                            <path d="M5.5 19.5a6.5 6.5 0 0 1 13 0" />
                                        </svg>
                                        Sign In
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="flex items-center gap-4 px-0 py-2.5 hover:bg-transparent hover:text-neutral-900">
                                        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                            <path d="M12 20s-7-4.6-9.2-9.2A5.3 5.3 0 0 1 12 5.7a5.3 5.3 0 0 1 9.2 5.1C19 15.4 12 20 12 20Z" />
                                        </svg>
                                        My Wishlists
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="flex items-center gap-4 px-0 py-2.5 hover:bg-transparent hover:text-neutral-900">
                                        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                            <path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 1 1 13 0c0 5.2-6.5 11-6.5 11Z" />
                                            <circle cx="12" cy="10" r="2.2" />
                                        </svg>
                                        Find A Store
                                    </a>
                                </li>
                                <li>
                                    <a className="flex items-center gap-4 px-0 py-2.5 hover:bg-transparent hover:text-neutral-900">
                                        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                            <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.4a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.2 1L6.6 10.8Z" />
                                        </svg>
                                        Customer care: 09666200300
                                    </a>
                                </li>
                            </ul>
                        </ul>
                    </div>
                </div>




                <label onClick={() => setSearch(!search)} className="input rounded-full  bg-slate-50 w-60 border-none hidden lg:flex">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input type="search"  required placeholder="Search" />
                </label>

                <div className={`w-full fixed inset-0 z-50 transition-all duration-200 ${search ? " opacity-100 pointer-events-auto" : " opacity-0 pointer-events-none"}`}>

                    <div className="w-screen  bg-white px-6 pb-8 pt-5 shadow-lg">
                        <div className="mx-auto max-w-4xl">

                            <div className="flex items-center gap-3 border-b border-neutral-200 pb-3">
                                <CiSearch className='text-2xl' />

                                <input
                                    type="text"
                                    placeholder="Search shoes, bags and more"
                                    className="w-full bg-transparent text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
                                />

                                <span className="shrink-0 rounded border border-neutral-200 px-1.5 py-0.5 text-[10px] font-medium text-neutral-400">
                                    Esc
                                </span>

                                <button
                                    type="button"
                                    onClick={() => setSearch(!search)}
                                    className="shrink-0 cursor-pointer p-1 text-neutral-500 hover:text-neutral-900"
                                >
                                    x
                                </button>
                            </div>


                            <div className="mt-5">
                                <div className="mb-3 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                                    <BsGraphUpArrow />
                                    <span>POPULAR SEARCHES</span>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        className="cursor-pointer rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs text-neutral-600  hover:border-neutral-900 hover:text-neutral-900"
                                    >
                                        Power
                                    </button>
                                    <button
                                        type="button"
                                        className="cursor-pointer rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs text-neutral-600  hover:border-neutral-900 hover:text-neutral-900"
                                    >
                                        Northstar
                                    </button>
                                    <button
                                        type="button"
                                        className="cursor-pointer rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs text-neutral-600  hover:border-neutral-900 hover:text-neutral-900"
                                    >
                                        Loafer
                                    </button>
                                    <button
                                        type="button"
                                        className="cursor-pointer rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs text-neutral-600  hover:border-neutral-900 hover:text-neutral-900"
                                    >
                                        Sandal
                                    </button>
                                    <button
                                        type="button"
                                        className="cursor-pointer rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs text-neutral-600  hover:border-neutral-900 hover:text-neutral-900"
                                    >
                                        Heel
                                    </button>
                                    <button
                                        type="button"
                                        className="cursor-pointer rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs text-neutral-600  hover:border-neutral-900 hover:text-neutral-900"
                                    >
                                        Casual Shoe
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>


                </div>

                <Link href={"/"}>
                    <Image src={"/bata pmg.png"} alt='bata png' width={200} height={150} className='-ml-20' />
                </Link>

                <div className='flex gap-3 text-xl'>
                    <Link href={"../login"}> <RiAccountCircleLine /></Link>
                    <CiHeart className='hidden lg:block' />
                    <FiShoppingBag href='/' />
                </div>


            </div>

            <div className='w-full h-10 border-t  border-gray-200 pt-4 shadow-sm hidden lg:block '>
                <div className='  max-w-7xl mx-auto text-xs flex justify-center gap-7 items-center '>
                    {navLinks}

                    <a href="/discounted-product" className="  hover:underline underline-offset-4 ">
                        DISCOUNTED PRODUCT
                    </a>

                    <a href="/sneaker-studio" className="  hover:underline underline-offset-4">
                        SNEAKER STUDIO
                    </a>

                    <div className='group relative'>
                        <a href="/brands" className="  hover:underline underline-offset-4">
                            BRANDS
                        </a>


                        <div className="pointer-events-none  absolute  z-20 pt-2 opacity-0 transition-all duration-200  group-hover:pointer-events-auto group-hover:opacity-100 ">

                            <div className="flex w-44 flex-col  rounded-xl bg-white p-1 shadow-sm">
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >
                                    Bata
                                </Link>
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >
                                    Bata Comfit
                                </Link>
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >
                                    Floatz by Bata
                                </Link>
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >
                                    Hush Puppies
                                </Link>
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >
                                    North Star
                                </Link>
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >
                                    Power
                                </Link>
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >
                                    Bata Red Label
                                </Link>
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >
                                    Scholl
                                </Link>
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >
                                    Weinbrenner
                                </Link>
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >
                                    Adidas
                                </Link>
                            </div>
                        </div>
                    </div>


                    <div className="group  ">
                        <a href="/men" className=" hover:underline underline-offset-4">
                            MEN
                        </a>
                        <div className="pointer-events-none  absolute inset-x-0  z-20  opacity-0 transition-all duration-200 group-hover:pointer-events-auto  group-hover:opacity-100 ">
                            <div className="w-screen border-t border-neutral-200 mt-1.5 bg-white px-6 py-8 shadow-lg">
                                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12">
                                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5 lg:col-span-7">
                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                ALL SHOES
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Apparel</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Casual Shoes</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Formal Shoes</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Mens Sandal</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Mocassino</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Sports</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BRANDS
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Adidas</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Ambassador</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata Comfit</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata Red Label</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Hush Puppies</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">North Star</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Power</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Weinbrenner</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Scholl</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY COLOR
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-black transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Black</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Blue</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-amber-900 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Brown</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-400 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Gray</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-green-700 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Green</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-red-600 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Red</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-pink-300 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Pink</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-300 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Yellow</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full border border-neutral-300 bg-white transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>White</span>
                                                </Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY PRICE
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Under Tk.1000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.1001 - Tk.1500</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.1501 - Tk.2000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.2001 - Tk.3000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.3001 - Tk.4000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.4001 - Tk.5000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Above Tk.5000</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY SIZE
                                            </h3>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">5</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">6</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">7</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">8</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">9</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">10</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">11</Link>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5">
                                        <div className="group/card flex flex-col">
                                            <Link href="" className="relative block h-56 w-full overflow-hidden rounded-xl">
                                                <Image
                                                    src="https://www.batabd.com/cdn/shop/collections/f33a83d1c22370103cd810173e19cbef.jpg?v=1655526880&width=480"
                                                    alt="Casual Shoes"
                                                    fill
                                                    className="rounded-xl object-cover transition-transform duration-300 group-hover/card:scale-105"
                                                />
                                            </Link>
                                            <Link href="" className="mt-3 text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
                                                ALL SHOES
                                            </Link>
                                            <Link href="" className="mt-1 flex items-center justify-between text-xs font-medium text-neutral-900">
                                                <span className="transition-colors underline-offset-4 group-hover/card:underline">
                                                    Casual Shoes
                                                </span>
                                                <FiArrowRight className="text-sm text-neutral-700 transition-transform duration-200 group-hover/card:translate-x-1" />
                                            </Link>
                                        </div>

                                        <div className="group/card flex flex-col">
                                            <Link href="" className="relative block h-56 w-full overflow-hidden rounded-xl">
                                                <Image
                                                    src="https://www.batabd.com/cdn/shop/collections/men-formal.jpg?v=1610355900&width=480"
                                                    alt="Formal Shoes"
                                                    fill
                                                    className="rounded-xl object-cover transition-transform duration-300 group-hover/card:scale-105"
                                                />
                                            </Link>
                                            <Link href="" className="mt-3 text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
                                                ALL SHOES
                                            </Link>
                                            <Link href="" className="mt-1 flex items-center justify-between text-xs font-medium text-neutral-900">
                                                <span className="transition-colors underline-offset-4 group-hover/card:underline">
                                                    Formal Shoes
                                                </span>
                                                <FiArrowRight className="text-sm text-neutral-700 transition-transform duration-200 group-hover/card:translate-x-1" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="group  ">
                        <a href="/women" className="  hover:underline underline-offset-4 ">
                            WOMEN
                        </a>
                        <div className="pointer-events-none  absolute inset-x-0  z-20  opacity-0 transition-all duration-200 group-hover:pointer-events-auto  group-hover:opacity-100 ">
                            <div className="w-screen border-t border-neutral-200 mt-1.5 bg-white px-6 py-8 shadow-lg">
                                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12">
                                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5 lg:col-span-7">
                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                ALL SHOES
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Apparel</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Casual Shoes</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Formal Shoes</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Mens Sandal</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Mocassino</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Sports</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BRANDS
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Adidas</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Ambassador</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata Comfit</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata Red Label</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Hush Puppies</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">North Star</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Power</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Weinbrenner</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Scholl</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY COLOR
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-black transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Black</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Blue</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-amber-900 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Brown</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-400 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Gray</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-green-700 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Green</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-red-600 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Red</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-pink-300 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Pink</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-300 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Yellow</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full border border-neutral-300 bg-white transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>White</span>
                                                </Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY PRICE
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Under Tk.1000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.1001 - Tk.1500</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.1501 - Tk.2000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.2001 - Tk.3000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.3001 - Tk.4000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.4001 - Tk.5000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Above Tk.5000</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY SIZE
                                            </h3>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">5</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">6</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">7</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">8</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">9</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">10</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">11</Link>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5">
                                        <div className="group/card flex flex-col">
                                            <Link href="" className="relative block h-56 w-full overflow-hidden rounded-xl">
                                                <Image
                                                    src="https://www.batabd.com/cdn/shop/collections/713416e138aa494033f4d48874fd9e3a.jpg?v=1655526883&width=480"
                                                    alt="Casual Shoes"
                                                    fill
                                                    className="rounded-xl object-cover transition-transform duration-300 group-hover/card:scale-105"
                                                />
                                            </Link>
                                            <Link href="" className="mt-3 text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
                                                ALL SHOES
                                            </Link>
                                            <Link href="" className="mt-1 flex items-center justify-between text-xs font-medium text-neutral-900">
                                                <span className="transition-colors underline-offset-4 group-hover/card:underline">
                                                    Casual Shoes
                                                </span>
                                                <FiArrowRight className="text-sm text-neutral-700 transition-transform duration-200 group-hover/card:translate-x-1" />
                                            </Link>
                                        </div>

                                        <div className="group/card flex flex-col">
                                            <Link href="" className="relative block h-56 w-full overflow-hidden rounded-xl">
                                                <Image
                                                    src="https://www.batabd.com/cdn/shop/collections/fe2cfeef5964ff80c0f9ef30c1ab96bd.jpg?v=1655526916&width=480"
                                                    alt="Formal Shoes"
                                                    fill
                                                    className="rounded-xl object-cover transition-transform duration-300 group-hover/card:scale-105"
                                                />
                                            </Link>
                                            <Link href="" className="mt-3 text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
                                                ALL SHOES
                                            </Link>
                                            <Link href="" className="mt-1 flex items-center justify-between text-xs font-medium text-neutral-900">
                                                <span className="transition-colors underline-offset-4 group-hover/card:underline">
                                                    Formal Shoes
                                                </span>
                                                <FiArrowRight className="text-sm text-neutral-700 transition-transform duration-200 group-hover/card:translate-x-1" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="group  ">
                        <a href="/children" className="  hover:underline underline-offset-4 ">
                            CHILDREN
                        </a>
                        <div className="pointer-events-none  absolute inset-x-0  z-20  opacity-0 transition-all duration-200 group-hover:pointer-events-auto  group-hover:opacity-100 ">
                            <div className="w-screen border-t border-neutral-200 mt-1.5 bg-white px-6 py-8 shadow-lg">
                                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12">
                                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5 lg:col-span-7">
                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                ALL SHOES
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Apparel</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Casual Shoes</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Formal Shoes</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Mens Sandal</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Mocassino</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Sports</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BRANDS
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Adidas</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Ambassador</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata Comfit</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata Red Label</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Hush Puppies</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">North Star</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Power</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Weinbrenner</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Scholl</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY COLOR
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-black transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Black</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Blue</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-amber-900 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Brown</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-400 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Gray</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-green-700 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Green</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-red-600 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Red</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-pink-300 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Pink</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-300 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Yellow</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full border border-neutral-300 bg-white transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>White</span>
                                                </Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY PRICE
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Under Tk.1000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.1001 - Tk.1500</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.1501 - Tk.2000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.2001 - Tk.3000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.3001 - Tk.4000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.4001 - Tk.5000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Above Tk.5000</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY SIZE
                                            </h3>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">5</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">6</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">7</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">8</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">9</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">10</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">11</Link>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5">
                                        <div className="group/card flex flex-col">
                                            <Link href="" className="relative block h-56 w-full overflow-hidden rounded-xl">
                                                <Image
                                                    src="https://www.batabd.com/cdn/shop/files/1_59d7ce5e-83ec-4ec1-a29a-c523285039bc.jpg?v=1797139109&width=480"
                                                    alt="Casual Shoes"
                                                    fill
                                                    className="rounded-xl object-cover transition-transform duration-300 group-hover/card:scale-105"
                                                />
                                            </Link>
                                            <Link href="" className="mt-3 text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
                                                ALL SHOES
                                            </Link>
                                            <Link href="" className="mt-1 flex items-center justify-between text-xs font-medium text-neutral-900">
                                                <span className="transition-colors underline-offset-4 group-hover/card:underline">
                                                    Casual Shoes
                                                </span>
                                                <FiArrowRight className="text-sm text-neutral-700 transition-transform duration-200 group-hover/card:translate-x-1" />
                                            </Link>
                                        </div>

                                        <div className="group/card flex flex-col">
                                            <Link href="" className="relative block h-56 w-full overflow-hidden rounded-xl">
                                                <Image
                                                    src="https://www.batabd.com/cdn/shop/files/1_82d7dc98-8325-4101-b156-4943924a853b.jpg?v=1756573890&width=480"
                                                    alt="Formal Shoes"
                                                    fill
                                                    className="rounded-xl object-cover transition-transform duration-300 group-hover/card:scale-105"
                                                />
                                            </Link>
                                            <Link href="" className="mt-3 text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
                                                ALL SHOES
                                            </Link>
                                            <Link href="" className="mt-1 flex items-center justify-between text-xs font-medium text-neutral-900">
                                                <span className="transition-colors underline-offset-4 group-hover/card:underline">
                                                    Formal Shoes
                                                </span>
                                                <FiArrowRight className="text-sm text-neutral-700 transition-transform duration-200 group-hover/card:translate-x-1" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="group  ">
                        <a href="/accessories" className="  hover:underline underline-offset-4">
                            ACCESSORIES
                        </a>
                        <div className="pointer-events-none  absolute inset-x-0  z-20  opacity-0 transition-all duration-200 group-hover:pointer-events-auto  group-hover:opacity-100 ">
                            <div className="w-screen border-t border-neutral-200 mt-1.5 bg-white px-6 py-8 shadow-lg">
                                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12">
                                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5 lg:col-span-7">
                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                ALL SHOES
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Apparel</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Casual Shoes</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Formal Shoes</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Mens Sandal</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Mocassino</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Sports</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BRANDS
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Adidas</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Ambassador</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata Comfit</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Bata Red Label</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Hush Puppies</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">North Star</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Power</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Weinbrenner</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Scholl</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY COLOR
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-black transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Black</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Blue</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-amber-900 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Brown</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-400 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Gray</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-green-700 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Green</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-red-600 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Red</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-pink-300 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Pink</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-300 transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>Yellow</span>
                                                </Link>
                                                <Link href="" className="group/color flex w-fit items-center gap-2.5 transition-colors hover:text-black hover:underline underline-offset-4">
                                                    <span className="h-2.5 w-2.5 rounded-full border border-neutral-300 bg-white transition-transform duration-200 group-hover/color:scale-125" />
                                                    <span>White</span>
                                                </Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY PRICE
                                            </h3>
                                            <div className="flex flex-col gap-2.5 text-xs text-neutral-700">
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Under Tk.1000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.1001 - Tk.1500</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.1501 - Tk.2000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.2001 - Tk.3000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.3001 - Tk.4000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Tk.4001 - Tk.5000</Link>
                                                <Link href="" className="w-fit transition-colors hover:text-black hover:underline underline-offset-4">Above Tk.5000</Link>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                                                BY SIZE
                                            </h3>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">5</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">6</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">7</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">8</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">9</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">10</Link>
                                                <Link href="" className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 text-xs text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">11</Link>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5">
                                        <div className="group/card flex flex-col">
                                            <Link href="" className="relative block h-56 w-full overflow-hidden rounded-xl">
                                                <Image
                                                    src="https://www.batabd.com/cdn/shop/collections/5f5572de5d5ad7bdaa6abaab156da976.jpg?v=1655526918&width=480"
                                                    alt="Casual Shoes"
                                                    fill
                                                    className="rounded-xl object-cover transition-transform duration-300 group-hover/card:scale-105"
                                                />
                                            </Link>
                                            <Link href="" className="mt-3 text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
                                                ALL SHOES
                                            </Link>
                                            <Link href="" className="mt-1 flex items-center justify-between text-xs font-medium text-neutral-900">
                                                <span className="transition-colors underline-offset-4 group-hover/card:underline">
                                                    Casual Shoes
                                                </span>
                                                <FiArrowRight className="text-sm text-neutral-700 transition-transform duration-200 group-hover/card:translate-x-1" />
                                            </Link>
                                        </div>

                                        <div className="group/card flex flex-col">
                                            <Link href="" className="relative block h-56 w-full overflow-hidden rounded-xl">
                                                <Image
                                                    src="https://www.batabd.com/cdn/shop/products/1_b1f0a2bb-54e5-457c-9490-ce37fc061c7a.jpg?v=1756578899&width=480"
                                                    alt="Formal Shoes"
                                                    fill
                                                    className="rounded-xl object-cover transition-transform duration-300 group-hover/card:scale-105"
                                                />
                                            </Link>
                                            <Link href="" className="mt-3 text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
                                                ALL SHOES
                                            </Link>
                                            <Link href="" className="mt-1 flex items-center justify-between text-xs font-medium text-neutral-900">
                                                <span className="transition-colors underline-offset-4 group-hover/card:underline">
                                                    Formal Shoes
                                                </span>
                                                <FiArrowRight className="text-sm text-neutral-700 transition-transform duration-200 group-hover/card:translate-x-1" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <a href="/digital-vouchers" className="  hover:underline underline-offset-4 ">
                        DIGITAL VOUCHERS
                    </a>

                    <div className='group relative'>
                        <a href="/bata-club" className=" hover:underline underline-offset-4">
                            BATA CLUB
                        </a>


                        <div className="pointer-events-none  absolute  z-20 pt-2 opacity-0 transition-all duration-200  group-hover:pointer-events-auto group-hover:opacity-100 ">

                            <div className="flex w-44 flex-col  rounded-xl bg-white p-1 shadow-sm">
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >

                                    Check your Bata Club points
                                </Link>
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >

                                    Register Yourself
                                </Link>
                                <Link
                                    href=""
                                    className="flex h-9 w-full items-center rounded-lg px-3 transition-colors hover:bg-slate-100"
                                >

                                    Bata Club Benefits
                                </Link>

                            </div>
                        </div>
                    </div>



                    <a href="/investors" className=" hover:underline underline-offset-4">
                        INVESTORS
                    </a>
                </div>

            </div>
        </div>
    );
};

export default Navbar;