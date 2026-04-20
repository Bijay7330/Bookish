import React from 'react'
import Books from '../../public/Books.png'

const Banner = () => {
    return (
        <>
            <div className='px-[20px] py-[30px]  md:p-[50px] lg:p-[70px] dark:bg-slate-800 dark:text-white bg-white text-black'>
                <div className='flex flex-col lg:flex-row gap-3 '>
                    <div id="left" className='w-full order-2 lg:order-1 lg:w-[50%]'>
                        <h1 className='text-[30px] text-black font-bold leading-[1.3] dark:text-white mb-5'>
                            Hello,Welcome here to learn something <span className='text-red-500'>new everyday!!!</span>
                        </h1>

                        <div className='text-black dark:text-white text-[18px] mb-5 '>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti impedit magni fugiat, quae ipsam dolores unde? Distinctio earum quod assumenda dicta atque pariatur obcaecati autem minus consectetur enim, nobis modi?
                        </div>
                        <div>
                            <label className="input validator w-full  bg-white text-black border outline-none">
                                <svg className="h-[1em] opacity-50 bg-white text-black" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                    <g
                                        strokeLinejoin="round"
                                        strokeLinecap="round"
                                        strokeWidth="2.5"
                                        fill="none"
                                        stroke="currentColor"
                                    >
                                        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                    </g>
                                </svg>
                                <input type="email" placeholder="mail@site.com" className='bg-white text-black' required />
                            </label>
                            <div className="validator-hint hidden">Enter valid email address</div>
                        </div>
                        <div>
                            <button className='bg-red-500 text-white py-3 px-5 rounded mt-5 hover:bg-red-400  active:bg-red-600'>Seconday</button>
                        </div>
                    </div>
                    <div id="right" className='w-full lg:w-[50%] order-1 lg:order-2'>
                        <img className='w-full' src={Books} alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Banner
