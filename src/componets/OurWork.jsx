import React from 'react'
import Tittle from './Tittle'
import assets from '../assets/assets'

const OurWork = () => {

 const workData = [
    {
        title:'Mobile app marketing',
        description :'we turn bold ideas into powerful digital solutions that connect , engage...',
        image:assets.work_mobile_app
    },
     {
        title:'Dashboard management',
        description :'we help you execute your plan and deliver result...',
        image:assets.work_dashboard_management
    } , 
     {
        title:'Fitness app promotion ',
        description:'we can create a marketing strategy that drives result...',
        image:assets.work_fitness_app
    } ,    




]


  return (
    <div id= 'Our-Work' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl;px-40 pt-30 text-gray-700 daark:text-white'>
        <Tittle  title='Our latest work'desc='from strategy ot eecution,we craft digital solution thata move your business forward.'/>

        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl'>
            {
                workData.map((work,index)=>(
                    <div   key={index} className='hover:scale-102 duration-500 transition-all cursor-pointer'>
                    <img src={work.image} className='w-full rounded-xl' alt="" />
                    <h3 className='mt-3 mb-2 text-lg font-semibold'> {work.title}</h3>
                    <p className='text-sm opacity-60 w-5/6'>{work.description}</p>
                    </div>
                ))
            }

        </div>
        
        
      
    </div>
  )
}

export default OurWork
