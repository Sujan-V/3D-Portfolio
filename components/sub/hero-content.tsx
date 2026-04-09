"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  return (

    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-row items-center justify-center px-20 mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col items-start justify-center relative">

        {/* ✅ Profile Image */}
        <Image
          src="/pic.png"
          alt="profile"
          height={180}
          width={180}
          className="rounded-full border-4 border-purple-500 shadow-xl mb-6"
        />

        {/* ✅ Badge BELOW image */}
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[14px] border border-[#7042f88b] opacity-[0.9] rounded-full flex items-center gap-2"
        >
          <SparklesIcon className="text-[#b49bff] h-5 w-5" />
          <h1 className="Welcome-text text-[13px] whitespace-nowrap">
            FullStack Web Developer
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-4 mt-6 text-6xl font-bold text-white max-w-[600px]"
        >
          <span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              Sujan V
            </span>
          </span>
        </motion.div>

        <div className="flex flex-col gap-4 mt-4">
          <motion.p
            variants={slideInFromLeft(0.8)}
            className="text-lg text-gray-400 max-w-[600px]"
          >
            I&apos;m a Full Stack Software Engineer with experience in Website,
            Mobile, and Software development. Check out my projects and skills.
          </motion.p>

          <motion.a
            variants={slideInFromLeft(1)}
            className="py-2 px-4 button-primary text-white cursor-pointer rounded-lg w-fit"
          >
            Learn more
          </motion.a>
        </div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center"
      >
        <Image
          src="/hero-bg.svg"
          alt="work icons"
          height={650}
          width={650}
          draggable={false}
          className="select-none"
        />


      </motion.div>
    </motion.div>
  );
};
