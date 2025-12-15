'use client'

import { useRouter } from "next/navigation";
import React from "react";
import { FaArrowLeft } from "react-icons/fa6";

const GoBackButton = () => {
    const router = useRouter()
  return (
    <button onClick={() => router.back()}>
      <FaArrowLeft size={20} className="cursor-pointer" />
    </button>
  );
};

export default GoBackButton;
