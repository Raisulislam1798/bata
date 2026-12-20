'use client'
import Image from 'next/image';
import React, { useState } from 'react';

const MadeForMoving = () => {
    const [active, setActive] = useState(1);
    return (
        <div>
            <div className="mx-auto flex w-full max-w-6xl items-end justify-between gap-4 py-6">
                <div>
                    <p className="text-[11px] font-medium tracking-[0.18em] text-neutral-500 uppercase">
                        MADE FOR MOVING
                    </p>
                    <h2 className="mt-1 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                        What&apos;s your activity?
                    </h2>
                </div>

                <a
                    href="#"
                    className="inline-flex items-center gap-1.5 border-b border-neutral-900 pb-0.5 text-xs font-medium text-neutral-900 transition hover:border-neutral-500 hover:text-neutral-600"
                >
                    <span>All sneakers</span>
                    <span aria-hidden="true">→</span>
                </a>
            </div>

            <div className="grid w-full max-w-6xl mx-auto grid-cols-6 gap-4">

                <div
                    onMouseEnter={() => setActive(1)}
                    className={`flex min-h-105 flex-col justify-between overflow-hidden rounded-3xl bg-[#e6ebe4] p-6 transition-all duration-300 ${active === 1 ? " col-span-3" : "col-span-1"
                        }`}
                >
                    <span className={`text-xs font-medium ${active === 1 ? "text-red-500" : "text-neutral-600"
                            }`} >01</span>

                    <div
                        className={`flex items-center justify-center transition-all duration-300 ${active === 1 ? "h-48" : "h-28"
                            }`}
                    >
                        <Image
                            src="https://www.batabd.com/cdn/shop/files/1_8c614ae1-8aaf-4e18-a480-99c44f9807c9.jpg?v=1790868579&width=600"
                            alt="Outdoors"
                            width={320}
                            height={220}
                            className={`object-contain transition-all duration-300 mix-blend-multiply ${active === 1 ? "max-h-88 scale-110" : "max-h-24"
                                }`}
                        />
                    </div>

                    {active === 1 ? (
                        <div className="space-y-2">
                            <h3 className="text-3xl font-bold text-neutral-900">Outdoors</h3>
                            <p className="text-xs text-neutral-600">65 styles</p>
                            <p className="max-w-xs text-xs text-neutral-600">
                                Grip and support for trails, parks and weekend escapes.
                            </p>
                            <button
                                type="button"
                                className="mt-2 flex cursor-pointer items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white transition hover:bg-red-600"
                            >
                                <span>Shop outdoors</span>
                                <span>→</span>
                            </button>
                        </div>
                    ) : (
                        <div className="flex justify-start py-2">
                            <span className="text-2xl font-bold text-neutral-900 [writing-mode:vertical-rl] rotate-180">
                                Outdoors
                            </span>
                        </div>
                    )}
                </div>


                <div
                    onMouseEnter={() => setActive(2)}
                    className={` flex min-h-105 flex-col justify-between overflow-hidden rounded-3xl bg-[#efe9e3] p-6 transition-all duration-300 ${active === 2 ? "col-span-3" : "col-span-1"
                        }`}
                >
                    <span  className={`text-xs font-medium ${active === 2 ? "text-red-500" : "text-neutral-600"
                            }`}>02</span>

                    <div
                        className={`flex items-center justify-center transition-all duration-300 ${active === 2 ? "h-48" : "h-28"
                            }`}
                    >
                        <Image
                            src="https://www.batabd.com/cdn/shop/files/1_4abdba0d-de17-49fb-aa3f-cae7740026cf.jpg?v=1791359102&width=600"
                            alt="Lifestyle"
                            width={320}
                            height={220}
                            className={`object-contain transition-all duration-300 mix-blend-multiply ${active === 2 ? "max-h-88 scale-110" : "max-h-24"
                                }`}
                        />
                    </div>

                    {active === 2 ? (
                        <div className="space-y-2">
                            <h3 className="text-3xl font-bold text-neutral-900">Lifestyle</h3>
                            <p className="text-xs text-neutral-600">116 styles</p>
                            <p className="max-w-xs text-xs text-neutral-600">
                                Easy, cushioned pairs for the daily rounds.
                            </p>
                            <button
                                type="button"
                                className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white transition hover:bg-red-600"
                            >
                                <span>Shop lifestyle</span>
                                <span>→</span>
                            </button>
                        </div>
                    ) : (
                        <div className="flex justify-start py-2">
                            <span className="text-2xl font-bold text-neutral-900 [writing-mode:vertical-rl] rotate-180">
                                Lifestyle
                            </span>
                        </div>
                    )}
                </div>


                <div
                    onMouseEnter={() => setActive(3)}
                    className={` flex min-h-105 flex-col justify-between overflow-hidden rounded-3xl bg-[#e7e9f2] p-6 transition-all duration-300 ${active === 3 ? "col-span-3" : "col-span-1"
                        }`}
                >
                    <span  className={`text-xs font-medium ${active === 3 ? "text-red-500" : "text-neutral-600"
                            }`}>03</span>

                    <div
                        className={`flex items-center justify-center transition-all duration-300 ${active === 3 ? "h-48" : "h-28"
                            }`}
                    >
                        <Image
                            src="https://www.batabd.com/cdn/shop/files/1_4d9f59b8-0bce-4cc2-ad51-53d06ae0e67c.jpg?v=1792911332&width=600"
                            alt="Running"
                            width={320}
                            height={220}
                            className={`object-contain transition-all duration-300 mix-blend-multiply ${active === 3 ? "max-h-88 scale-110" : "max-h-24"
                                }`}
                        />
                    </div>

                    {active === 3 ? (
                        <div className="space-y-2">
                            <h3 className="text-3xl font-bold text-neutral-900">Running</h3>
                            <p className="text-xs text-neutral-600">86 styles</p>
                            <p className="max-w-xs text-xs text-neutral-600">
                                Light, springy and ready for the morning run.
                            </p>
                            <button
                                type="button"
                                className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white transition hover:bg-red-600"
                            >
                                <span>Shop running</span>
                                <span>→</span>
                            </button>
                        </div>
                    ) : (
                        <div className="flex justify-start py-2">
                            <span className="text-2xl font-bold text-neutral-900 [writing-mode:vertical-rl] rotate-180">
                                Running
                            </span>
                        </div>
                    )}
                </div>


                <div
                    onMouseEnter={() => setActive(4)}
                    className={` flex min-h-105 flex-col justify-between overflow-hidden rounded-3xl bg-[#eceaf2] p-6 transition-all duration-300 ${active === 4 ? "col-span-3" : "col-span-1"
                        }`}
                >
                    <span  className={`text-xs font-medium ${active === 4 ? "text-red-500" : "text-neutral-600"
                            }`}>04</span>

                    <div
                        className={`flex items-center justify-center transition-all duration-300 ${active === 4 ? "h-48" : "h-28"
                            }`}
                    >
                        <Image
                            src="https://www.batabd.com/cdn/shop/files/1_e9add067-56c7-48d1-b4dd-322e882cf843.jpg?v=1792317259&width=600"
                            alt="Walking"
                            width={320}
                            height={220}
                            className={`object-contain transition-all duration-300 mix-blend-multiply ${active === 4 ? "max-h-88 scale-110" : "max-h-24"
                                }`}
                        />
                    </div>

                    {active === 4 ? (
                        <div className="space-y-2">
                            <h3 className="text-3xl font-bold text-neutral-900">Walking</h3>
                            <p className="text-xs text-neutral-600">139 styles</p>
                            <p className="max-w-xs text-xs text-neutral-600">
                                Comfort that goes the distance, step after step.
                            </p>
                            <button
                                type="button"
                                className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white transition hover:bg-red-600"
                            >
                                <span>Shop walking</span>
                                <span>→</span>
                            </button>
                        </div>
                    ) : (
                        <div className="flex justify-start py-2">
                            <span className="text-2xl font-bold text-neutral-900 [writing-mode:vertical-rl] rotate-180">
                                Walking
                            </span>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default MadeForMoving;