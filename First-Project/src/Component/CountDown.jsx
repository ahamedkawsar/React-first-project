import { countDownDateAndTime } from 'countdown-date-time';

import React, { useEffect, useState } from 'react'

const CountDown = () => {

    const conduct_date = '2026-07-23 12:00:00';

    const [count,setCount] = useState ({})


    useEffect (()=>{
        setInterval(()=>{
            const countDown = countDownDateAndTime(conduct_date);
            setCount(countDown)
            
        },1000)

    },[])
    
    const {days,hours,minutes,seconds} = count


  return (
    <div className='flex  justify-center gap-7.5 mt-10'>
      <div className='backdrop-blur-md bg-[#ffffff10] w-31.25 px-6.75 py-5 rounded-[20px]  items-center'>
        <h2 className='text-white font-bold text-10 leading-5'>{days}</h2>
        <h2 className='text-white leading-[25.6px]'>Days</h2>
      </div>
      <div className='backdrop-blur-md bg-[#ffffff10] w-31.25 px-6.75 py-5 rounded-[20px] items-center'>
        <h2 className='text-white font-bold text- leading-5'>{hours}</h2>
        <h2 className='text-white leading-[25.6px]'>Hours</h2>
      </div>
      <div className='backdrop-blur-md bg-[#ffffff10] w-31.25 px-6.75 py-5 rounded-[20px] items-center'>
        <h2 className='text-white font-bold text-10 leading-5'>{minutes}</h2>
        <h2 className='text-white leading-[25.6px]'>Minutes</h2>
      </div>
      <div className='backdrop-blur-md bg-[#ffffff10] w-31.25 px-6.75 py-5 rounded-[20px] items-center'>
        <h2 className='text-white font-bold text-10 leading-5'>{seconds}</h2>
        <h2 className='text-white leading-[25.6px]'>Seconds</h2>
      </div>
    </div>
  )
}

export default CountDown
