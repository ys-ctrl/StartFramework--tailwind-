import React from 'react'
import Avatar from '../assets/avatar.svg'
import styles from './Home.module.css'

export default function Home() {
  return (
    <section className={` text-center text-white p-10 bg-teal-500 h-9/12`}>
        <div>
            <img className = " md:w-1/6 inline" src={Avatar} alt="Avatar" />
            <div className=''>
                <h1 className='uppercase text-5xl py-5'>start framework</h1>
                <div className='flex justify-center items-center m-3'>
                    <span className={`${styles.starLine}`}></span>
                    <i className='fas fa-star'></i>
                    <span className={`${styles.starLine}`}></span>
                </div>
            </div>
            <div>
                <p>Graphic Artist - Web Designer - Illustrator</p>
            </div>
        </div>
    </section>
  )
}
