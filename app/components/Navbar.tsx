"use client";
import Link from 'next/link';
import React, { useState } from 'react';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import Container from '../utils/Container';
import { RxCross2, RxHamburgerMenu } from 'react-icons/rx';
import { PRIMARY_COLOR } from '../utils/constants';

import { usePathname } from 'next/navigation';

const navData = {
    brand: "Buildresume",

    menu: [
        { lable: " Home", href: "/" },
        { lable: " Templates", href: "/templates" },
        { lable: "Blog", href: "" },
        { lable: "Contact", href: "" },
        { lable: "About", href: "" },
    ],
    social: [
        { icon: FaFacebookF, href: "https://facebook.com" },
        { icon: FaTwitter, href: "https://twitter.com" },
        { icon: FaInstagram, href: "https://instagram.com" },
    ]
};

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    console.log(open);
    return (
        <nav className="fixed top-0 w-full border-b border-gray-200 bg-gray-500/10 backdrop-blur-md inter rounded-b-3xl">
            <Container>
                <button className='pt-2 cursor-pointer md:hidden  text-black   font-bold text-3xl  ' onClick={() => setOpen(true)}>

                    <RxHamburgerMenu />
                </button>

                {/* For the desktop */}

                <div className='flex justify-between h-10 items-center w-full  hidden md:flex '>

                    {/* Brand */}
                    <div className={`  text-2xl font-medium lobster sm:flex `} style={{ color: PRIMARY_COLOR }} >
                        <Link href="/">{navData.brand}</Link>
                    </div>

                    {/* Menu Links */}
                    <ul className="flex space-x-10 font-medium inter ">
                        {navData.menu.map((item, index) => {
                            const active = pathname == item.href;

                            return (


                                <li className={`transition-transform duration-300 transform  ${active ? "text-blue-600  scale-105 "
                                    : "text-gray-black hover:text-blue-600 hover:scale-105"
                                    }`} key={index}><Link href={item.href}>{item.lable}</Link></li>
                            )
                        })}
                    </ul>

                    {/* Social Icons */}
                    <div className="flex space-x-4 text-black">



                        {navData.social.map((item, index) => {

                            const Icon = item.icon;

                            return (
                                <a key={index} href={item.href} target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 transform hover:scale-125" rel="noopener noreferrer" >
                                    <Icon size={20} />
                                </a>
                            );
                        })}


                    </div>
                </div>



                {/* mobile device  */}
                <div className={`  px-4 md:hidden fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 transition-transform duration-300
                ${open ? "translate-x-0" : "-translate-x-full"}`}
                >
                    <div className='flex justify-between  items-center border-b border-gray-200 h-20 '>
                        <div className="  text-2xl font-medium lobster sm:flex">
                            <Link href="/home">{navData.brand}</Link>
                        </div>



                        <button className={` cursor-pointer text-3xl justify-end flex translate-transform duration-300 hover:rotate-90 `} onClick={() => setOpen(false)}> <RxCross2 /></button>
                    </div>
                    <div>
                        <ul className="flex flex-col mt-8 space-y-6 font-medium inter w-full  ">
                            {navData.menu.map((item, index) => {

                                const active = pathname === item.href;
                                return (

                                    <li onClick={() => setOpen(false)} key={index}>
                                        <Link
                                            href={item.href}
                                            className={`      block px-6 py-3 rounded-lg      transition-all duration-300 ease-in-out      ${active ? "text-red-600  scale-105 "
                                                : "text-gray-600 hover:text-red-600 hover:scale-105"
                                                }
    `}
                                        >
                                            {item.lable}
                                        </Link>
                                    </li>);
                            })}

                        </ul>
                    </div>



                </div>




            </Container>
            {
                open && (
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden"
                        onClick={() => setOpen(false)}
                        aria-hidden
                    />
                )
            }

        </nav >
    );
};

export default Navbar;
