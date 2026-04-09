"use client";

import { motion } from "framer-motion";

const experiences = [
       {
        role: "GPT Intern",
        company: "ADP",
        date: "July 2025 - Oct 2025",
        icon: "/adp_logo.png", // put logo in public folder
        points: [
            "Engineered backend services for Web Clocking system using Node.js and Express.",
            "Developed REST APIs for real-time attendance tracking and workforce management.",
            "Optimized database queries to improve performance and reduce response time.",
            "Worked in an agile environment to integrate scalable backend solutions into production.",
        ],
    },
];

export const Experiences = () => {
    return (
        <section id="experience" className="py-20 relative">

            {/* TITLE */}
            <h2 className="text-center text-4xl font-bold text-cyan-400 mb-20">
                My Work Experience
            </h2>

            <div className="relative max-w-6xl mx-auto">

                {/* 🔥 TIMELINE LINE */}
                <div className="absolute left-1/2 top-0 w-[3px] h-full bg-gradient-to-b from-purple-500 via-cyan-500 to-purple-500 transform -translate-x-1/2 z-10 shadow-[0_0_20px_rgba(139,92,246,0.6)]" />

                {/* ITEMS */}
                <div className="flex flex-col gap-20">

                    {experiences.map((exp, index) => {
                        const isLeft = index % 2 === 0;

                        return (
                            <div key={index} className="relative flex items-center w-full">

                                {/* 🔥 LOGO NODE */}
                                <div className="absolute left-1/2 transform -translate-x-1/2 z-30">
                                    <div className="relative w-16 h-16 rounded-full bg-[#0d1117] flex items-center justify-center shadow-[0_0_0_4px_white]">

                                        {/* Glow ring */}
                                        <div className="absolute w-20 h-20 rounded-full border border-purple-500/30 animate-pulse" />

                                        <img
                                            src={exp.icon}
                                            alt={exp.company}
                                            className="w-8 h-8 object-contain"
                                        />
                                    </div>
                                </div>

                                {/* 🔥 CARD */}
                                <motion.div
                                    initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6 }}
                                    className={`relative w-full md:w-[45%] rounded-xl p-6

                  bg-[#1d1836]/80 backdrop-blur-xl
                  border border-purple-500/20

                  shadow-[0_10px_40px_rgba(0,0,0,0.6)]
                  hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]

                  transition-all duration-300

                  ${isLeft ? "mr-auto" : "ml-auto"}
                  `}
                                >

                                    {/* 🔥 ARROW */}
                                    <div
                                        className={`absolute top-6 w-0 h-0 border-y-8 border-y-transparent 
                    ${isLeft
                                                ? "right-[-8px] border-l-[10px] border-l-[#1d1836]"
                                                : "left-[-8px] border-r-[10px] border-r-[#1d1836]"
                                            }`}
                                    />

                                    {/* CONTENT */}
                                    <h3 className="text-xl font-semibold text-white">
                                        {exp.role}
                                    </h3>

                                    <p className="text-cyan-400 text-sm mt-1">
                                        {exp.company}
                                    </p>

                                    <span className="text-gray-400 text-xs">
                                        {exp.date}
                                    </span>

                                    <ul className="mt-4 list-disc ml-5 space-y-2">
                                        {exp.points.map((point, i) => (
                                            <li key={i} className="text-gray-300 text-sm">
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
};