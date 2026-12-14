import React, { useState } from 'react'
import styles from './Contact.module.css'
export default function Contact() {
  const [username,setUsername] = useState("");
  const [email,setEmail] = useState("");
  const [message,setMessage] = useState("");

  const submitMessage = (e)=>{
    e.preventDefault();
    setUsername("");
    setEmail("");
    setMessage("");
  }
  return (
    <section>
      <form onSubmit={submitMessage} className='flex justify-center items-center flex-col p-10 m-10 '>
        <input type="text" placeholder='Enter your UserName' className={`${styles.inputs}`} value={username} onChange={(e)=> setUsername(e.target.value)} />
        <input type="email" placeholder='Enter your E-mail' className={`${styles.inputs}`} value={email} onChange={(e)=> setEmail(e.target.value)} />
        <textarea placeholder='Enter your Message' className={`${styles.inputs}`} value={message} onChange={(e)=> setMessage(e.target.value)} />
        <button type='submit' className={`${styles.butnStyle}`}>Send Message</button>
      </form>
    </section>
  )
}
