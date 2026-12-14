import React from 'react'
export default function About() {
  return (
   <section className=' text-white p-12 md:p-28 bg-teal-500 h-9/12'>
       <div className='mt-5 mb-2 p-3'>
        <h2 className="uppercase text-4xl font-bold mb-2 text-center">About component</h2>
       <div className='flex justify-center items-center'>
        <span className='starLine'></span>
         <span><i className='fa fa-star'></i></span>
          <span className='starLine'></span>
       </div>
       </div>
    <div className=" mx-auto px-4 mb-5 text-start">
  <div className="grid md:grid-cols-2 gap-6">
    <div className="md:ps-12">
      <p>
        Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
      </p>
    </div>
    <div className="md:ps-12">
      <p>
        Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
      </p>
    </div>
  </div>
</div>
   </section>
  )
}
