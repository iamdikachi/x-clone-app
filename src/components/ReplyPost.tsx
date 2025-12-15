"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import ProfileImage from "../../public/images/profile.jpg";
import { TbPhoto } from "react-icons/tb";
import { FaRegSmile } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { RiCalendarScheduleLine } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import EmojiPicker, { EmojiClickData, Theme } from "emoji-picker-react";




const ReplyPost = () => {
  const [reply, setReply] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const isDisabled = reply.trim() === "" && !imagePreview;
  const fileRef = useRef<HTMLInputElement | null>(null);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileRef.current) fileRef.current.value = "";
  };
  const [showPicker, setShowPicker] = useState(false);
  const onEmojiClick = (emojidata: EmojiClickData) => {
    setReply((prev) => prev + emojidata.emoji);
  };

  return (
    <div className="flex gap-4 p-4 border border-border ">
      <Image
        src={ProfileImage}
        alt="profile-pic"
        width={500}
        height={500}
        className="rounded-full object-cover w-10 h-10  shrink-0"
      />
      <div className="w-full ">
        <textarea
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          name=""
          placeholder="what's happening?"
          id=""
          className="w-full placeholder:text-secondary-text outline-none text-white text-xl resize-none"
        ></textarea>
        {imagePreview && (
          <div className="h-60 md:h-100 rounded-lg overflow-hidden border border-border mb-10 relative">
            <Image
              src={imagePreview}
              alt="preview-image"
              width={500}
              height={500}
              className="w-full h-full object-cover "
            />
            <button
              className="absolute top-5 right-5 bg-gray-600 w-10 h-10 text-2xl rounded-full opacity-50 cursor-pointer grid place-items-center"
              onClick={removeImage}
            >
              <RxCross2 />
            </button>
          </div>
        )}
        <div className="flex justify-between py-4 items-center border-t border-border">
          <div className="flex gap-3 ">
            <button
              className="text-primary cursor-pointer"
              onClick={() => fileRef.current?.click()}
            >
              <TbPhoto size={20} />
            </button>
            <button
              className="text-primary cursor-pointer"
              onClick={() => setShowPicker(!showPicker)}
            >
              <FaRegSmile size={20} />
            </button>
            <div className="text-primary cursor-pointer">
              <IoLocationOutline size={20} />
            </div>
            <div className="text-primary cursor-pointer">
              <RiCalendarScheduleLine size={20} />
            </div>
          </div>
          {isDisabled ? (
            <button className="text-black bg-secondary-text py-2 font-semibold px-5 cursor-pointer rounded-full">
              Post
            </button>
          ) : (
            <button className="text-black bg-white py-2 font-semibold px-5 cursor-pointer rounded-full">
              Post
            </button>
          )}
          {showPicker && (
            <div className="fixed z-10 top-10 left-1/2 w-[90%] max-w-2xl -translate-x-1/2">
              <EmojiPicker
                theme={Theme.DARK}
                style={{ width: "100%", background: "black" }}
                onEmojiClick={onEmojiClick}
              />
            </div>
          )}
        </div>
        <input
          type="file"
          name=" "
          id=""
          ref={fileRef}
          className="hidden border-2 border-border "
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
};

export default ReplyPost;
