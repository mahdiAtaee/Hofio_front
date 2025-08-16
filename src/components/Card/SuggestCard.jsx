import { Button } from '@mui/material'
import Image from 'next/image'
import React from 'react'

const SuggestCard = ({ img }) => {
    return (
        <div className='w-full h-[500px] min-h-90 max-w-90 rounded-3xl relative bg-gray-300 shadow-lg shadow-gray-300'>
            <div className='absolute top-5 left-5 z-10'>
                <span className='inline-block w-6 h-6 -me-3 rounded-full bg-amber-950' />
                <span className='inline-block w-6 h-6 -me-3 rounded-full bg-red-300' />
                <span className='inline-block w-6 h-6 -me-3 rounded-full bg-blue-950' />
            </div>
            <Image fill className='rounded-3xl object-cover w-full h-full' alt='suggest Ad' src={img} />
            <div>
                <div className='absolute bottom-5 right-5'>
                    <Button variant='contained' className='rounded-full bg-black text-gray-100 gap-2 py-3 px-3 hover:bg-white hover:text-black transition-colors duration-300'>
                        <span className='lowercase text-sm'>Add to cart</span>
                        <span className='text-sm'>$45.90</span>
                    </Button>
                </div>
                <div className='absolute bottom-5 left-5 flex flex-col'>
                    <span className='lowercase text-xl font-medium'>Cast Lights</span>
                    <span className='text-sm text-gray-500'>GlowGLower Store</span>
                </div>
            </div>
        </div>
    )
}

export default SuggestCard