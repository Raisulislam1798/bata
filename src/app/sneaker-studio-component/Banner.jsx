import Image from 'next/image';
import React from 'react';
import { FaArrowRightLong, FaArrowRotateLeft, FaArrowRotateRight } from 'react-icons/fa6';
import { RiCodeSSlashFill } from 'react-icons/ri';

const Banner = () => {
    return (
        <section className="w-full bg-[#e5ebec] px-6 py-12 md:px-12 lg:px-16">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">

                <div className="space-y-7 lg:col-span-5">
                    <h1 className="text-5xl font-extrabold  tracking-tight text-neutral-950 sm:text-6xl">
                        Sneaker
                        <span className="block text-neutral-950">Studio</span>
                    </h1>

                    <p className="max-w-md text-sm leading-relaxed text-neutral-600">
                        Every occasion deserves its own look: a sharp pair for a movie date, a
                        powerful one for the morning run, an easy one for catching up with
                        friends. Sneaker Studio is where you ace them all.
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-black px-6 py-3 text-xs font-medium text-white transition-colors duration-200 hover:bg-red-600"
                        >
                            <span>Shop all sneakers</span>
                            <span> <FaArrowRightLong /></span>
                        </button>

                        <button
                            type="button"
                            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-neutral-900 bg-transparent px-6 py-3 text-xs font-medium text-neutral-900 transition-colors duration-200 hover:bg-black hover:text-white"
                        >
                            Find your pair
                        </button>
                    </div>

                    <div className="grid grid-cols-3 gap-6 border-t border-neutral-400 pt-6">
                        <div>
                            <p className="text-[10px] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
                                STYLES
                            </p>
                            <p className="mt-1 text-2xl font-bold text-neutral-950">390+</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
                                BRANDS
                            </p>
                            <p className="mt-1 text-2xl font-bold text-neutral-950">10</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
                                SHARE YOURS
                            </p>
                            <p className="mt-1 text-sm font-bold text-red-600">
                                #batasneakerstudio
                            </p>
                        </div>
                    </div>
                </div>


                <div className="relative flex flex-col pl-5 justify-between lg:col-span-7">
                    <div className="flex justify-end">
                        <div className="flex h-15 w-15 items-center justify-center rounded-full text-center text-2xl font-semibold  text-black border border-black transition-colors duration-300 hover:bg-black hover:text-white">
                            <FaArrowRightLong />
                        </div>
                    </div>

                    <div className="relative my-2 flex min-h-65 items-center justify-center sm:min-h-80">
                        <span
                            aria-hidden="true"
                            className="pointer-events-none select-none text-6xl font-black  text-neutral-50/70 lg:text-9xl"
                        >
                            POWER
                        </span>

                        <div className="absolute inset-0 flex items-center justify-center">
                            <Image
                                src="https://www.batabd.com/cdn/shop/files/1_a7b895a3-ca20-4bab-be4f-0f56f69195f5.jpg?v=1791108277&width=1000"
                                alt="Power Dema"
                                width={1200}
                                height={2400}
                                className="h-100 w-100 object-contain mix-blend-multiply transition-all duration-300 hover:scale-125"
                            />
                        </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-start gap-3">
                        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-[11px] text-neutral-700">
                            <span>Rotate</span>
                            <span className="text-neutral-400 inline-flex items-center justify-center"><FaArrowRotateLeft /> • • <FaArrowRotateRight /></span>
                        </div>
                        <button
                            type="button"
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-[11px] text-neutral-700 transition hover:border-black"
                        >
                            <span><RiCodeSSlashFill /></span>
                            <span>See the sole</span>
                        </button>
                    </div>

                    <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
                        <div>
                            <p className="text-[10px] font-semibold tracking-[0.16em] text-neutral-500 uppercase">
                                POWER
                            </p>
                            <h2 className="text-2xl font-bold text-neutral-950">Dema</h2>
                            <div className="mt-1 flex items-center gap-3 text-xs">
                                <span className="font-semibold text-neutral-900">Tk 7,999</span>
                                <a
                                    href="#"
                                    className="inline-flex items-center gap-1 border-b border-neutral-900 pb-0.5 font-medium text-neutral-900 hover:border-red-600 hover:text-red-600"
                                >
                                    <span>Shop this pair</span>
                                    <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    className="flex h-10 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-white p-1 hover:border-neutral-400 "
                                >
                                    <Image
                                        src="https://www.batabd.com/cdn/shop/files/1_a7b895a3-ca20-4bab-be4f-0f56f69195f5.jpg?v=1791108277&width=160"
                                        alt="Variant 1"
                                        width={44}
                                        height={32}
                                        className="h-full w-full object-contain"
                                    />
                                </button>
                                <button
                                    type="button"
                                    className="flex h-10 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-white p-1 hover:border-neutral-400"
                                >
                                    <Image
                                        src="https://www.batabd.com/cdn/shop/files/1_f7e45223-6d76-413b-933f-d1c014432541.jpg?v=1791356350&width=160"
                                        alt="Variant 2"
                                        width={44}
                                        height={32}
                                        className="h-full w-full object-contain"
                                    />
                                </button>
                                <button
                                    type="button"
                                    className="flex h-10 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-white p-1 hover:border-neutral-400"
                                >
                                    <Image
                                        src="https://www.batabd.com/cdn/shop/files/1_0fdc8fe6-6ce5-40d8-9530-f96a618306c7.jpg?v=1790868118&width=160"
                                        alt="Variant 3"
                                        width={44}
                                        height={32}
                                        className="h-full w-full object-contain"
                                    />
                                </button>
                                <button
                                    type="button"
                                    className="flex h-10 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-white p-1 hover:border-neutral-400"
                                >
                                    <Image
                                        src="https://www.batabd.com/cdn/shop/files/8286018_1.jpg?v=1787117097&width=160"
                                        alt="Variant 4"
                                        width={44}
                                        height={32}
                                        className="h-full w-full object-contain"
                                    />
                                </button>
                                <button
                                    type="button"
                                    className="flex h-10 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-white p-1 hover:border-neutral-400"
                                >
                                    <Image
                                        src="https://www.batabd.com/cdn/shop/files/1_76893eaf-9387-48f9-83ac-22a086f31563.jpg?v=1787850566&width=160"
                                        alt="Variant 5"
                                        width={44}
                                        height={32}
                                        className="h-full w-full object-contain"
                                    />
                                </button>
                                <button
                                    type="button"
                                    className="flex h-10 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-white p-1 hover:border-neutral-400"
                                >
                                    <Image
                                        src="https://www.batabd.com/cdn/shop/files/5581254_1.jpg?v=1786889050&width=160"
                                        alt="Variant 6"
                                        width={44}
                                        height={32}
                                        className="h-full w-full object-contain"
                                    />
                                </button>
                            </div>

                            <span className="ml-2 text-xs font-medium text-neutral-500">
                                01 / 06
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;