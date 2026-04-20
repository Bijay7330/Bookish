import React, { useEffect, useState } from 'react'
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useAuth } from '../context/authProvider';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';
import axios from 'axios';


const Navbar = () => {
    const { authUser, setAuthUser, dark, setDark, handleLogout } = useAuth();
    const navigate = useNavigate();

    const [shadow, setShadow] = useState(false);

    const { cartItems } = useAuth();



    useEffect(() => {

        const handleScroll = () => {
            if (window.scrollY > 0) {
                setShadow(true);
            } else {
                setShadow(false)
            }
        }

        return window.addEventListener('scroll', handleScroll);


    }, [])






    return (
        <>
            <div className='sticky top-0 z-50'>
                <div className={` navbar sticky top-0 dark:bg-slate-800 dark:text-white flex items-center bg-white text-black  px-[30px] lg:px-[40px] ${shadow ? "shadow-xl dark:shadow-white-xl" : " "} `}>
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="shadow-none btn bg-white text-black lg:hidden mr-[10px]">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 s" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex="-1"
                                className="menu menu-sm dropdown-content bg-white text-black rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li><a href='/Home' >Home</a></li>
                                <li><a href='/Course'>Course</a></li>
                                <li><a href='/About'>About</a></li>
                                <li><a href='/Contact'>Contact</a></li>
                            </ul>
                        </div>
                        <a href='/Home' className="bg-white dark:bg-slate-800 dark:text-white text-xl font-bold cursor-pointer text-[25px]">Booki<span className='text-red-500'>sh</span>.</a>
                    </div>

                    <div className="navbar-end space-x-3 items-center">
                        <div className="navbar-center hidden lg:flex">
                            <ul className="menu menu-horizontal">
                                <li>
                                    <NavLink to="/Home" className={({ isActive }) =>
                                        isActive ? "font-[600] border-b-2 border-red-500" : "font-[600]"
                                    }>
                                        Home
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink to="/Course" className={({ isActive }) =>
                                        isActive ? "font-[600] border-b-2 border-red-500" : "font-[600]"
                                    }>
                                        Course
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink to="/About" className={({ isActive }) =>
                                        isActive ? "font-[600] border-b-2 border-red-500" : "font-[600]"
                                    }>
                                        About
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink to="/Contact" className={({ isActive }) =>
                                        isActive ? "font-[600] border-b-2 border-red-500" : "font-[600]"
                                    }>
                                        Contact
                                    </NavLink>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div >
                        <label className="swap swap-rotate mx-2">
                            {/* this hidden checkbox controls the state */}
                            <input type="checkbox" onChange={() => setDark(!dark)} checked={dark} className="theme-controller" value="synthwave" />

                            {/* sun icon */}
                            <svg

                                className="swap-off h-7 w-7 fill-current"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24">
                                <path
                                    d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
                            </svg>

                            {/* moon icon */}
                            <svg

                                className="swap-on h-7 w-7 fill-current"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24">
                                <path
                                    d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
                            </svg>
                        </label>
                    </div>

                    <div>
                        <Link to="/Cart" className="relative inline-block mx-2 items-center mt-1 ">
                            <AiOutlineShoppingCart className='text-black dark:text-white text-[25px] cursor-pointer' />
                            {cartItems.length > 0 && (
                                <span className='absolute -top-2 -right-2 bg-rose-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full'>
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>
                    </div>


                    {authUser ? (
                        <>

                            <button
                                onClick={handleLogout}
                                className="bg-indigo-600 text-white px-3 py-2 rounded text-[14px] "
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/Login">
                                <button className="btn text-white shadow-none bg-red-500 border px-3 hover:bg-red-400 active:bg-red-600">
                                    Login
                                </button>
                            </Link>

                        </>
                    )}


                </div>
            </div>
        </>
    )
}

export default Navbar
