import React, { useEffect, useState } from 'react'
import Cards from './Cards'
import axios from 'axios';
import { Link } from 'react-router-dom';
import Paginations from './Paginations';
import { useAuth } from '../context/authProvider';

const CourseMain = () => {

    const {firstIndex, lastIndex} = useAuth();

    const [books, setBooks] = useState([]);

    const totalPosts = books.length;

    //search books

    const [search , setSearch] = useState('');
    console.log(search)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get('http://localhost:8005/getBooks');
                const data = res.data.data;
                // console.log(data)
                setBooks(data)
            } catch (error) {
                console.log(error.message)
            }
        };

        fetchData()
    }, [])
    return (
        <>
            <div className='px-[20px] py-[30px] lg:px-[70px] lg:py-[100px] dark:bg-slate-800 dark:text-white'>
                <div className='flex flex-col items-center'>
                    <h1 className='text-center text-[25px] lg:text-[30px] text-black font-bold mb-3 dark:text-white'>We are delighted to have you here :)</h1>
                    <p className='text-center text-[16px] lg:text-[20px] text-black  mb-3 dark:text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores eveniet aperiam eligendi, aspernatur quisquam doloribus facere incidunt labore soluta porro sit necessitatibus nobis. Quod temporibus accusamus at in illum non.</p>
                    <Link to='/'>
                        <button className='bg-red-500 text-white px-5 py-3 rounded cursor-pointer hover:bg-red-400 active:bg-red-600
                     '>Back</button>
                    </Link>
                    <input type="text" placeholder='Search books...' onChange={(e)=>setSearch(e.target.value)} className='mt-5 h-[40px] border border-black/40 bg-white rounded pl-5 w-[80%] focus:outline-none text-black' />
                </div>
                <div className='flex flex-wrap gap-[30px] mt-[50px] justify-center'>
                    {
                        books.filter((item)=>{
                            return search.toLowerCase() === '' ? item : item.name.toLowerCase().includes(search.toLowerCase());
                        }).slice(firstIndex,lastIndex).map((items) => <Cards key={items.id} img={items.image} title={items.name} price={items.price} para={items.title} cata={items.category} item={items} />)
                    }
                </div>
                <Paginations totalPosts={totalPosts} />
            </div>

        </>
    )
}

export default CourseMain
