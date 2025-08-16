import { Button } from '@mui/material'
import Image from 'next/image'
import React from 'react'

const SuggestCard = ({ img }) => {
    return (
        <div className='w-full h-full min-h-80 max-w-80 rounded-3xl relative bg-gray-300'>
            <div className='absolute top-5 left-5'>
                <span className='inline-block w-6 h-6 -me-2 rounded-full bg-amber-950' />
                <span className='inline-block w-6 h-6 -me-2 rounded-full bg-red-300' />
                <span className='inline-block w-6 h-6 -me-2 rounded-full bg-blue-950' />
            </div>
            <Image fill className='rounded-3xl' alt='suggest Ad' src={img} />
            <div>
                <div>
                    <span>Cast Light</span>
                    <span>GlowGLower Store</span>
                </div>
                <div>
                    <Button variant='contained' className='!rounded-full bg-black !gap-2 !py-2'>
                        <span>Add to cart</span>
                        <span>$45.90</span>
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default SuggestCard