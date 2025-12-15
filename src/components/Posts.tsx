"use client";

import Image from "next/image";
import React from "react";
import ProfileImage from "../../public/images/profile.jpg";
import PostImage from "../../public/images/post1.jpg";
import { BsThreeDots } from "react-icons/bs";
import Link from "next/link";
import { FaRegBookmark, FaRegComment, FaRegHeart } from "react-icons/fa6";
import { FiRepeat } from "react-icons/fi";
import { IoIosStats } from "react-icons/io";
import { useGetTweets } from "../../custom-hooks/useTweets";
import { Tweet } from "../../types/types";
import moment from "moment";
const Posts = () => {
  const { isLoading, isError, error, data: tweets } = useGetTweets();
  console.log("useGetTweets result:", {
    isLoading,
    isError,
    error,
    data: tweets,
  });

  if (isLoading) {
    return <h1 className="text-2xl text-white text-center ">Loading...</h1>;
  }
  if (error) {
    return <h1 className="text-2xl text-white">{error.message}</h1>;
  }
  if (!tweets || tweets.length === 0) {
    return <h1 className="text-3xl text-white text-center">No tweets found</h1>
  }
  console.log('Rendering tweets:', tweets)
  return (
    <div>
      {tweets?.map((tweet: Tweet) => {
        return (
          <div
            key={tweet.id}
            className="px-4 py-2 flex gap-3 border-b border-border"
          >
            <Image
              src={tweet.profiles.avatar_url}
              alt="profile-pic"
              width={100}
              height={100}
              className="w-10 h-10 object-cover rounded-full shrink-0"
            />
            <div className="w-full ">
              <div className="flex justify-between gap-1 text-sm">
                <div className="flex gap-1 items-center text-sm">
                  <span className="text-white font-bold ">
                    {tweet.profiles.name}
                  </span>
                  <span className="text-secondary-text">
                    @{tweet.profiles.username}
                  </span>
                  <span className="text-secondary-text">
                    {moment(tweet.created_at).fromNow()}
                  </span>
                </div>
                <BsThreeDots className="text-secondary-text" />
              </div>
              {tweet.content && (
                <Link href="/home/post/1" className="text-white py-2 block">
                  {tweet.content}
                </Link>
              )}
              {tweet.image_url && (
                <Link href="/home/post/2" className="text-white py-2 block">
                  <Image
                    src={tweet.image_url}
                    alt="post-image"
                    width={1800}
                    height={1800}
                    className="h-70 md:h-130 w-full rounded-lg border border-border object-cover"
                  />
                </Link>
              )}

              <div className="flex justify-between px-4">
                <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
                  <FaRegComment />
                  <span className="text-sm">1.5k</span>
                </div>
                <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
                  <FiRepeat />
                  <span className="text-sm">7.5k</span>
                </div>
                <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
                  <FaRegHeart />
                  <span className="text-sm">2.5k</span>
                </div>
                <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
                  <IoIosStats />
                  <span className="text-sm">5k</span>
                </div>
                <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
                  <FaRegBookmark size={20} />
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="px-4 py-2 flex gap-3 border-b border-border">
        <Image
          src={ProfileImage}
          alt="profile-pic"
          width={100}
          height={100}
          className="w-10 h-10 object-cover rounded-full shrink-0"
        />
        <div className="w-full ">
          <div className="flex justify-between gap-1 text-sm">
            <div className="flex gap-1 items-center text-sm">
              <span className="text-white font-bold ">Emmanuel</span>
              <span className="text-secondary-text">@zara</span>
              <span className="text-secondary-text">4h</span>
            </div>
            <BsThreeDots className="text-secondary-text" />
          </div>
          <Link href="/home/post/1" className="text-white py-2 block">
            Sometimes the darkness feels more honest than the light.
          </Link>
          <Link href="/home/post/2" className="text-white py-2 block">
            <Image
              src={PostImage}
              alt="post-image"
              width={1800}
              height={1800}
              className="h-70 md:h-130 w-full rounded-lg border border-border object-cover"
            />
          </Link>
          <div className="flex justify-between px-4">
            <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
              <FaRegComment />
              <span className="text-sm">1.5k</span>
            </div>
            <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
              <FiRepeat />
              <span className="text-sm">7.5k</span>
            </div>
            <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
              <FaRegHeart />
              <span className="text-sm">2.5k</span>
            </div>
            <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
              <IoIosStats />
              <span className="text-sm">5k</span>
            </div>
            <div className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer">
              <FaRegBookmark size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Posts;
  