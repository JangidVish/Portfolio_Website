"use client";

import { motion } from "framer-motion";

interface Props {
    id: string;
}

const skills = {
    frontend: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "Shoelace Components"],
    backend: ["Node.js", "Express.js", "MongoDB", "Axios"],
    other: ["Git", "REST APIs", "JWT Authentication", "AI Integration", "Docker basics", "n8n automation", "Supabase basics"]
};

const floatingAnimation = {
    y: ["-5%", "5%"],
    transition: {
        y: {
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
        }
    }
};

export default function TechStack({ id }: Props) {
    return (
        <section id={id} className="w-full lg:w-screen min-h-screen shrink-0 snap-start overflow-y-auto relative flex flex-col justify-center p-6 lg:p-24 pb-24">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(138,43,226,0.1)_0%,_transparent_60%)] pointer-events-none" />

            <div className="max-w-6xl mx-auto w-full z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 flex items-center gap-4"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                        Tech Arsenal
                    </h2>
                    <div className="h-px bg-accent/30 flex-1" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    <div className="space-y-8">
                        <h3 className="text-2xl font-light text-foreground/70 border-b border-glass-border pb-4">
                            Frontend
                        </h3>
                        <div className="flex flex-wrap gap-4">
                            {skills.frontend.map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: index * 0.1,
                                        y: {
                                            duration: 3,
                                            repeat: Infinity,
                                            repeatType: "reverse",
                                            ease: "easeInOut"
                                        }
                                    }}
                                    animate={{ y: ["-5%", "5%"] }}
                                    style={{ animationDelay: `${index * 0.2}s` }}
                                    className="px-6 py-3 bg-glass border border-glass-border rounded-xl shadow-lg backdrop-blur-md text-accent font-medium hover:border-accent transition-colors cursor-default relative group"
                                >
                                    <div className="absolute inset-0 bg-accent/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity rounded-xl z-[-1]" />
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h3 className="text-2xl font-light text-foreground/70 border-b border-glass-border pb-4">
                            Backend
                        </h3>
                        <div className="flex flex-wrap gap-4">
                            {skills.backend.map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    animate={{
                                        y: ["5%", "-5%"],
                                        transition: { duration: 3.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
                                    }}
                                    className="px-6 py-3 bg-glass border border-glass-border rounded-xl shadow-lg backdrop-blur-md text-foreground font-medium hover:text-accent hover:border-accent transition-colors cursor-default relative group"
                                >
                                    <div className="absolute inset-0 bg-accent/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity rounded-xl z-[-1]" />
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h3 className="text-2xl font-light text-foreground/70 border-b border-glass-border pb-4">
                            Tools & Others
                        </h3>
                        <div className="flex flex-wrap gap-4">
                            {skills.other.map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    animate={{
                                        y: ["-3%", "3%"],
                                        transition: { duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
                                    }}
                                    className="px-5 py-2.5 bg-glass border border-glass-border rounded-xl shadow-lg backdrop-blur-md text-foreground/80 text-sm hover:text-accent hover:border-accent transition-colors cursor-default relative group"
                                >
                                    <div className="absolute inset-0 bg-accent/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity rounded-xl z-[-1]" />
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
