import React from 'react'
import styles from './Portfolio.module.css'
import Cards from '../Cards/Cards'
import img1 from '../assets/poert1.png'
import img2 from '../assets/port2.png'
import img3 from '../assets/port3.png'
export default function Portfolio() {
  const images = [{
    id : 1,
    src: img1,
    alt: "Portfolio Image 1"
  }, {
    id : 2,
    src: img2,
    alt: "Portfolio Image 2"
  }, {
    id : 3,
    src: img3,
    alt: "Portfolio Image 3"
  },{
    id : 4,
    src: img1,
    alt: "Portfolio Image 4"
  },
  {
    id : 5,
    src: img2,
    alt: "Portfolio Image 5"
  },
  {
    id : 6,
    src: img3,
    alt: "Portfolio Image 6"
  }
]
  return (
   <section className='py-4 container mx-auto px-16'>
    <div className= "text-cyan-950" >
      <h2 className='text-4xl font-bold text-center uppercase py-2'>Portfolio Component</h2>
      <div className='flex justify-center items-center pb-6'>
        <span><i className='fa fa-star'></i></span>
      </div>
      <div>
        <div className="">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {images.map((image) => (
                <div key={image.id}>
                  <Cards image={image.src} alt={image.alt}/>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
   </section>
  )
}
