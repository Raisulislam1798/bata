import React from 'react';
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
    return (
        <div className="relative w-full bg-black mt-4  px-6 py-16 text-white md:px-16">
            <div className="mx-auto max-w-7xl">

                <div className="flex flex-col justify-between gap-8 border-b border-neutral-800 pb-14 md:flex-row md:items-center">
                    <div className="max-w-xl space-y-3">
                        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-widest text-red-500 uppercase">
                            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                            <span>BATA CLUB</span>
                        </div>
                        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                            Join the club. Earn on every step.
                        </h2>
                        <p className="text-sm leading-relaxed text-neutral-400">
                            Collect points every time you shop and be the first to hear about
                            new arrivals and member offers.
                        </p>
                    </div>

                    <div className="flex flex-col items-start gap-2.5 md:items-end">
                        <Link
                            href=""
                            className="rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-colors duration-300 hover:bg-red-600 hover:text-white"
                        >
                            Join for free →
                        </Link>
                        <p className="text-xs text-neutral-400">
                            Already a member?{" "}
                            <Link
                                href=""
                                className="text-white underline underline-offset-4 transition-colors duration-300 hover:text-red-500 hover:decoration-red-500"
                            >
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>




                <div className="grid  gap-10 border-b border-neutral-800 py-14 grid-cols-2 lg:grid-cols-5">


                    <div>
                        <h3 className="mb-5 text-[11px] font-semibold tracking-widest text-neutral-500 uppercase">
                            ABOUT
                        </h3>
                        <ul className="space-y-3 text-xs text-neutral-300">
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Careers
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Awards & Recognition
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Investors
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Bata Franchise
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Share Department
                                </Link>
                            </li>
                        </ul>
                    </div>

                   
                   
                    <div>
                        <h3 className="mb-5 text-[11px] font-semibold tracking-widest text-neutral-500 uppercase">
                            INFORMATION
                        </h3>
                        <ul className="space-y-3 text-xs text-neutral-300">
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    TERMS & CONDITIONS
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Payment Options
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    EMI Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Franchise Programme
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Coverage areas
                                </Link>
                            </li>
                        </ul>
                    </div>

               
               
                    <div>
                        <h3 className="mb-5 text-[11px] font-semibold tracking-widest text-neutral-500 uppercase">
                            POPULAR BRANDS
                        </h3>
                        <ul className="space-y-3 text-xs text-neutral-300">
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Bata
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Hush Puppies
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Power
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Comfit
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Weinbrenner
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    North Star
                                </Link>
                            </li>
                        </ul>
                    </div>

                  
                  
                    <div>
                        <h3 className="mb-5 text-[11px] font-semibold tracking-widest text-neutral-500 uppercase">
                            CUSTOMER SERVICE
                        </h3>
                        <ul className="space-y-3 text-xs text-neutral-300">
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    FAQs
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    MyBata
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Bata Stores
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    All About Feet
                                </Link>
                            </li>
                            <li>
                                <Link href="" className="underline-offset-4 hover:underline">
                                    Contact Info
                                </Link>
                            </li>
                        </ul>
                    </div>

                   
                   
                    <div>
                        <h3 className="mb-5 text-[11px] font-semibold tracking-widest text-neutral-500 uppercase">
                            INFO
                        </h3>
                        <div className="space-y-4 text-xs leading-relaxed text-neutral-400">
                            <p>
                                Bata Shoe Company Bangladesh Ltd.
                                <br />
                                Tongi Gazipur, Bangladesh.
                            </p>
                            <p>
                                Call us at: 09666200300 (9am-9pm)
                                <br />
                                Email:{" "}
                                <Link
                                    href="/"
                                    className="text-white underline-offset-4 hover:underline"
                                >
                                    bd.customercare@bata.com
                                </Link>
                            </p>

                            <div className="flex items-center gap-2.5 pt-2">
                                <Link
                                    href="/"
                                    aria-label="Facebook"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-neutral-300 transition-all duration-300 hover:scale-110 hover:border-red-600 hover:bg-red-600 hover:text-white"
                                >
                                    <FaFacebookF className="text-xs" />
                                </Link>
                                <Link
                                    href="/"
                                    aria-label="Instagram"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-neutral-300 transition-all duration-300 hover:scale-110 hover:border-red-600 hover:bg-red-600 hover:text-white"
                                >
                                    <FaInstagram className="text-xs" />
                                </Link>
                                <Link
                                    href="/"
                                    aria-label="YouTube"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-neutral-300 transition-all duration-300 hover:scale-110 hover:border-red-600 hover:bg-red-600 hover:text-white"
                                >
                                    <FaYoutube className="text-xs" />
                                </Link>
                                <Link
                                    href="/"
                                    aria-label="X"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-neutral-300 transition-all duration-300 hover:scale-110 hover:border-red-600 hover:bg-red-600 hover:text-white"
                                >
                                    <FaXTwitter className="text-xs" />
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>



                <div className="flex flex-col items-start justify-between gap-4 pt-8 sm:flex-row sm:items-center">
                    <p className="text-[11px] text-neutral-500">
                        © 2026 Bata Shoe Company Bangladesh Ltd. Tongi, Postal code - 1710,
                        Gazipur, Bangladesh
                    </p>

                    <div className="flex items-center gap-2 pr-12">
                        <Image
                            src="https://img.icons8.com/color/1200/visa.jpg"
                            alt="Visa"
                            width={44}
                            height={28}
                            className="h-6 w-auto rounded-xs object-contain"
                        />
                        <Image
                            src="https://images.icon-icons.com/1186/PNG/512/1490135018-mastercard_82253.png"
                            alt="Mastercard"
                            width={44}
                            height={28}
                            className="h-6 w-auto rounded-xs object-contain"
                        />
                        <Image
                            src="https://e7.pngegg.com/pngimages/388/653/png-clipart-american-express-logo-brand-android-application-package-application-software-american-express-blue-angle.png"
                            alt="American Express"
                            width={44}
                            height={28}
                            className="h-6 w-auto rounded-xs object-contain"
                        />
                    </div>
                </div>
            </div>

           
        </div>
    );
};

export default Footer;