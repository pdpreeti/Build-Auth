import React from 'react'
import {
    FaFacebookF,
    FaInstagram,
    FaXTwitter,
    FaLinkedinIn,
    FaYoutube,
} from "react-icons/fa6";


const Footer = () => {
    return (
        <footer className="bg-white text-black">
            <div className="mx-auto w-full max-w-screen-xl">
                <div className="grid grid-cols-2 gap-8 px-4 py-6 lg:py-8 md:grid-cols-4">
                    <div>
                        <h2 className="mb-6 text-sm font-semibold text-heading uppercase">
                            Company
                        </h2>

                        <ul className="text-body font-medium">
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    About Us
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Our Stores
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Delivery Partners
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    QuickCart Blog
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="mb-6 text-sm font-semibold text-heading uppercase">
                            Help Center
                        </h2>

                        <ul className="text-body font-medium">
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Track Order
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Shipping Information
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Return Policy
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Contact Support
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="mb-6 text-sm font-semibold text-heading uppercase">
                            Legal
                        </h2>

                        <ul className="text-body font-medium">
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Privacy Policy
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Terms & Conditions
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Refund Policy
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Cookie Policy
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="mb-6 text-sm font-semibold text-heading uppercase">
                            Download
                        </h2>

                        <ul className="text-body font-medium">
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Android App
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    iOS App
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Partner App
                                </a>
                            </li>
                            <li className="mb-4">
                                <a href="#" className="hover:underline">
                                    Seller App
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>
                <div className="px-4 py-6 bg-neutral-secondary-soft md:flex md:items-center md:justify-between">
                    <span className="text-sm text-body sm:text-center">
                        © 2026 <a href="#">QuickCart</a>. All Rights Reserved.
                    </span>
                    <div className="flex mt-4 sm:justify-center md:mt-0 space-x-2 rtl:space-x-reverse">
                        <a href="#" className="text-body hover:text-heading">
                            <FaFacebookF className="w-5 h-5" />
                            <span className="sr-only">Facebook</span>
                        </a>
                        <a href="#" className="text-body hover:text-heading ms-5">
                            <FaInstagram className="w-5 h-5" />
                            <span className="sr-only">Instagram</span>
                        </a>
                        <a href="#" className="text-body hover:text-heading ms-5">
                            <FaXTwitter className="w-5 h-5" />
                            <span className="sr-only"> X (Twitter)</span>
                        </a>
                        <a href="#" className="text-body hover:text-heading ms-5">
                            <FaLinkedinIn className="w-5 h-5" />
                            <span className="sr-only">LinkedIn</span>
                        </a>
                        <a href="#" className="text-body hover:text-heading ms-5">
                            <FaYoutube className="w-5 h-5" />
                            <span className="sr-only">YouTube</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>

    )
}


export default Footer
