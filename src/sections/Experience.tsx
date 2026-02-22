"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface Props {
    id: string;
}

const experiences = [
    {
        id: 1,
        role: "Web Head",
        company: "Roborashtra",
        date: "Jan 2022 – Mar 2024",
        desc: [
            "Designed and developed gaming registration website",
            "Used Next.js & Tailwind CSS",
            "Increased user engagement by 20%",
            "Managed technical architecture for national-level robotics event"
        ],
        link: "https://roborashtra.com"
    },
    {
        id: 2,
        role: "ITSA Technical Head",
        company: "PCCOER",
        date: "2022 – Present",
        desc: [
            "Led technology initiatives",
            "Improved workflow efficiency by 15%",
            "Managed multiple event tech infrastructures"
        ]
    },
    {
        id: 3,
        role: "Intern",
        company: "Curiosity4u",
        date: "Past",
        desc: [
            "Built company website",
            "Streamlined startup workflow",
            "Integrated AI chatbot solutions"
        ],
        link: "https://curiosity4u.in"
    }
];

export default function Experience({ id }: Props) {
    return (
        <section id={id} className="w-full lg:w-screen min-h-screen shrink-0 snap-start overflow-y-auto relative flex flex-col justify-center p-6 lg:p-24 pb-24">
            <div className="max-w-7xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 flex items-center gap-4"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                        Experience
                    </h2>
                    <div className="h-px bg-accent/30 flex-1" />
                </motion.div>

                {/* Timeline Container */}
                <div className="relative">
                    {/* Connecting Line Desktop */}
                    <div className="hidden lg:block absolute top-[15px] left-0 right-0 h-px bg-glass-border z-0" />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative z-10">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="relative pl-8 lg:pl-0"
                            >
                                {/* Mobile Line */}
                                <div className="lg:hidden absolute left-[15px] top-[40px] bottom-[-48px] w-px bg-glass-border last:bottom-0 z-0" />

                                {/* Node Dot */}
                                <div className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-[11px] lg:top-[-4px] w-8 h-8 rounded-full bg-background border-2 border-accent flex items-center justify-center z-10 shadow-[0_0_10px_rgba(0,240,255,0.3)]">
                                    <div className="w-2 h-2 rounded-full bg-accent" />
                                </div>

                                {/* Card */}
                                <div className="mt-8 lg:mt-12 bg-glass border border-glass-border rounded-2xl p-6 hover:border-accent/30 transition-colors group">
                                    <div className="text-accent text-sm font-medium mb-1 tracking-wider">{exp.date}</div>
                                    <h3 className="text-xl font-bold text-foreground mb-1">{exp.role}</h3>
                                    <div className="text-foreground/60 text-sm mb-4">@ {exp.company}</div>

                                    <ul className="space-y-2 mb-6 text-foreground/80 text-sm">
                                        {exp.desc.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-accent mt-1">▹</span>
                                                <span className="leading-relaxed">{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {exp.link && (
                                        <a
                                            href={exp.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-accent transition-colors font-medium border-b border-transparent hover:border-accent pb-0.5"
                                        >
                                            Visit {exp.link.replace("https://", "")}
                                            <ExternalLink className="w-3 h-3" />
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
