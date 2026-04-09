"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { codeToHtml } from "shiki";

const code = `"use client";

import * as React from "react";

type DeveloperProfileProps = {
  name: string;
  role: string;
  techStack: string[];
  interests: string[];
};

const SujanProfile: DeveloperProfileProps = {
  name: "Sujan Vishnumolakala",
  role: "Full Stack Software Engineer",
  techStack: [
    "Next.js","React","Tailwind CSS","Node.js",
    "MongoDB","Java","Spring Boot","Pyhton"
  ],
  interests: [
    "AI & Machine Learning","Web Development","System Design",
    "Open Source","Problem Solving"
  ],
};

export default function AboutMe() {
  return (
    <section id="about-me">
      <h1>Hello, I’m {SujanProfile.name}</h1>
      <p>I'm a passionate {SujanProfile.role}.</p>
      <p>Tech Stack: {SujanProfile.techStack.join(", ")}</p>
      <p>Interests: {SujanProfile.interests.join(", ")}</p>
    </section>
  );
}`;

export const Contact = () => {
  const [html, setHtml] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const load = async () => {
      const out = await codeToHtml(code, {
        lang: "ts",
        theme: "github-dark",
      });
      setHtml(out);
    };
    load();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (sent) {
      const timer = setTimeout(() => {
        setSent(false);
      }, 2000); 

      return () => clearTimeout(timer);
    }
  }, [sent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const data = new FormData(form);

    const res = await fetch("https://formspree.io/f/mqakwvnd", {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    });

    if (res.ok) {
      setSent(true);
      form.reset();
    }
  };;

  return (
    <section
      id="contact"
      className="w-full flex flex-col md:flex-row items-stretch justify-center gap-10 py-20"
    >
      {/* LEFT - Code Card */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="w-[90%] md:w-[650px] rounded-xl overflow-hidden border border-[#30363d] bg-[#0d1117] shadow-lg"
      >
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-2 bg-[#161b22]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full" />
            <span className="w-3 h-3 bg-yellow-400 rounded-full" />
            <span className="w-3 h-3 bg-green-500 rounded-full" />
            <span className="text-xs text-gray-400 ml-2">
              About-Me.tsx
            </span>
          </div>

          <button
            onClick={handleCopy}
            className="text-xs text-gray-400 hover:text-white transition"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        {/* Code */}
        <div
          className="text-sm overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </motion.div>

      {/* RIGHT - Contact Form */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="w-[90%] md:w-[400px] h-full bg-[rgba(3,0,20,0.6)] backdrop-blur-md border border-[rgba(112,66,248,0.3)] rounded-2xl p-6 shadow-lg"
      >
        <h2 className="text-xl font-semibold text-purple-400 mb-4">
          Contact Me
        </h2>

        {sent && (
          <p className="text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-4">
            Thank you! I will get back to you soon.
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4">
          <input type="hidden" name="_next" value="" />
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="bg-[#1a1a2e] text-white p-3 rounded-md outline-none border border-transparent focus:border-purple-500"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="bg-[#1a1a2e] text-white p-3 rounded-md outline-none border border-transparent focus:border-purple-500"
            required
          />

          <textarea
            placeholder="Your Message"
            name="message"
            rows={4}
            className="bg-[#1a1a2e] text-white p-3 rounded-md outline-none border border-transparent focus:border-purple-500"
            required
          />

          <button
            type="submit"
            className="py-2 px-6 button-primary text-center text-white cursor-pointer rounded-lg w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-cyan-500 hover:to-purple-500 transition-all"
          >
            Send Message
          </button>
        </form>
      </motion.div>
    </section>
  );
};