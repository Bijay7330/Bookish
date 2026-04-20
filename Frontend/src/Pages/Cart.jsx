import React from 'react'
import { useAuth } from '../context/authProvider'

const Cart = () => {
   const {cartItems, increaseQty, decreaseQty, removeItem} = useAuth();
   
   const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <>
            <div className='py-[20px] px-[40px]'>

                {cartItems.length === 0 ? (
                    <p className='text-center text-xl font-semibold text-black'>
                        This cart is empty
                    </p>
                ) : (
                    cartItems.map((item) => (
                        <div key={item.id} className='flex justify-between items-center border p-3 my-2'>

                            <div>
                                <img src={item.image} alt={item.name} className='w-[70px]' />
                            </div>

                            <div className='text-black' >{item.name}</div>

                            <div className='flex items-center gap-2'>
                                <button
                                    onClick={() => decreaseQty(item.id)}
                                    className='px-2 bg-red-500 text-white'
                                >
                                    -
                                </button>

                                <span className='text-red-600'>{item.quantity}</span>

                                <button
                                    onClick={() => increaseQty(item.id)}
                                    className='px-2 bg-green-500 text-white'
                                >
                                    +
                                </button>
                            </div>

                            <div className='text-red-600'>₹{item.price * item.quantity}</div>

                            <button
                                onClick={() => removeItem(item.id)}
                                className='bg-red-600 text-white px-3 py-1 rounded'
                            >
                                Remove
                            </button>

                        </div>
                    ))
                )}

                <div className='mt-6 border-t py-[30px] flex justify-between items-center absolute right-0 left-0 bottom-0 px-[40px] bg-white'>

                    <h2 className='text-2xl font-bold text-black'>
                        Total Price: ₹{totalPrice}
                    </h2>

                    <button className='bg-green-600 text-white px-6 py-2 rounded text-lg'>
                        Checkout
                    </button>

                </div>

            </div>
        </>
    )
}

export default Cart
