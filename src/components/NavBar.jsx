import React from 'react';
import { FaHome } from "react-icons/fa";
import { IoLogIn } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { MdEventAvailable } from "react-icons/md";

const NavBar = () => {
    return (
        <div className="mb-7 fixed bottom-5 left-1/2 transform -translate-x-1/2 z-50 w-full">
            <div className="flex justify-center items-center w-full">
                <div className="navbar bg-white   rounded-2xl bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-20 flex justify-center items-center w-auto">
                    <div className="menu menu-horizontal flex gap-8 items-center px-4 sm:px-10 md:px-14">
                        <h4 className="font-bold hidden sm:block md:block lg:block xl:block">DigitalMoi</h4>
                        <a href="" className="flex items-center gap-1">
                            <FaHome className='text-2xl'/>
                            <span className="hidden sm:block text-black font-semibold">Home</span>
                        </a>
                        <a href="" className="flex items-center gap-1">
                            <MdEventAvailable className='text-2xl' />
                            <span className="hidden sm:block font-semibold">Event</span>
                        </a>
                        <a href="" className="flex items-center gap-1">
                            <CgProfile className='text-2xl' />
                            <span className="hidden sm:block font-semibold">Profile</span>
                        </a>
                        <a href="" className="flex items-center gap-1">
                            <IoLogIn className='text-2xl' />
                            <span className="hidden sm:block font-semibold">Login</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default NavBar;
