import React, { useState } from 'react'
import { useAuth } from '../context/authProvider';

const Paginations = ({ totalPosts }) => {
    const { itemsPerPage , setCurrentPage, currentPage } = useAuth();

    const pages = [];

    const totalPages = Math.ceil(totalPosts / itemsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }

    return (
        <div className='w-full text-center mt-5'>
            {
                pages.map((page, index) => <button key={index} onClick={()=>setCurrentPage(page)} className={`px-3 py-1 rounded-md mx-1 border transition-all duration-200
                        ${
                            currentPage === page
                                ? "bg-red-600 text-white border-red-600"
                                : "bg-transparent text-red-600 border-red-600 hover:bg-red-100"
                        }`}>{page}</button>)
            }
        </div>
    )
}

export default Paginations
