import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { RxCross2 } from "react-icons/rx";
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast'
import axios from 'axios'
import { useAuth } from '../context/authProvider';

const Login = () => {
    const {onSubmit , handleChange} = useAuth();

    

  

    return (
        <div className='h-screen dark:bg-slate-800 flex flex-col'>
            <Navbar />
            <div className='flex-grow flex justify-center items-center py-[30px]  '>


                <div className='border dark:border-white w-[80%] lg:w-[30%] px-3 rounded py-5 border-black'>
                    <Link to='/' className='flex justify-end'>
                        <RxCross2 className='text-black text-[20px] dark:text-white' />
                    </Link>

                    <h1 className='text-black font-bold text-[30px] text-center mb-5 dark:text-white '>Log In</h1>

                    <form  className='flex flex-col gap-3'>

                        <input onChange={handleChange} type="email" name='email' placeholder='Enter your email' className='text-black pl-2 border-black h-[35px] bg-white border rounded focus:outline-none dark:bg-slate-500 dark:border-white  dark:placeholder:text-white' />
                        <input onChange={handleChange} type="password" name='password' placeholder="Password" className='text-black pl-2 border-black h-[35px] bg-white border rounded focus:outline-none dark:bg-slate-500 dark:border-white dark:placeholder:text-white ' />
                        <button onClick={onSubmit} type='button' className='bg-red-500 text-white rounded py-2 hover:bg-red-400 active:bg-red-600'>Submit</button>
                    </form>
                    <p className='text-black text-center mt-3 dark:text-white' >New user? <a href="/SignUp" className='text-red-500'>Sign In</a></p>
                </div>
            </div>
        </div>
    )
}

export default Login
