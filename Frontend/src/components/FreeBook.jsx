import React, { useEffect, useState } from 'react'
import Cards from './Cards'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import _Slider from "react-slick";
import axios from 'axios';
const Slider = _Slider.default || _Slider;



const FreeBook = () => {
    const [free, setFree] = useState([]);

    useEffect(() => {
        const getFree = async () => {
            try {
                const res = await axios.get('http://localhost:8005/getBooks');
                const data = res.data.data;
                const filter = data.filter((items) => items.category === "Free");
                setFree(filter)
            } catch (error) {
                console.log(error.message)
            }
        }
        getFree();
    }, [])

    console.log(free);
    

    var settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        initialSlide: 0,
        centerMode: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };






    return (
        <>
            <div className='w-full bg-white px-[20px] py-[30px]  md:p-[50px] lg:p-[70px] dark:bg-slate-800'>
                <div>
                    <h1 className='text-black font-bold text-[32px] mb-4 dark:text-white'>Free offered <span className='text-red-500'>Books</span></h1>
                    <p className='text-black mb-4  dark:text-white'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quo laborum doloremque pariatur blanditiis voluptatum modi asperiores reiciendis ab eius odio quidem, quis voluptatem a voluptate quam nulla molestias nihil similique.</p>
                </div>
                <div div className="bg-white static ">
                    <div className="slider-container dark:bg-slate-800">
                        <Slider {...settings}>
                            {
                                free.map((items) =>
                                    <Cards img={items.image} title={items.name} cata={items.category} para={items.title} price={items.price} />
                                )
                            }
                        </Slider>
                    </div>
                </div>
            </div>
        </>
    )
}

export default FreeBook
