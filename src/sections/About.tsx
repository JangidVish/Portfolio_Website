"use client";

import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";

interface Props {
    id: string;
}

export default function About({ id }: Props) {
    return (
        <section id={id} className="w-full lg:w-screen h-screen shrink-0 snap-start overflow-y-auto relative flex items-center justify-center p-6 lg:p-24">
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <div className="flex items-center gap-4">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                            About Me
                        </h2>
                        <div className="h-px bg-accent/30 flex-1 hidden md:block" />
                    </div>

                    <h3 className="text-2xl text-accent font-light">
                        "Engineering scalable digital experiences with modern web technologies."
                    </h3>

                    <div className="space-y-4 text-foreground/70 text-lg leading-relaxed">
                        <p>
                            I am a passionate full stack developer with 1+ year of professional MERN stack experience and extensive Next.js expertise. I specialize in building scalable, animated, and high-performance web applications.
                        </p>
                        <p>
                            I have led technical teams at national-level events and startups, combining leadership with deep technical execution.
                        </p>
                        <p>
                            I love building AI-powered tools, modern web platforms, and solving real-world problems through technology.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative group"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-accent to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />

                    <div className="relative p-8 bg-glass border border-glass-border rounded-2xl backdrop-blur-xl h-full flex flex-col justify-center space-y-6 shadow-2xl">
                        <div className="flex justify-between items-center border-b border-glass-border pb-4">
                            <span className="text-foreground/50 uppercase tracking-widest text-sm">Status</span>
                            <span className="flex items-center gap-2 text-accent">
                                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                Available for work
                            </span>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-foreground/50">Location</span>
                                <span className="font-medium text-foreground">Pune, India</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-foreground/50">Experience</span>
                                <span className="font-medium text-foreground">1+ Years</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-foreground/50">Specialty</span>
                                <span className="font-medium text-foreground text-right w-1/2">MERN & Next.js</span>
                            </div>
                        </div>

                        <button
                            className="mt-6 flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-accent/10 text-accent font-medium hover:bg-accent hover:text-background transition-all duration-300"
                            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                        >
                            Let's Connect <MoveRight className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
