import logo from '../assets/Link.png'
import Button from './Button'


function NavBar() {
    return (
        <>
            <nav className="py-7 backdrop-blur-md bg-[#ffffff10] absolute w-full">
                <div className="container">
                    <div className="flex justify-between items-center">
                        <div>
                            <img src={logo}  alt=" "/>
                        </div>
                        <ul className="flex gap-5 text-white font-medium">
                            <li>Home</li>
                            <li>About Us</li>
                            <li>Schedule</li>
                            <li>Blog</li>
                            <li>Pages</li>
                            <li>Contact Us</li>
                        </ul>
                        <div>
                           <Button
                           ButtonText="Join the Conference"
                           />
                        </div>
                        
                    </div>
                </div>
            </nav>
        </>

    )
}


export default NavBar