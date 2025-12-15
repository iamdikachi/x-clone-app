'use client'

import Image from 'next/image';
import React from 'react'
import { HiDotsHorizontal } from 'react-icons/hi';
import { useGetUser } from '../../custom-hooks/useGetUser';
const Profile = () => {
    const {session, loading, profile} = useGetUser()
    if (!session ) return null
    if (!profile) return null
    if (loading) return <h1 className='text-2xl text-white '>Loading...</h1>
  return (
    <div className="mt-10 md:mt-0 lg:mt-10  text-white flex justify-between items-center ">
      <div className="items-center flex gap-2 ">
        {profile?.avatar_url &&
        <Image
          src={profile.avatar_url}
          alt="Profilepic"
          width={500}
          height={500}
          className="w-10 h-10 rounded-full"
          priority
        /> }
        <div className="hidden lg:block">
          <p className="font-bold">{profile?.name}</p>
          <p className="font-light text-secondary-text">@{profile?.username}</p>
        </div>
      </div>
      <HiDotsHorizontal className="hidden lg:block " />
    </div>
  );
}

export default Profile