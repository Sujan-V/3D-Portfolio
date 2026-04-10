// import { ProjectCard } from "@/components/sub/project-card";
// import { PROJECTS } from "@/constants";

// export const Projects = () => {
//   return (
//     <section
//       id="projects"
//       className="flex flex-col items-center justify-center py-20"
//     >
//       <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
//         My Projects
//       </h1>
//       <div className="h-full w-full flex flex-col md:flex-row gap-10 px-10">
//         {PROJECTS.map((project) => (
//           <ProjectCard
//             key={project.title}
//             src={project.image}
//             title={project.title}
//             description={project.description}
//             link={project.link}
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section id="projects" className="py-24">

      {/* TITLE */}
      <h2 className="text-center text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-16">
        My Projects
      </h2>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-5">

        {PROJECTS.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.5 }}
            className="group relative rounded-2xl overflow-hidden border border-purple-500/20 bg-[#0d1117]/80 backdrop-blur-xl shadow-lg hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] transition"
          >

            {/* IMAGE */}
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
            </div>

            {/* CONTENT */}
            <div className="p-5">

              <h3 className="text-lg font-semibold text-white mb-2">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* LINK */}
              <a
                href={project.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-sm ${project.link
                    ? "text-cyan-400 hover:underline"
                    : "text-gray-500 cursor-not-allowed"
                  }`}
              >
                {project.link ? "View Project →" : "Coming Soon"}
              </a>
            </div>

            {/* GLOW EFFECT */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-purple-500/10 via-transparent to-cyan-500/10 pointer-events-none" />

          </motion.div>
        ))}

      </div>
    </section>
  );
};