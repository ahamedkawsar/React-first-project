import React from 'react'
import bg from "../assets/Banner.png";
import Button from './Button';
import PlayBTN from './PlayBTN';
import CountDown from './CountDown';



const Banner = () => {
    return (
        <div className='bg-[url("./assets/Banner.png")] bg-center bg-cover bg-no-repeat py-37.5 pt-62.5'>
            <h1 className='text-white text-center font-extrabold text-[76px] leading-[83.6px]'>Connecting Minds to Shape <span className='block'>Tomorrow's Big Ideas</span></h1>
            <p className='text-white text-center mt-3.75  '>
                Experience a powerful gathering of visionaries, creators, and industry experts united by one goal— <span className='block'>exchanging ideas that spark growth, innovation, and meaningful change.</span>
            </p>
            <div className='flex justify-center gap-10 mt-13 items-center'>
                <Button
                    ButtonText="Explore Schedule"
                />

                <div className='relative flex gap-5 '>
                    <PlayBTN />
                    <span className='text-white text-center font-bold leading-[17.6px] '>Watch Video</span>
                </div>


            </div>
            <p className='text-white font-bold text-[20px] text-center pt-[51.42px] pt-10'>Upcoming Speaker Reveal - Don't Miss Out</p>

        <CountDown />

        </div >
    )
}

export default Banner
