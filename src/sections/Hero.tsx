"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Particles from "@/components/Particles";
import MagneticButton from "@/components/MagneticButton";

interface Props {
    id: string;
}

const roles = [
    "Full Stack Developer",
    "MERN Stack Specialist",
    "Next.js Enthusiast",
    "Technical Lead"
];

export default function Hero({ id }: Props) {
    const [textIndex, setTextIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    // Typewriter effect logic
    useEffect(() => {
        const timeout = setTimeout(() => {
            const currentRole = roles[textIndex];

            if (!isDeleting) {
                setDisplayText(currentRole.substring(0, displayText.length + 1));
                if (displayText === currentRole) {
                    setTimeout(() => setIsDeleting(true), 1500);
                }
            } else {
                setDisplayText(currentRole.substring(0, displayText.length - 1));
                if (displayText === "") {
                    setIsDeleting(false);
                    setTextIndex((prev) => (prev + 1) % roles.length);
                }
            }
        }, isDeleting ? 50 : 100);

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, textIndex]);

    return (
        <section id={id} className="w-full lg:w-screen h-screen shrink-0 snap-start overflow-y-auto relative flex flex-col items-center justify-center pt-20">
            <Particles />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,240,255,0.15)_0%,_transparent_50%)] z-0 pointer-events-none" />

            <div className="z-10 flex flex-col items-center text-center px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="text-accent font-medium tracking-widest uppercase text-sm mb-4 block">
                        Welcome to my digital space
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 text-foreground drop-shadow-2xl">
                        Vishal Jangid
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="h-12 flex items-center mb-10 text-xl md:text-3xl text-foreground/80 font-light"
                >
                    <span>{displayText}</span>
                    <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        className="inline-block w-[2px] h-8 bg-accent ml-1"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.5, type: "spring", bounce: 0.4 }}
                >
                    <MagneticButton
                        className="group relative px-8 py-4 bg-glass border border-glass-border hover:border-accent/50 rounded-full font-medium transition-colors overflow-hidden"
                        onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                    >
                        <div className="absolute inset-0 bg-accent/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                        <span className="relative z-10 text-foreground group-hover:text-accent transition-colors duration-300">
                            View Work
                        </span>
                    </MagneticButton>
                </motion.div>
            </div>
        </section>
    );
}
