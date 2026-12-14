import React, { useState } from 'react'
import styles from './Card.module.css'
export default function Cards(props) {
    const [isOpen , setIsOpen] = useState(false);
  return <>
    <div className={` rounded-2xl ${styles.imgCard}`} onClick={()=>setIsOpen(true)} role='button' tabIndex={0} onKeyDown={(e)=>{
        if (e.key === "Enter" || e.key === " ") setIsOpen(true)
    }}>
  <img src={props.image} className="w-full h-full object-cover block" alt={props.alt}/>
  <span className={styles.plusIcon}><i className="fa fa-plus"></i></span>
  </div>
  {isOpen && (
    <div className={`${styles.modal}`} onClick={()=> setIsOpen(false) }>
         <img src={props.image} className="max-w-11/12 max-h-10/12" alt={props.alt} onClick={(e)=>e.stopPropagation()}/>
  </div>
  )}
  </>
}
