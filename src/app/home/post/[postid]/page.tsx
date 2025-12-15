import GoBackButton from "@/components/GoBackButton";
import React from "react";
import { BsThreeDots } from "react-icons/bs";
import { FaRegBookmark, FaRegComment, FaRegHeart } from "react-icons/fa6";
import { FiRepeat } from "react-icons/fi";
import { IoIosStats } from "react-icons/io";
import PostImage from "../../../../../public/images/post1.jpg";
import ProfileImage from "../../../../../public/images/profile.jpg";
import Image from "next/image";
import ReplyPost from "@/components/ReplyPost";
import Comment from "@/components/Comments";

const Page = () => {
  return (
    <div className=" ">
      <div className="flex justify-between items-center px-4 mb-3 py-2">
        <div className="text-white flex items-center gap-3">
          <GoBackButton />
          <span className="font-bold text-xl">Post</span>
        </div>
        <button className="border border-border px-4 cursor-pointer rounded-full py-1 text-white">
          Reply
        </button>
      </div>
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
          <div className="text-white py-2 block">
            Sometimes the darkness feels more honest than the light.
          </div>
          <div className="text-white py-2 block">
            <Image
              src={PostImage}
              alt="post-image"
              width={1800}
              height={1800}
              className="h-70 md:h-130 w-full rounded-lg border border-border object-cover"
            />
          </div>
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
      <ReplyPost />
      <Comment />
    </div>
  );
};
export default Page;
