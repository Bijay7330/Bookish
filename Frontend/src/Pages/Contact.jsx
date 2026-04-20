import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import axios from 'axios'
import toast from 'react-hot-toast'

const Contact = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        number: "",
        message: ""
    })

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.number || !form.message) {
            toast.error('Fill the contact form first');
            return;
        }
        try {
            const res = await axios.post('http://localhost:8005/send/contact', form)
            console.log(res);
            toast.success('Contact send successfully');
            setForm({
                name: "",
                email: "",
                number: "",
                message: ""
            })
        } catch (error) {
            console.log(error.message);
            toast.error(error.message);
        }
    }

    return (
        <>
            <div className='h-[100vh]'>
                <Navbar />
                <div className='h-[70vh] flex justify-center items-center py-[30px] dark:bg-slate-800 dark:text-white bg-white text-black   '>
                    <div className='border w-[70%] lg:w-[30%] px-3 rounded py-5 border-black dark:border-white dark:bg-slate-800 dark:text-white  '>
                        <h1 className='text-black font-bold text-[30px] text-center mb-5 dark:text-white'>Contact Us</h1>

                        <form className='flex flex-col gap-3 ' onSubmit={handleSubmit}>
                            <input type="text" name="name" value={form.name} placeholder='Enter your name' onChange={handleChange} className='text-black border-black pl-2 h-[35px] bg-white border rounded focus:outline-none dark:bg-slate-500 dark:text-white dark:border-white  dark:placeholder:text-white' />
                            <input type="email" name="email" value={form.email} placeholder='example@domain.com' onChange={handleChange} className='text-black pl-2 border-black h-[35px] bg-white border rounded focus:outline-none  dark:bg-slate-500 dark:border-white dark:text-white  dark:placeholder:text-white' />
                            <input type="text" name="number" value={form.number} placeholder='Enter your mobile no' onChange={handleChange} className='text-black pl-2 h-[35px] bg-white border-black border rounded focus:outline-none dark:border-white  dark:bg-slate-500 dark:text-white  dark:placeholder:text-white' />
                            <textarea name="message" value={form.message} onChange={handleChange} className='text-black pl-2 h-[100px] bg-white border rounded focus:outline-none border-black  dark:bg-slate-500 dark:text-white dark:border-white  dark:placeholder:text-white' />
                            <button onClick={handleSubmit} className='bg-red-500 text-white rounded py-2 hover:bg-red-400 active:bg-red-600'>Submit</button>
                        </form>
                    </div>
                </div>
                <div>
                    <Footer id='footer' />
                </div>

            </div>

        </>
    )
}

export default Contact
