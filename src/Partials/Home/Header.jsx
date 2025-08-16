import SuggestCard from '@/components/Card/SuggestCard'
import React from 'react'
import CartImage from '@/assets/img/castLights.jpg'
import HeroHeader from '@/components/HeroHeader'
import slide1 from '@/assets/img/background-zoom-calls-with-chair-plant.webp'
import slide2 from '@/assets/img/couch-with-cushions-glass-table.webp'
import slide3 from '@/assets/img/couch-with-cushions.webp'

const Header = () => {
  const images = [slide1, slide2, slide3]
  return (
    <div className='w-full h-full min-h-96 flex flex-col lg:flex-row items-center justify-center gap-5 lg:gap-5 px-5 lg:px-10 py-10 rounded-xl'>
      <SuggestCard img={CartImage} />
      <HeroHeader images={images} />
    </div>
  )
}

export default Header