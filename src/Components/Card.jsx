import React, { useState } from 'react'

export const Card = ({ title, info, img, price }) => {
    const [quantity, setQuantity] = useState(1);

    const incrementBtn = () => {
        setQuantity(quantity + 1);
    }

    const decrementBtn = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1)
        }
    }

  return ( <>
        <div className='w-[600px] my-2 h-full bg-slate-900 rounded-lg shadow-lg border border-gray-700 p-4'>
            <div className='flex justify-center mb-4'>
                <img 
            src={img}
            className='w-30 rounded-full h-30 object-fill' 
            alt={title} 
            />
            </div>
            <div className='flex flex-col items-center mb-4'>
                <h1 className='text-2xl'>{title}</h1>
            <p className='text-sm text-center'>{info}</p>
            </div>
            <div className='flex justify-between items-center w-full'>
                <div>
                    <button 
                    className='bg-gray-500 px-4 py-2 rounded-lg shadow-lg font-extrabold hover:bg-gray-600'
                    onClick={decrementBtn}
                    >-
                    </button>
                    <span className='px-4 border border-amber-500 py-2 rounded-lg  mx-2'>{quantity}</span>
                    <button 
                    className='bg-gray-500 px-4 py-2 rounded-lg shadow-lg font-extrabold hover:bg-gray-600'
                    onClick={incrementBtn}
                    >+
                    </button>
                </div>
                <div className='my-4'>
                    <p className='text-2xl'>Total: ${quantity * price}</p>
                </div>
            </div>
        </div>
  </>

  )
}

export default Card
