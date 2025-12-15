import Image from 'next/image'
import React from 'react'
import { IoSearchOutline } from 'react-icons/io5'
import ProfileImage from '../../public/images/image1.jpg'
import ProfileImage2 from '../../public/images/image2.jpg'
import ProfileImage3 from '../../public/images/image3.jpg'
const RightSidebar = () => {
  return (
    <aside className='fixed right-0 top-0 w-[450px] p-5 h-screen pr-20 hidden xl:block '>
        <div className="text-white flex items-center gap-2 border border-border p-2 rounded-full">
            <IoSearchOutline />
            <input type="text" name="" id="" placeholder='Search' className='outline-none w-full'/>
        </div>
        <div className="border border-border p-4 text-white mt-5 rounded-lg">
            <h3 className='font-bold text-2xl mb-4'>Subscribe to Premium</h3>
            <p>Subscribe to unlock new features and if eligible, receive a share of revenue.</p>
            <button className="mt-4 bg-primary text-white py-2 px-5 font-semibold cursor-pointer rounded-full ">Subscribe</button>
        </div>
        <div className="border border-border p-4 text-white mt-5 rounded-lg">
            <h3 className='mb-4 text-2xl font-bold '>Who to follow</h3>
            <div className="flex justify-between items-center mb-6">
                <div className="flex gap-2 items-center">
                    <Image src={ProfileImage} alt='profile-pic' width={800} height={800} className='w-10 h-10 object-cover rounded-full'/>
                    <div className='text-white'>
                        <p>Zara Anaya Patel</p>
                        <p className='text-secondary-text font-light'>@zara</p>
                    </div>
                </div>
                <button className='bg-white text-black py-2 px-5 font-semibold cursor-pointer rounded-full'>Follow</button>
            </div>
            <div className="flex justify-between items-center mb-6">
                <div className="flex gap-2 items-center">
                    <Image src={ProfileImage2} alt='profile-pic' width={800} height={800} className='w-10 h-10 object-cover rounded-full'/>
                    <div className='text-white'>
                        <p>Henry Dickson</p>
                        <p className='text-secondary-text font-light'>@henry</p>
                    </div>
                </div>
                <button className='bg-white text-black py-2 px-5 font-semibold cursor-pointer rounded-full'>Follow</button>
            </div>
            <div className="flex justify-between items-center mb-6">
                <div className="flex gap-2 items-center">
                    <Image src={ProfileImage3} alt='profile-pic' width={800} height={800} className='w-10 h-10 object-cover rounded-full'/>
                    <div className='text-white'>
                        <p>Olivia Scott</p>
                        <p className='text-secondary-text font-light'>@olivia</p>
                    </div>
                </div>
                <button className='bg-white text-black py-2 px-5 font-semibold cursor-pointer rounded-full'>Follow</button>
            </div>
        </div>
    </aside>
  )
}

export default RightSidebar