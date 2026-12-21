import Image from 'next/image';
import React from 'react';

const SneakerJournal = () => {
    return (
        <div>
            <section className="w-full bg-white px-6 py-12 md:px-12 lg:px-16">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-8">
                        <p className="text-[10px] font-semibold tracking-[0.18em] text-neutral-500 uppercase">
                            SNEAKER JOURNAL
                        </p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                            Read up before you lace up
                        </h2>
                    </div>


                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

                        
                        <article className="group cursor-pointer">
                            <div className="overflow-hidden rounded-2xl bg-[#ececec]">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/Web_a42eb400-190d-465e-a2fa-486ff2446313.jpg?v=1659940831&width=900"
                                    alt="Ultimate Sneakers Guide: The Right Pair for Any Occasion"
                                    width={720}
                                    height={420}
                                    className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                />
                            </div>

                            <div className="mt-5 space-y-2.5">
                                <p className="text-[10px] font-semibold tracking-[0.16em] text-red-600 uppercase">
                                    GUIDE
                                </p>
                                <h3 className="inline-block border-b-2 border-transparent pb-0.5 text-2xl font-bold leading-snug text-neutral-950 transition-colors duration-300 group-hover:border-black">
                                    Ultimate Sneakers Guide: The Right Pair for Any Occasion
                                </h3>
                                <p className="text-xs leading-relaxed text-neutral-500">
                                    Sneakers started out on the track and now go almost everywhere. Here&apos;s
                                    how to pick the right pair for sport, work and everything in between.
                                </p>
                                <a
                                    href="#"
                                    className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-neutral-900"
                                >
                                    <span>Read the guide</span>
                                    <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </article>


                        <article className="group cursor-pointer">
                            <div className="overflow-hidden rounded-2xl bg-[#ececec]">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/Web_1.jpg?v=1659940815&width=900"
                                    alt="3 Simple Steps for Cleaning Any Type of Leather Shoe"
                                    width={720}
                                    height={420}
                                    className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                />
                            </div>

                            <div className="mt-5 space-y-2.5">
                                <p className="text-[10px] font-semibold tracking-[0.16em] text-red-600 uppercase">
                                    CARE
                                </p>
                                <h3 className="inline-block border-b-2 border-transparent pb-0.5 text-2xl font-bold leading-snug text-neutral-950 transition-colors duration-300 group-hover:border-black">
                                    3 Simple Steps for Cleaning Any Type of Leather Shoe
                                </h3>
                                <p className="text-xs leading-relaxed text-neutral-500">
                                    Bangladesh&apos;s leather is among the finest and most durable around. Three
                                    simple steps keep your pair looking that way.
                                </p>
                                <a
                                    href="#"
                                    className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-neutral-900"
                                >
                                    <span>Read more</span>
                                    <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </article>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SneakerJournal;