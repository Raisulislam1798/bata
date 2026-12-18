'use client'
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

const OurBrands = () => {
    const [brandTab, setBrandTab] = useState("1");
    return (
        <div className=' container max-w-10/12 lg:max-w-6xl mx-auto'>
            <p className='text-xs text-gray-500'>Our Brand </p>
            <h1 className='text-3xl font-semibold mt-2'>Shop by brand</h1>


            <div className='mt-6 flex flex-col lg:flex-row gap-3'>
                <div className="flex overflow-x-auto w-screen lg:w-56 lg:flex-col gap-1 shrink-0">
                    <div
                        onClick={() => setBrandTab("1")}
                        className={`flex shrink-0 cursor-pointer items-center rounded-lg px-4 py-3 transition-colors ${brandTab === "1"
                            ? "bg-[#f4ebe6] text-neutral-900"
                            : "bg-transparent text-neutral-700 hover:bg-neutral-100"
                            }`}
                    >
                        <Image
                            src="https://www.batabd.com/cdn/shop/t/43/assets/fl-logo-bata.png?v=28136522258512942331791776873"
                            alt="Bata logo"
                            width={90}
                            height={32}
                            className="h-7 w-auto object-contain "
                        />
                    </div>

                    <div
                        onClick={() => setBrandTab("2")}
                        className={`cursor-pointer shrink-0 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${brandTab === "2"
                            ? "bg-[#f4ebe6] text-neutral-900"
                            : "bg-transparent text-neutral-700 hover:bg-neutral-100"
                            }`}
                    >
                        Bata Comfit
                    </div>

                    <div
                        onClick={() => setBrandTab("3")}
                        className={`cursor-pointer shrink-0 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${brandTab === "3"
                            ? "bg-[#f4ebe6] text-neutral-900"
                            : "bg-transparent text-neutral-700 hover:bg-neutral-100"
                            }`}
                    >
                        Floatz by Bata
                    </div>

                    <div
                        onClick={() => setBrandTab("4")}
                        className={`cursor-pointer  shrink-0 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${brandTab === "4"
                            ? "bg-[#f4ebe6] text-neutral-900"
                            : "bg-transparent text-neutral-700 hover:bg-neutral-100"
                            }`}
                    >
                        Bata Red Label
                    </div>

                    <div
                        onClick={() => setBrandTab("5")}
                        className={`cursor-pointer shrink-0 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${brandTab === "5"
                            ? "bg-[#f4ebe6] text-neutral-900"
                            : "bg-transparent text-neutral-700 hover:bg-neutral-100"
                            }`}
                    >
                        Scholl
                    </div>

                    <div
                        onClick={() => setBrandTab("6")}
                        className={`flex cursor-pointer shrink-0 items-center rounded-lg px-4 py-3 transition-colors ${brandTab === "6"
                            ? "bg-[#f4ebe6] text-neutral-900"
                            : "bg-transparent text-neutral-700 hover:bg-neutral-100"
                            }`}
                    >
                        <Image
                            src="https://www.batabd.com/cdn/shop/t/43/assets/fl-logo-power.png?v=173277483212860180121791776874"
                            alt="Power logo"
                            width={90}
                            height={32}
                            className="h-7 w-auto object-contain"
                        />
                    </div>

                    <div
                        onClick={() => setBrandTab("7")}
                        className={`flex cursor-pointer shrink-0 items-center rounded-lg px-4 py-3 transition-colors ${brandTab === "7"
                            ? "bg-[#f4ebe6] text-neutral-900"
                            : "bg-transparent text-neutral-700 hover:bg-neutral-100"
                            }`}
                    >
                        <Image
                            src="https://www.batabd.com/cdn/shop/t/43/assets/fl-logo-north-star.png?v=60425667540340150251791776874"
                            alt="North Star logo"
                            width={90}
                            height={32}
                            className="h-7 w-auto object-contain"
                        />
                    </div>

                    <div
                        onClick={() => setBrandTab("8")}
                        className={`flex cursor-pointer shrink-0 items-center rounded-lg px-4 py-3 transition-colors ${brandTab === "8"
                            ? "bg-[#f4ebe6] text-neutral-900"
                            : "bg-transparent text-neutral-700 hover:bg-neutral-100"
                            }`}
                    >
                        <Image
                            src="https://www.batabd.com/cdn/shop/t/43/assets/fl-logo-weinbrenner.png?v=89291890974543296291791776874"
                            alt="Weinbrenner logo"
                            width={110}
                            height={32}
                            className="h-6 w-auto object-contain"
                        />
                    </div>

                    <div
                        onClick={() => setBrandTab("9")}
                        className={`flex cursor-pointer shrink-0 items-center rounded-lg px-4 py-3 transition-colors ${brandTab === "9"
                            ? "bg-[#f4ebe6] text-neutral-900"
                            : "bg-transparent text-neutral-700 hover:bg-neutral-100"
                            }`}
                    >
                        <Image
                            src="https://www.batabd.com/cdn/shop/t/43/assets/fl-logo-adidas.png?v=47122444553490395111791776873"
                            alt="Adidas logo"
                            width={80}
                            height={32}
                            className="h-7 w-auto object-contain"
                        />
                    </div>

                    <div
                        onClick={() => setBrandTab("10")}
                        className={`cursor-pointer shrink-0 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${brandTab === "10"
                            ? "bg-[#f4ebe6] text-neutral-900"
                            : "bg-transparent text-neutral-700 hover:bg-neutral-100"
                            }`}
                    >
                        Hush Puppies
                    </div>
                </div>

                <div>
                    <div className="w-full rounded-2xl bg-[#f4ebe6] p-8 ">
                        <div className="mb-7 flex items-center justify-between">
                            <div>
                                <Image
                                    src="https://www.batabd.com/cdn/shop/t/43/assets/fl-logo-bata.png?v=28136522258512942331791776873"
                                    alt="Bata logo"
                                    width={140}
                                    height={48}
                                    className="h-10 w-auto object-contain"
                                />
                                <p className="mt-1 text-xs font-medium text-neutral-500">
                                    945 styles
                                </p>
                            </div>

                            <Link
                                href=""
                                className="rounded-full bg-neutral-950 px-5 py-2.5 text-xs font-medium text-white transition hover:bg-neutral-800"
                            >
                                Shop Bata →
                            </Link>
                        </div>

                        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
                            <div>
                                <Link
                                    href=""
                                    className="group flex h-60 items-center justify-center overflow-hidden rounded-xl bg-white p-4"
                                >
                                    <Image
                                        src="https://www.batabd.com/cdn/shop/files/1_addfd251-f92d-453f-ad8c-51fa68681714.jpg?v=1797139126&width=500"
                                        alt="Bata Women Picky"
                                        width={400}
                                        height={400}
                                        className="max-h-40 w-auto object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-105"
                                    />
                                </Link>
                                <div className="mt-2.5 space-y-1">
                                    <p className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                                        <Link href="">BATA (WOMEN) PICKY</Link>
                                    </p>
                                    <p className="text-xs font-semibold text-neutral-900">
                                        <Link href="">Tk 1,299</Link>
                                    </p>
                                </div>
                            </div>

                            <div>
                                <Link
                                    href=""
                                    className="group flex h-60 items-center justify-center overflow-hidden rounded-xl bg-white p-4"
                                >
                                    <Image
                                        src="https://www.batabd.com/cdn/shop/files/1_6c1e4be8-bb11-4640-8fa9-8e5a09b3c5f4.jpg?v=1797139119&width=500"
                                        alt="Bata Women Birkens 1"
                                        width={400}
                                        height={400}
                                        className="max-h-40 w-auto object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-105"
                                    />
                                </Link>
                                <div className="mt-2.5 space-y-1">
                                    <p className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                                        <Link href="">BATA (WOMEN) BIRKENS</Link>
                                    </p>
                                    <p className="text-xs font-semibold text-neutral-900">
                                        <Link href="">Tk 2,999</Link>
                                    </p>
                                </div>
                            </div>

                            <div>
                                <Link
                                    href=""
                                    className="group flex h-60 items-center justify-center overflow-hidden rounded-xl bg-white p-4"
                                >
                                    <Image
                                        src="https://www.batabd.com/cdn/shop/files/1_895fc57f-f10b-4a09-bbf7-0e107826777c.jpg?v=1797139118&width=500"
                                        alt="Bata Women Birkens 2"
                                        width={400}
                                        height={400}
                                        className="max-h-40 w-auto object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-105"
                                    />
                                </Link>
                                <div className="mt-2.5 space-y-1">
                                    <p className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                                        <Link href="">BATA (WOMEN) BIRKENS</Link>
                                    </p>
                                    <p className="text-xs font-semibold text-neutral-900">
                                        <Link href="">Tk 2,999</Link>
                                    </p>
                                </div>
                            </div>

                            <div>
                                <Link
                                    href=""
                                    className="group flex h-60 items-center justify-center overflow-hidden rounded-xl bg-white p-4"
                                >
                                    <Image
                                        src="https://www.batabd.com/cdn/shop/files/1_59d7ce5e-83ec-4ec1-a29a-c523285039bc.jpg?v=1797139109&width=500"
                                        alt="Bata Children Hulk"
                                        width={400}
                                        height={400}
                                        className="max-h-40 w-auto object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-105"
                                    />
                                </Link>
                                <div className="mt-2.5 space-y-1">
                                    <p className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                                        <Link href="">BATA (CHILDREN) HULK</Link>
                                    </p>
                                    <p className="text-xs font-semibold text-neutral-900">
                                        <Link href="">Tk 1,999</Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>




        </div>

    );
};

export default OurBrands;