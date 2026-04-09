"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const CERTIFICATIONS = [
    {
        title: "Microsoft Certified: Azure AI Fundamentals",
        provider: "Microsoft",
        date: "Jul 2024",
        link: "https://drive.google.com/file/d/1SOjbKXcNF9y4k9plj7aFImwSuEplh8o-/view",
        category: "AI",
        description:
            "Gained foundational knowledge in AI, Machine Learning, NLP, and Computer Vision using Microsoft Azure services.",
    },
    {
        title: "Google Cloud: Introduction to Generative AI",
        provider: "Google Cloud (Coursera)",
        date: "Feb 2024",
        link: "https://drive.google.com/file/d/14-V4-HKqyMdyCbe85KqRKe0Q19bkY8p6/view",
        category: "AI",
        description:
            "Learned core concepts of Generative AI, LLMs, prompt engineering, and real-world AI applications.",
    },
    {
        title: "SQL (Basic) Certification",
        provider: "HackerRank",
        date: "Sep 2024",
        link: "https://drive.google.com/file/d/1DKVxEZUHfRLVdmzrZNHMJ5ztRAXCCdSk/view",
        category: "Database",
        description:
            "Validated SQL skills including joins, filtering, and real-world database problem-solving.",
    },
    {
        title: "AWS Academy Cloud Architecting",
        provider: "Amazon Web Services",
        date: "Nov 2024",
        link: "https://drive.google.com/file/d/1oDsoKXw-ApnvNxiPr7ARq-zHtGz0Lr5Y/view",
        category: "Cloud",
        description:
            "Understood cloud architecture concepts including EC2, S3, VPC, and scalable system design.",
    },
    {
        title: "AWS Academy Cloud Foundations",
        provider: "Amazon Web Services",
        date: "Sep 2024", 
        link: "https://drive.google.com/file/d/178HZ070bfnhiROKx-djEvehGv0Vg0VMJ/view",
        category: "Cloud",
        description:
            "Learned core cloud concepts including AWS services, pricing, security, and basic architecture principles.",
    },
    {
        title: "Quantum Fundamentals",
        provider: "WISER / Qubitech",
        date: "Feb 2026",
        link: "https://drive.google.com/file/d/1wKrU_kxS-7VljVcyaMdBl56othupZdo-/view",
        category: "Research",
        description:
            "Explored quantum computing basics including qubits, gates, and future computing paradigms.",
    },
    {
        title: "C++ Programming Essentials",
        provider: "Cisco Networking Academy",
        date: "Apr 2024",
        link: "https://drive.google.com/file/d/1KyFHSHiEHe1pio9mX5vtxd54sXHazz_5/view",
        category: "Programming",
        description:
            "Built strong fundamentals in C++ including OOP, memory management, and problem-solving.",
    },
];

const FILTERS = ["All", "AI", "Cloud", "Database", "Programming", "Research"];

export const Certifications = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedCert, setSelectedCert] = useState<any>(null);

    const filtered = CERTIFICATIONS.filter(
        (c) => activeFilter === "All" || c.category === activeFilter
    );

    return (
        <section id="certifications" className="w-full py-20">

            {/* Heading */}
            <h1 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-6">
                My Certifications
            </h1>

            {/* Filters */}
            <div className="flex justify-center gap-4 mb-10 flex-wrap">
                {FILTERS.map((f) => (
                    <button
                        key={f}
                        onClick={() => setActiveFilter(f)}
                        className={`px-4 py-1 rounded-full text-sm border transition ${activeFilter === f
                                ? "bg-purple-500 text-white"
                                : "border-purple-500 text-purple-400"
                            }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-10">
                {filtered.map((cert, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-[rgba(3,0,20,0.6)] border border-[rgba(112,66,248,0.3)] rounded-2xl p-6 backdrop-blur-md hover:shadow-purple-500/20 hover:border-purple-500/40 transition duration-300"
                    >
                        {/* Title */}
                        <h2 className="text-lg font-semibold text-white mb-2">
                            {cert.title}
                        </h2>

                        {/* Provider */}
                        <p className="text-sm text-cyan-400 mb-2">
                            {cert.provider}{" "}
                            <span className="text-gray-400">| {cert.date}</span>
                        </p>

                        {/* Category Badge */}
                        <span
                            className={`
                text-xs px-2 py-1 rounded-full
                ${cert.category === "AI" && "bg-purple-500/20 text-purple-300"}
                ${cert.category === "Cloud" && "bg-blue-500/20 text-blue-300"}
                ${cert.category === "Database" && "bg-green-500/20 text-green-300"}
                ${cert.category === "Programming" && "bg-yellow-500/20 text-yellow-300"}
                ${cert.category === "Research" && "bg-pink-500/20 text-pink-300"}
              `}
                        >
                            {cert.category}
                        </span>

                        {/* Description */}
                        <p className="text-sm text-gray-400 mt-3">
                            {cert.description}
                        </p>

                        {/* Actions */}
                        <div className="mt-4 flex gap-4">
                            <button
                                onClick={() => setSelectedCert(cert)}
                                className="text-sm text-blue-400 hover:underline"
                            >
                                Preview
                            </button>

                            <a
                                href={cert.link}
                                target="_blank"
                                className="text-sm text-green-400 hover:underline"
                            >
                                Open
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal Preview */}
            {selectedCert && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                    <div className="bg-[#0d1117] p-4 rounded-xl w-[95%] md:w-[800px] relative">

                        {/* Close */}
                        <button
                            onClick={() => setSelectedCert(null)}
                            className="absolute top-2 right-3 text-white text-xl"
                        >
                            ✕
                        </button>

                        {/* Title */}
                        <h2 className="text-white mb-3 text-lg">
                            {selectedCert.title}
                        </h2>

                        {/* Preview */}
                        <iframe
                            src={selectedCert.link.replace("/view", "/preview")}
                            className="w-full h-[500px] rounded-lg"
                        />
                    </div>
                </div>
            )}
        </section>
    );
};