import React from 'react'
export default function Footer() {
    return (<>


        <section class="grid md:grid-cols-3 gap-4 text-white bg-cyan-900 p-14 text-center">
            <div className='row-span-2'>

                <h3 className='font-bold text-3xl uppercase'>Location</h3>
                <p className='py-1'>2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>

            </div>
            <div className='row-span-2'>
                <h3 className='font-bold text-3xl uppercase'>Around the web</h3>
                <div className='py-3'>
                    <span className="fa-stack ">
                        <i className="fa fa-circle fa-stack-2x"></i>
                        <i className="fab fa-facebook fa-stack-1x text-black"></i>
                    </span>
                    <span className="fa-stack ">
                        <i className="fa fa-circle fa-stack-2x"></i>
                        <i className="fab fa-twitter fa-stack-1x  text-black"></i>
                    </span>
                    <span className="fa-stack bg-transparent">
                        <i className="fa fa-circle fa-stack-2x "></i>
                        <i className="fab fa-linkedin fa-stack-1x text-black"></i>
                    </span>
                    <span className="fa-stack ">
                        <i className="fa fa-circle fa-stack-2x"></i>
                        <i className="fas fa-globe fa-stack-1x text-black"></i>
                    </span>
                </div>
            </div>

            <div className='row-span-2'>
                <h3 className='font-bold text-3xl uppercase'>About Freelancer</h3>
                <p className='py-1'>Freelance is a free to use, licensed Bootstrap theme created by Yousef</p>
            </div>



        </section>


        <section class="bg-cyan-950 p-3 text-white">
            <div class="mx-auto max-w-2xl p-2 text-center">
                <span>Copyright © Your Website 2021</span>
            </div>
        </section>

    </>
    )
}
