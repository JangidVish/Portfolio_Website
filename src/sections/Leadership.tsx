"use client";

import { motion } from "framer-motion";
import { Award, Target, Bot, Zap, Plane, Printer } from "lucide-react";

interface Props {
    id: string;
}

const achievements = [
    { text: "Built 3D printers from scratch", icon: Printer },
    { text: "Autonomous drone (first in college)", icon: Plane },
    { text: "Autonomous obstacle avoidance bot", icon: Bot },
    { text: "Fire extinguisher bot", icon: Zap },
    { text: "Office autonomous robot", icon: Bot },
    { text: "Organized national robotics event attracting IIT participants", icon: Target }
];

export default function Leadership({ id }: Props) {
    return (
        <section id={id} className="w-full lg:w-screen min-h-screen shrink-0 snap-start overflow-y-auto relative flex flex-col justify-center p-6 lg:p-24 pb-24">
            <div className="max-w-6xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 flex items-center gap-4"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                        Leadership & Robotics
                    </h2>
                    <div className="h-px bg-accent/30 flex-1" />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        className="space-y-6"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/40 bg-accent/10 text-accent font-medium mb-2">
                            <Award className="w-4 h-4" /> Ex-co lead & Core Member
                        </div>

                        <h3 className="text-4xl font-bold text-foreground">
                            Robohawk Robotics Club
                        </h3>

                        <p className="text-xl text-foreground/60 italic border-l-2 border-accent pl-4 py-2">
                            "Where Engineering Minds Soar"
                        </p>

                        <p className="text-foreground/80 leading-relaxed max-w-lg">
                            Spearheaded technical leadership and fostered an environment of intense innovation and robust engineering practices. Led multidisciplinary teams to design, architect, and manufacture autonomous robotics solutions.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {achievements.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.02 }}
                                    className="p-5 bg-glass border border-glass-border rounded-xl flex items-start gap-4 hover:border-accent/50 transition-colors group backdrop-blur-sm"
                                >
                                    <div className="p-3 rounded-lg bg-background border border-glass-border group-hover:border-accent/40 group-hover:bg-accent/10 transition-colors text-accent flex-shrink-0">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <p className="text-sm text-foreground/80 group-hover:text-foreground font-medium transition-colors leading-relaxed mt-1">
                                        {item.text}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
}
