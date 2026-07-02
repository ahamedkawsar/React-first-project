import React from 'react'
import bg from "../assets/Banner.png";
import Button from './Button';

const Banner = () => {
    return (
        <div className='bg-[url("./assets/Banner.png")] bg-center bg-cover bg-no-repeat py-37.5'>
            <h1 className='text-white text-center font-extrabold font-[76px]'>Connecting Minds to Shape <span className='block'>Tomorrow's Big Ideas</span></h1>
            <p>Experience a powerful gathering of visionaries, creators, and industry experts united by one goal—
                exchanging ideas that spark growth, innovation, and meaningful change.</p>

            <Button
                ButtonText="Explore Schedule"
            />
        </div>
    )
}

export default Banner
