"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { supabase } from "../../../../lib/SupabaseClient";
import { User } from "@supabase/supabase-js";

const Page = () => {
  const router = useRouter();
  const [image, setImage] = useState<null | File>(null);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [user, setUser] = useState<null | User>(null);
  const [isChecking, setIsChecking] = useState(true);

  const setupUserProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !username || !image) {
      setMessage("All fields are required!");
      return;
    }
    // upload user avatar
    const timestamp = Date.now();
    const imagePath = `${timestamp}_${image.name}`;
    const { error: imgError } = await supabase.storage
      .from("avatars")
      .upload(imagePath, image);
    if (imgError) {
      setMessage(imgError.message);
      return;
    }
    // generate the PublicURL from the image upload
    const {
      data: { publicUrl },
    } = supabase.storage.from("avatars").getPublicUrl(imagePath);
    // insert data to the profiles table
    const { error: insertError } = await supabase.from("profiles").insert({
      username,
      email: user?.email,
      id: user?.id,
      name,
      avatar_url: publicUrl,
    });
    if (insertError) {
      setMessage(insertError.message);
      return;
    }
    setMessage("Profile Created");
    setTimeout(() => {
      router.replace("/home");
    }, 2000);
  };

  useEffect(() => {
    const handleAuth = async () => {
      // checking if a user has registered
      const {
        error: userError,
        data: { user },
      } = await supabase.auth.getUser();
      if (userError || !user) {
        router.replace("/auth/signup");
        return;
      }
      setUser(user);
      //   check if user already has a profile
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();
      if (profileError) {
        router.replace("/auth/signup");
        return;
      }
      if (profile) {
        router.replace("/home");
        return;
      }
      setIsChecking(false);
    };
    handleAuth();
  }, [router]);
  if (isChecking) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h1 className="text-white text-xl">Checking Profile...</h1>
      </div>
    );
  }
  return (
    <div className="h-screen flex items-center justify-center">
      <div className=" max-w-[300px] w-[95%] py-12 rounded-lg ">
        <h2 className="font-bold text-3xl text-primary-text mb-12">
          Setup Profile
        </h2>
        {message && (
          <p className="text-primary font-bold py-1 mb-4 ">{message}</p>
        )}
        <form onSubmit={setupUserProfile}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            name="Full Name"
            id="Full Name"
            placeholder="Full Name"
            className="w-full bg-background outline-none rounded-md p-4 placeholder-secondary-text text-white border border-border mb-6"
          />
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            name="username"
            id="username"
            placeholder="Username"
            className="w-full bg-background outline-none rounded-md p-4 placeholder-secondary-text text-white border border-border"
          />
          <label htmlFor="avatar" className="text-white block py-2 ">
            Profile Pic
          </label>
          <input
            accept="images/*"
            onChange={(e) => {
              const files = e.target.files;
              if (!files) return;
              const file = files[0];
              setImage(file);
            }}
            type="file"
            name="avatar"
            id="avatar"
            placeholder="Username"
            className="w-full bg-background outline-none rounded-md p-4 placeholder-secondary-text text-white border border-border"
          />
          <button className="text-black w-full mt-8 rounded-full h-10 flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-200 font-semibold bg-white">
            Continue
          </button>
        </form>
      </div>
    </div>
  );
};

export default Page;
