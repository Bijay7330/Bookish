import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { RxCross2 } from "react-icons/rx";
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast'
import axios from 'axios'


const SignUp = () => {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: ""
    })

    const navigate = useNavigate()

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log(form);
            const res = await axios.post('http://localhost:8005/user/SignIn', form);
            console.log(res.data);
            toast.success("Registered Successfully!");
            setForm({ username: "", email: "", password: "" });

            navigate('/Login')
        } catch (error) {
            console.log(error.message);
            toast.error("Something went wrong!");
        }
    }



    return (
        <div className='h-screen dark:bg-slate-800 flex flex-col'>
            <Navbar />
            <div className='flex-grow flex justify-center items-center py-[30px]  '>

                <div className='border w-[80%] lg:w-[30%] px-3 rounded py-5 border-black dark:border-white'>
                    <Link to='/' className='flex justify-end'>
                        <RxCross2 className='text-black text-[20px] dark:text-white' />
                    </Link>
                    <h1 className='text-black font-bold text-[30px] text-center mb-5 dark:text-white'>Sign Up</h1>

                    <form className='flex flex-col gap-3'>
                        <input type="text" value={form.username} onChange={handleChange} name='username' placeholder='Enter your name' className='text-black pl-2 border-black h-[35px] bg-white border rounded focus:outline-none dark:bg-slate-500 dark:text-white dark:border-white  dark:placeholder:text-white' />
                        <input type="email" value={form.email} onChange={handleChange} name="email" placeholder='Enter your email' className='text-black pl-2 border-black h-[35px] bg-white border rounded focus:outline-none  dark:bg-slate-500 dark:text-white dark:border-white  dark:placeholder:text-white' />
                        <input type="password" value={form.password} onChange={handleChange} name='password' placeholder="Password" className='text-black pl-2 border-black h-[35px] bg-white border rounded focus:outline-none dark:bg-slate-500 dark:text-white dark:border-white  dark:placeholder:text-white' />
                        <button type='button' onClick={handleSubmit} className='bg-red-500 text-white rounded py-2 hover:bg-red-400 active:bg-red-600'>Submit</button>
                    </form>
                    <p className='text-black text-center mt-3 dark:text-white' >Already have an account ? <a className='text-red-500' href="/Login">Log in</a></p>
                </div>
            </div>
        </div>
    )
}

export default SignUp
