"use client";

import { useState } from "react";
import Link from "next/link";
import { FiEye, FiEyeOff } from "react-icons/fi";
import React from 'react';


const Register = () => {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div>
            <div className='mt-10'>

                <div className="mx-auto w-full max-w-2xl bg-white px-4 py-12 md:px-8">

                    <div className="text-center">
                        <h1 className="text-2xl font-medium tracking-wide text-neutral-900 uppercase md:text-3xl">
                            REGISTRATION
                        </h1>
                        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-neutral-700 italic">
                            Do you like Bata? You will love Bata Club! Register now! Only for
                            members, there are discount coupons, exclusive previews and many other
                            advantages.
                        </p>
                        <p className="mt-5 text-xs text-neutral-600">
                             Required fields
                        </p>
                    </div>

                    
                    <form className="mt-10 space-y-5">
                       
                    
                        <div>
                            <label
                               
                                className="mb-1.5 block text-xs font-semibold text-neutral-800"
                            >
                                E-mail 
                            </label>
                            <input
                                id="email"
                                type="email"
                                className="w-full rounded-xs border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-700"
                            />
                        </div>

                        <div>
                            <label
                                className="mb-1.5 block text-xs font-semibold text-neutral-800"
                            >
                                Mobile No. 
                            </label>
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <input
                                    id="mobile"
                                    type="tel"
                                    defaultValue="+880"
                                    className="w-full rounded-xs border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-700 sm:w-1/2"
                                />
                                <button
                                    type="button"
                                    className="w-full rounded-xs bg-neutral-200 px-6 py-2.5 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-300 sm:w-1/2"
                                >
                                    Send OTP
                                </button>
                            </div>
                        </div>


                        <div>
                            <label
                                className="mb-1.5 block text-xs font-semibold text-neutral-800"
                            >
                                OTP 
                            </label>
                            <input
                                id="otp"
                                type="text"
                                className="w-full rounded-xs border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-700 focus:bg-white"
                            />
                        </div>


                        <div>
                            <label
                                className="mb-1.5 block text-xs font-semibold text-neutral-800"
                            >
                                Password 
                            </label>
                            <div className="relative flex items-center">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    className="w-full rounded-xs border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 pr-10 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-700 focus:bg-white"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 text-neutral-500 transition-colors hover:text-neutral-800"
                                >
                                    {showPassword ? (
                                        <FiEyeOff className="text-base" />
                                    ) : (
                                        <FiEye className="text-base" />
                                    )}
                                </button>
                            </div>
                            <p className="mt-2 text-[11px] leading-relaxed text-neutral-500">
                                The password should be at least 9 characters long and must contain
                                at least one upper case letter, one lower case letter, a number and
                                a special character(!, @, #, $, %, &amp;, *)
                            </p>
                        </div>


                        <div>
                            <label
                                className="mb-1.5 block text-xs font-semibold text-neutral-800"
                            >
                                Confirm Password 
                            </label>
                            <div className="relative flex items-center">
                                <input
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    className="w-full rounded-xs border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 pr-10 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-700 focus:bg-white"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 text-neutral-500 transition-colors hover:text-neutral-800"
                                >
                                    {showConfirmPassword ? (
                                        <FiEyeOff className="text-base" />
                                    ) : (
                                        <FiEye className="text-base" />
                                    )}
                                </button>
                            </div>
                        </div>


                        <div>
                            <span className="mb-2 block text-xs font-semibold text-neutral-800">
                                Title 
                            </span>
                            <div className="flex items-center gap-6 text-xs text-neutral-800">
                                <label className="flex cursor-pointer items-center gap-2">
                                    <input
                                        type="radio"
                                        name="title"
                                        value="Mr"
                                        className="h-4 w-4 accent-neutral-800"
                                    />
                                    <span>Mr</span>
                                </label>
                                <label className="flex cursor-pointer items-center gap-2">
                                    <input
                                        type="radio"
                                        name="title"
                                        value="Ms"
                                        className="h-4 w-4 accent-neutral-800"
                                    />
                                    <span>Ms</span>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label
                                className="mb-1.5 block text-xs font-semibold text-neutral-800"
                            >
                                First Name 
                            </label>
                            <input
                                id="firstName"
                                type="text"
                                className="w-full rounded-xs border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-700 focus:bg-white"
                            />
                        </div>

                        <div>
                            <label
                                className="mb-1.5 block text-xs font-semibold text-neutral-800"
                            >
                                Last Name 
                            </label>
                            <input
                                id="lastName"
                                type="text"
                                className="w-full rounded-xs border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-700 focus:bg-white"
                            />
                        </div>

                        <div>
                            <label
                                className="mb-1.5 block text-xs font-semibold text-neutral-800"
                            >
                                Referral Code
                            </label>
                            <input
                                id="referralCode"
                                type="text"
                                className="w-full rounded-xs border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-700 focus:bg-white"
                            />
                        </div>

                        <div className="pt-2">
                            <p className="text-[11px] font-semibold tracking-wide text-neutral-800 uppercase">
                                BATA CLUB TERMS AND CONDITIONS{" "}
                               
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-neutral-700">
                                Read the{" "}
                                <Link
                                    href=""
                                    className="underline underline-offset-3 text-[13px] text-black font-semibold"
                                >
                                    Privacy Policy
                                </Link>{" "}
                                &{" "}
                                <Link
                                    href=""
                                    className="underline underline-offset-3  text-[13px] text-black font-semibold"
                                >
                                    Terms and Conditions
                                </Link>{" "}
                                here before proceeding with registration. By continuing you consent
                                the processing of your personal data only for purposes related to
                                the membership of the Bata Club and Brand communication.
                            </p>

                            <div className="mt-3 flex items-center gap-6 text-xs text-neutral-800">
                                <label className="flex cursor-pointer items-center gap-2">
                                    <input
                                        type="radio"
                                        name="terms"
                                        value="accept"
                                        className="h-4 w-4 accent-neutral-800"
                                    />
                                    <span>I accept</span>
                                </label>
                                <label className="flex cursor-pointer items-center gap-2">
                                    <input
                                        type="radio"
                                        name="terms"
                                        value="decline"
                                        className="h-4 w-4 accent-neutral-800"
                                    />
                                    <span>I do not accept</span>
                                </label>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-3">
                            <button
                                type="submit"
                                className="w-full rounded-xs bg-neutral-500 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-neutral-600"
                            >
                                CREATE AN ACCOUNT
                            </button>
                        </div>
                    </form>
                </div>


            </div>
        </div>
    );
};

export default Register;