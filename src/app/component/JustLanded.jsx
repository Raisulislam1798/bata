'use client'
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { CiHeart } from 'react-icons/ci';
import { FaArrowRightLong } from 'react-icons/fa6';

const JustLanded = () => {

    const [btn, setbtn] = useState("1")


    return (

        <div className='max-w-6xl mx-auto mb-12'>
            <div className='flex items-center justify-between max-w-10/12 lg:max-w-6xl mx-auto  my-10'>
                <h1 className='text-2xl font-semibold'>Just Landed</h1>
                <p className='flex justify-center items-center text-xs border-b text-black'>Shop all Casuals <FaArrowRightLong /></p>
            </div>
            <div className="w-fit max-w-full rounded-full   text-xs bg-neutral-100 p-1 ">
                <div className="flex flex-row overflow-x-auto w-screen md:w-fit items-center    gap-1 ">
                    <div
                        onClick={() => setbtn("1")}
                        className={`cursor-pointer rounded-full px-5 py-2.5 font-medium ${btn === "1" ? "bg-black text-white" : "bg-transparent text-neutral-700"
                            }`}
                    >
                        Casuals
                    </div>
                    <div
                        onClick={() => setbtn("2")}
                        className={`cursor-pointer rounded-full px-5 py-2.5 font-medium ${btn === "2" ? "bg-black text-white" : "bg-transparent text-neutral-700"
                            }`}
                    >
                        Sneakers
                    </div>
                    <div
                        onClick={() => setbtn("3")}
                        className={`cursor-pointer rounded-full px-5 py-2.5 font-medium ${btn === "3" ? "bg-black text-white" : "bg-transparent text-neutral-700"
                            }`}
                    >
                        Ladies Sandals
                    </div>
                    <div
                        onClick={() => setbtn("4")}
                        className={`cursor-pointer rounded-full px-5 py-2.5 font-medium ${btn === "4" ? "bg-black text-white" : "bg-transparent text-neutral-700"
                            }`}
                    >
                        Sandals
                    </div>
                    <div
                        onClick={() => setbtn("5")}
                        className={`cursor-pointer rounded-full px-5 py-2.5 font-medium ${btn === "5" ? "bg-black text-white" : "bg-transparent text-neutral-700"
                            }`}
                    >
                        Formals
                    </div>
                    <div
                        onClick={() => setbtn("6")}
                        className={`cursor-pointer rounded-full px-5 py-2.5 font-medium ${btn === "6" ? "bg-black text-white" : "bg-transparent text-neutral-700"
                            }`}
                    >
                        Accessories
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6 max-w-10/12 lg:max-w-6xl mx-auto'>
               

                <div>
                    <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                        <button
                            type="button"
                            className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                        >
                            <CiHeart className="text-xl" />
                        </button>

                        <Link href="../singleitem" className="flex items-center justify-center">
                            <Image
                                src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                alt="product"
                                width={800}
                                height={800}
                                className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                            />
                        </Link>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            <Link href="">WEINBRENNER</Link>
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                            <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            <Link href="">Tk 7,999</Link>
                        </p>
                    </div>
                </div>


                <div>
                    <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                        <button
                            type="button"
                            className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                        >
                            <CiHeart className="text-xl" />
                        </button>

                        <Link href="/" className="flex items-center justify-center">
                            <Image
                                src="https://www.batabd.com/cdn/shop/products/8899032_700X650_2.jpg?v=1756580437&width=450"
                                alt="product"
                                width={800}
                                height={800}
                                className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                            />
                        </Link>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            <Link href="">WEINBRENNER</Link>
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                            <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            <Link href="">Tk 7,999</Link>
                        </p>
                    </div>
                </div>


                <div>
                    <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                        <button
                            type="button"
                            className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                        >
                            <CiHeart className="text-xl" />
                        </button>

                        <Link href="/" className="flex items-center justify-center">
                            <Image
                                src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                alt="product"
                                width={800}
                                height={800}
                                className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                            />
                        </Link>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            <Link href="">WEINBRENNER</Link>
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                            <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            <Link href="">Tk 7,999</Link>
                        </p>
                    </div>
                </div>


                <div>
                    <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                        <button
                            type="button"
                            className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                        >
                            <CiHeart className="text-xl" />
                        </button>

                        <Link href="/" className="flex items-center justify-center">
                            <Image
                                src="https://www.batabd.com/cdn/shop/products/1_14431d83-46b5-4e5c-8345-efd51b2baf7b.jpg?v=1756578973&width=450"
                                alt="product"
                                width={800}
                                height={800}
                                className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                            />
                        </Link>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            <Link href="">WEINBRENNER</Link>
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                            <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            <Link href="">Tk 7,999</Link>
                        </p>
                    </div>
                </div>


                <div>
                    <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                        <button
                            type="button"
                            className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                        >
                            <CiHeart className="text-xl" />
                        </button>

                        <Link href="/" className="flex items-center justify-center">
                            <Image
                                src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                alt="product"
                                width={800}
                                height={800}
                                className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                            />
                        </Link>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            <Link href="">WEINBRENNER</Link>
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                            <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            <Link href="">Tk 7,999</Link>
                        </p>
                    </div>
                </div>


                <div>
                    <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                        <button
                            type="button"
                            className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                        >
                            <CiHeart className="text-xl" />
                        </button>

                        <Link href="/" className="flex items-center justify-center">
                            <Image
                                src="https://www.batabd.com/cdn/shop/files/1_be426c7e-98ae-4d1f-9928-a1fa6912e5c0.jpg?v=1791106163&width=450"
                                alt="product"
                                width={800}
                                height={800}
                                className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                            />
                        </Link>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            <Link href="">WEINBRENNER</Link>
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                            <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            <Link href="">Tk 7,999</Link>
                        </p>
                    </div>
                </div>

                <div>
                    <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                        <button
                            type="button"
                            className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                        >
                            <CiHeart className="text-xl" />
                        </button>

                        <Link href="/" className="flex items-center justify-center">
                            <Image
                                src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                alt="product"
                                width={800}
                                height={800}
                                className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                            />
                        </Link>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            <Link href="">WEINBRENNER</Link>
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                            <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            <Link href="">Tk 7,999</Link>
                        </p>
                    </div>
                </div>


                <div>
                    <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                        <button
                            type="button"
                            className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                        >
                            <CiHeart className="text-xl" />
                        </button>

                        <Link href="/" className="flex items-center justify-center">
                            <Image
                                src="https://www.batabd.com/cdn/shop/files/1_d000a529-d5d2-47c6-ab00-9f111c2aba59.jpg?v=1790867304&width=450"
                                alt="product"
                                width={800}
                                height={800}
                                className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                            />
                        </Link>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            <Link href="">WEINBRENNER</Link>
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                            <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            <Link href="">Tk 7,999</Link>
                        </p>
                    </div>
                </div>



            </div>


        </div>
    );
};

export default JustLanded;