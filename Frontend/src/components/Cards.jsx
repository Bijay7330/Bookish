import React from 'react'
import { useAuth } from '../context/authProvider'

const Cards = ({img , title , cata, price , para , item}) => {
     
    const {addToCart} = useAuth();

    return (
        <>
            <div>
                <div className="static card bg-base-100 w-30  lg:w-70 shadow-sm mx-2 md:mx-auto bg-white border text-black ">
                    <figure>
                        <img 
                            className='w-[250px]'
                            src={img}
                            alt="Shoes" />
                    </figure>
                    <div className="card-body border ">
                        <h2 className="card-title">
                            {title}
                            <div className="badge badge-secondary">{cata}</div>
                        </h2>
                        <p>{para}</p>
                        <div className="card-actions flex justify-between">
                            <div className="badge badge-outline border cursor-pointer">${price}</div>
                            <div onClick={()=>addToCart(item)} className="badge badge-outline border cursor-pointer px-3 bg-red-500 text-white" >Buy now</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Cards
