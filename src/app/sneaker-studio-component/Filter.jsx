import React from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';

const Filter = () => {
    return (
        <div>
            <section className="w-full px-6 py-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-7xl rounded-2xl bg-gradient-to-r from-[#111111] via-[#633838] to-[#221212] px-6 py-8 text-white sm:px-10 sm:py-10">

        <div className="flex flex-col justify-between gap-6 border-b border-neutral-600 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-neutral-400 uppercase">
              SNEAKER FINDER
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Find your pair in three taps.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl font-bold tracking-tight sm:text-5xl">
                396
              </span>
              <span className="text-xs text-neutral-400">
                pairs in the studio
              </span>
            </div>

            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white  px-5 py-2.5 text-xs font-semibold text-neutral-900 transition-colors duration-200 hover:bg-red-500 hover:text-white"
            >
              <span>See them all</span>
              <span ><FaArrowRightLong /></span>
            </button>
          </div>
        </div>


        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">

          <div className="md:col-span-3">
            <p className="mb-3 text-xs font-medium text-neutral-200">
              <span className="mr-1.5 text-red-500">01</span>
              Who are they for?
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-neutral-200 transition-colors duration-200 hover:border-white"
              >
                Men
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-neutral-200 transition-colors duration-200 hover:border-white"
              >
                Women
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-neutral-200 transition-colors duration-200 hover:border-white"
              >
                Kids
              </button>
            </div>
          </div>


          <div className="md:col-span-4">
            <p className="mb-3 text-xs font-medium text-neutral-200">
              <span className="mr-1.5 text-red-500">02</span>
              Where are they going?
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-neutral-200 transition-colors duration-200 hover:border-white"
              >
                Running
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-neutral-200 transition-colors duration-200 hover:border-white"
              >
                Walking
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-neutral-200 transition-colors duration-200 hover:border-white"
              >
                Everyday
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-neutral-200 transition-colors duration-200 hover:border-white"
              >
                Outdoors
              </button>
            </div>
          </div>


          <div className="md:col-span-5">
            <p className="mb-3 text-xs font-medium text-neutral-200">
              <span className="mr-1.5 text-red-500">03</span>
              What&apos;s the budget?
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-neutral-200 transition-colors duration-200 hover:border-white"
              >
                Under Tk 2,000
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-neutral-200 transition-colors duration-200 hover:border-white"
              >
                Tk 2,000-4,000
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-neutral-200 transition-colors duration-200 hover:border-white"
              >
                Tk 4,000-6,000
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-neutral-200 transition-colors duration-200 hover:border-white"
              >
                Tk 6,000+
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
        </div>
    );
};

export default Filter;