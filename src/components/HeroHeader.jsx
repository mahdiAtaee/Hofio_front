'use client'
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// import required modules
import { Autoplay, Navigation } from 'swiper/modules';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, LigatureIcon, Sword, Zap } from 'lucide-react';

const HeroHeader = ({ images }) => {
    const autoplayDelay = 3000;
    const [progressKey, setProgressKey] = useState(0);
    const [currentSlide, setCurrentSlide] = useState(0)

    return (
        <>
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={{
                    nextEl: ".custom-next",
                    prevEl: ".custom-prev",
                }}
                modules={[Autoplay, Navigation]}
                onSlideChange={() => {
                    setProgressKey((prev) => prev + 1);
                    setCurrentSlide((prev) => (prev + 1 === images.length ? 0 : prev + 1));
                }}
                className="mySwiper h-full min-h-96"
            >
                {images?.map(img => (
                    <SwiperSlide className='w-full h-full relative'>
                        <div className='absolute top-5 left-5 z-10 flex gap-2 items-center max-w-2/6 bg-gradient-to-r from-transparent to-gray-400/40 rounded-r-xl'>
                            <Zap color='white' fill='white' className='z-10 w-12 h-12 bg-gray-400 rounded-xl p-2'/>
                            <p className='text-left text-xl text-gray-800 leading-6'>Complete your interior with a minimist designer chandelier</p>
                        </div>
                        <Image src={img} fill alt='Hero header' />
                    </SwiperSlide>
                ))}
                {/* // navigation */}
                <div className='w-[95%] h-24 absolute bottom-5 left-6 z-10 rounded-2xl bg-gradient-to-r from-gray-400 to-gray-600'>
                    <div className='flex items-center gap-2'>
                        <div className='w-20 h-20 relative rounded-xl mx-2 my-2'>
                            <Image src={images[(currentSlide + 1) % images.length]} fill className='z-10 object-cover rounded-xl' alt='next slide Image' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <span className='text-xl text-gray-100'>Minimal Chair</span>
                            <span className='text-sm text-gray-100'>Arshital</span>
                        </div>
                    </div>
                    <div className='absolute right-6 top-1/2 -translate-y-1/2 z-10 flex gap-2 items-center justify-center'>
                        <div
                            className="custom-prev cursor-pointer p-2 rounded-full border-2 border-gray-400 text-white"
                        >
                            <ArrowLeft />
                        </div>
                        <span>{currentSlide + 1}/{images?.length}</span>
                        <div
                            key={progressKey}
                            className="custom-next relative cursor-pointer p-3 rounded-full text-white"
                        >
                            <ArrowRight color='white' />
                            {/* progress ring */}
                            <svg
                                className="absolute inset-0 w-full h-full -rotate-90"
                                viewBox="0 0 36 36"
                            >
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="16"
                                    stroke="rgba(255,255,255,0.2)"
                                    strokeWidth="1"
                                    fill="none"
                                />
                                <circle
                                    className="progress-ring"
                                    cx="18"
                                    cy="18"
                                    r="16"
                                    stroke="white"
                                    strokeWidth="1"
                                    fill="none"
                                    strokeDasharray={100}
                                    strokeDashoffset={100}
                                    style={{
                                        animation: `progress ${autoplayDelay}ms linear forwards`,
                                    }}
                                />
                            </svg>
                        </div>
                    </div>
                </div>
            </Swiper>
        </>
    )
}

export default HeroHeader