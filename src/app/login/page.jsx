'use client'
import React from 'react';

import { useState } from "react";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";

const Login = () => {

    const [show, setShow] = useState(false);
    return (

        <div>
            <div className='my-10'>
                <div className="mx-auto w-full max-w-6xl bg-white px-4 py-10 md:px-8">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">


                        <div className='lg:border-r lg:border-neutral-500 lg:pr-3'>
                            <h2 className="text-lg font-semibold tracking-wide text-neutral-900 uppercase">
                                SIGN IN TO YOUR ACCOUNT
                            </h2>

                            <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-neutral-500">
                                <p className="font-medium text-neutral-600">Welcome back!</p>
                                <p>
                                    If you already have a BataClub membership, simply sign in and get
                                    free access to all the amazing offers awaiting for you. <br />                               
                                    Get your hands on exclusive BataClub discounts, cashback offers,
                                    vouchers and preferential prices. <br />                       
                                    If you already registered at store, Kindly create an account at
                                    website first.
                                </p>
                            </div>

                            <form className="mt-6 space-y-5">
                                <div>
                                    <label
                                        htmlFor="emailOrMobile"
                                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                                    >
                                        E-mail/Mobile No<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        id="emailOrMobile"
                                        type="text"
                                        className="w-full rounded border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-700"
                                    />
                                </div>

                                <div>
                                    <label
                                        
                                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                                    >
                                        Password<span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative flex items-center">
                                        <input
                                            id="password"
                                            type={show? "text" : "password"}
                                            className="w-full rounded border border-neutral-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-700"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShow(!show)}
                                            className="absolute right-3 text-neutral-500 "
                                        >
                                            {show ? (
                                                <FiEyeOff/>
                                            ) : (
                                                <FiEye/>
                                            )}
                                        </button>
                                    </div>
                                    <p className="mt-2 text-[11px] leading-relaxed text-neutral-400">
                                        Mobile number should be entered without zero or country code. Ex.
                                        Enter &apos;12345678&apos; and not &apos;012345678&apos;
                                    </p>
                                </div>

                                <div>
                                    <Link
                                        href=""
                                        className="text-xs font-medium text-neutral-700 underline underline-offset-4 transition-colors hover:text-red-600"
                                    >
                                        Forgot Password?
                                    </Link>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full  bg-[#e02424] py-3 text-xs font-semibold tracking-wider text-white cursor-pointer "
                                >
                                    LOG IN
                                </button>
                            </form>
                        </div>


                        <div>
                            <h2 className="text-lg font-semibold tracking-wide text-neutral-900 uppercase">
                                DON'T HAVE A BATA ACCOUNT?
                            </h2>

                            <p className="mt-4 text-xs leading-relaxed text-neutral-500">
                                Create an account and Register yourself as BATA Club member! Bata
                                club members can enjoy exclusive benefits.
                            </p>

                            <ul className="mt-5 space-y-2.5 text-xs text-neutral-600">
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="mt-0.5 shrink-0 text-[11px] text-red-500" />
                                    <span>Receive 50 points on free signup</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="mt-0.5 shrink-0 text-[11px] text-red-500" />
                                    <span>Get upto 100 bonus points for profile update</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="mt-0.5 shrink-0 text-[11px] text-red-500" />
                                    <span>Birthday Treat</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="mt-0.5 shrink-0 text-[11px] text-red-500" />
                                    <span>Earn 1 Point with every BDT 100 purchase</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <FaCheck className="mt-0.5 shrink-0 text-[11px] text-red-500" />
                                    <span>
                                        Bonus points after every even number purchase worth BDT 100+
                                    </span>
                                </li>
                            </ul>

                            <div className="mt-5">
                                <Link
                                    href=""
                                    className="text-xs font-semibold tracking-wide text-neutral-800  underline underline-offset-4 "
                                >
                                    FIND OUT MORE
                                </Link>
                            </div>

                            <div className="mt-7">
                                <Link
                                    href="../register"
                                    className="block w-full  bg-[#e02424] py-3 text-center text-xs font-semibold text-white"
                                >
                                    CREATE A BATA ACCOUNT
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



        </div>
    );
};

export default Login;