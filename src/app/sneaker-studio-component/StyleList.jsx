import React from 'react';
import { GoArrowRight } from 'react-icons/go';
import { LuArrowUpRight } from 'react-icons/lu';

const StyleList = () => {
    return (
        <div>
            <section className="w-full bg-white px-6 py-12 md:px-12 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="flex items-end justify-between border-b border-neutral-200 pb-6">
                        <div>
                            <p className="text-[10px] font-semibold tracking-[0.18em] text-neutral-500 uppercase">
                                WEAR IT YOUR WAY
                            </p>
                            <h2 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                                What&apos;s your style?
                            </h2>
                        </div>

                        <a
                          
                            className="inline-flex items-center gap-1.5 border-b border-neutral-900 pb-0.5 text-xs font-medium text-neutral-900 "
                        >
                            <span>All styles</span>
                            <span><GoArrowRight /></span>
                        </a>
                    </div>


                    <div className="group flex cursor-pointer items-center justify-between border-b border-neutral-200 py-7 transition-colors duration-300 hover:border-black">
                        <div className="flex items-baseline gap-6 sm:gap-10">
                            <span className="text-xs font-medium text-neutral-500 group-hover:text-red-500">01</span>
                            <h3 className="text-4xl font-extrabold tracking-tight text-neutral-950 transition-transform duration-300  group-hover:translate-x-4  sm:text-6xl">
                                Casual
                            </h3>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="hidden text-xs text-neutral-500 sm:inline">
                                <strong className="font-semibold text-neutral-900">159</strong> styles
                            </span>
                            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-black text-neutral-900 transition-all duration-300    group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                                <LuArrowUpRight className="h-5 w-5 transition-transform duration-300    group-hover:rotate-45" />
                            </span>
                        </div>
                    </div>

                    {/* 02 Sporty */}
                    <div className="group flex cursor-pointer items-center justify-between border-b border-neutral-200 py-7 transition-colors duration-300 hover:border-black">
                        <div className="flex items-baseline gap-6 sm:gap-10">
                            <span className="text-xs font-medium text-neutral-500 group-hover:text-red-500">02</span>
                            <h3 className="text-4xl font-extrabold tracking-tight text-neutral-950 transition-transform duration-300  group-hover:translate-x-4  sm:text-6xl">
                                Sporty
                            </h3>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="hidden text-xs text-neutral-500 sm:inline">
                                <strong className="font-semibold text-neutral-900">51</strong> styles
                            </span>
                            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-black text-neutral-900 transition-all duration-300    group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                                <LuArrowUpRight className="h-5 w-5 transition-transform duration-300    group-hover:rotate-45" />
                            </span>
                        </div>
                    </div>

                    {/* 03 Trendy */}
                    <div className="group flex cursor-pointer items-center justify-between border-b border-neutral-200 py-7 transition-colors duration-300 hover:border-black">
                        <div className="flex items-baseline gap-6 sm:gap-10">
                            <span className="text-xs font-medium text-neutral-500 group-hover:text-red-500">03</span>
                            <h3 className="text-4xl font-extrabold tracking-tight text-neutral-950 transition-transform duration-300  group-hover:translate-x-4  sm:text-6xl">
                                Trendy
                            </h3>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="hidden text-xs text-neutral-500 sm:inline">
                                <strong className="font-semibold text-neutral-900">22</strong> styles
                            </span>
                            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-black text-neutral-900 transition-all duration-300    group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                                <LuArrowUpRight className="h-5 w-5 transition-transform duration-300    group-hover:rotate-45" />
                            </span>
                        </div>
                    </div>

                    {/* 04 Classic */}
                    <div className="group flex cursor-pointer items-center justify-between border-b border-neutral-200 py-7 transition-colors duration-300 hover:border-black">
                        <div className="flex items-baseline gap-6 sm:gap-10">
                            <span className="text-xs font-medium text-neutral-500 group-hover:text-red-500">04</span>
                            <h3 className="text-4xl font-extrabold tracking-tight text-neutral-950 transition-transform duration-300    group-hover:translate-x-4 group-active:translate-x-6 sm:text-6xl">
                                Classic
                            </h3>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="hidden text-xs text-neutral-500 sm:inline">
                                <strong className="font-semibold text-neutral-900">26</strong> styles
                            </span>
                            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-black text-neutral-900 transition-all duration-300    group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                                <LuArrowUpRight className="h-5 w-5 transition-transform duration-300    group-hover:rotate-45" />
                            </span>
                        </div>
                    </div>

                    {/* 05 Outdoor inspired */}
                    <div className="group flex cursor-pointer items-center justify-between border-b border-neutral-200 py-7 transition-colors duration-300 hover:border-black">
                        <div className="flex items-baseline gap-6 sm:gap-10">
                            <span className="text-xs font-medium text-neutral-500 group-hover:text-red-500">05</span>
                            <h3 className="text-4xl font-extrabold tracking-tight text-neutral-950 transition-transform duration-300    group-hover:translate-x-4 group-active:translate-x-6 sm:text-6xl">
                                Outdoor inspired
                            </h3>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="hidden text-xs text-neutral-500 sm:inline">
                                <strong className="font-semibold text-neutral-900">69</strong> styles
                            </span>
                            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-black text-neutral-900 transition-all duration-300    group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                                <LuArrowUpRight className="h-5 w-5 transition-transform duration-300    group-hover:rotate-45" />
                            </span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default StyleList;