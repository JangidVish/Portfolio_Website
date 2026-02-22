"use client";

import { motion } from "framer-motion";
import { ExternalLink, FolderGit2 } from "lucide-react";

interface Props {
    id: string;
}

const projects = [
    {
        title: "Roborashtra Website",
        desc: "National level robotics event website with gaming registrations, animations, and heavy performance optimization.",
        tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
        link: "https://roborashtra.com"
    },
    {
        title: "Contract Farming App",
        desc: "Secure web platform connecting farmers and buyers directly to facilitate transparent and efficient contract farming.",
        tech: ["MERN Stack", "JWT", "REST API"],
        link: "#"
    },
    {
        title: "AI FIR Assistance",
        desc: "Intelligent tool helping police officers draft accurate FIRs with automatic and relevant legal section suggestions.",
        tech: ["React", "Node.js", "AI Integration"],
        link: "#"
    },
    {
        title: "Face Recognition",
        desc: "Designed AI-based facial recognition concept with strict ethical compliance and robust security protocols for police.",
        tech: ["Python", "OpenCV", "Machine Learning"],
        link: "#"
    },
    {
        title: "Research Paper Tool",
        desc: "Dynamic research paper generator and editor providing real-time formatting assistance. (Current Idea)",
        tech: ["Next.js", "AI Processing"],
        link: "#"
    },
    {
        title: "Browser Security Tool",
        desc: "Extension to detect malicious files and URLs using the VirusTotal API with a real-time sandbox preview feature.",
        tech: ["JavaScript", "Chrome API", "VirusTotal"],
        link: "#"
    }
];

export default function Projects({ id }: Props) {
    return (
        <section id={id} className="w-full lg:w-screen min-h-screen shrink-0 snap-start overflow-y-auto relative flex flex-col justify-center p-6 lg:p-24 pb-24">
            <div className="max-w-7xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 flex items-center gap-4"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                        Featured Projects
                    </h2>
                    <div className="h-px bg-accent/30 flex-1" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative"
                        >
                            <div className="absolute -inset-0.5 bg-gradient-to-br from-accent to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500" />

                            <div className="relative h-full bg-glass border border-glass-border rounded-2xl p-8 flex flex-col backdrop-blur-md hover:border-accent/50 transition-colors">
                                <div className="flex justify-between items-start mb-6">
                                    <FolderGit2 className="w-10 h-10 text-accent" />
                                    {project.link !== "#" && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-foreground/50 hover:text-accent transition-colors"
                                            aria-label="View Project"
                                        >
                                            <ExternalLink className="w-6 h-6" />
                                        </a>
                                    )}
                                </div>

                                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-foreground/70 text-sm leading-relaxed mb-8 flex-grow">
                                    {project.desc}
                                </p>

                                <ul className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((tech, i) => (
                                        <li
                                            key={i}
                                            className="text-xs font-mono text-accent/80 bg-accent/10 px-3 py-1 rounded-full"
                                        >
                                            {tech}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
