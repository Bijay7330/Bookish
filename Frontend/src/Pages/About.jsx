import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Book from '../../public/Books.png'

const About = () => {
    return (
        <>
            <div className='min-h-screen dark:bg-slate-800 dark:text-white bg-white text-black'>
                <Navbar />
                <div className='max-h-screen p-[30px] lg:p-[60px] flex flex-col lg:flex-row  gap-3 w-full'>
                    <div className='h-[100%] w-full lg:w-[50%]'>
                        <h1 className='text-[20px] md:text-[30px] text-black font-bold  mb-3 dark:text-white'>
                            About<span className='text-red-500'>US!!!</span>
                        </h1>
                        <p className='text-black text-[14px] md:text-[16px] dark:text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate temporibus molestias, quas deleniti earum quis vitae obcaecati doloribus nobis alias facilis quisquam, numquam aperiam. Officia earum eaque ab itaque nostrum! Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quaerat, voluptatem autem deleniti, suscipit nulla, natus at sunt facere voluptates eos quia molestias? Modi fugiat doloremque, quod nulla illo ad a.</p>
                    </div>
                    <div className='h-[100%] w-full lg:w-[50%]' >
                      <img src={Book} alt="" className='w-full h-full'/>
                    </div>
                </div>
                <div className='fixed bottom-0 left-0 right-0'>
                   <Footer id='footer'/>  
                </div>
                
            </div>
        </>
    )
}

export default About
