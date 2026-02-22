"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";

interface Props {
    id: string;
}

export default function Contact({ id }: Props) {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, integrate with Formspree, Resend, or a custom API
        alert("Message sent successfully! (Demo)");
    };

    return (
        <section id={id} className="w-full lg:w-screen min-h-screen shrink-0 snap-start overflow-y-auto relative flex flex-col justify-center p-6 lg:p-24 pb-24">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,240,255,0.05)_0%,_transparent_50%)] pointer-events-none" />

            <div className="max-w-6xl mx-auto w-full z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 flex items-center gap-4"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                        Let's Collaborate
                    </h2>
                    <div className="h-px bg-accent/30 flex-1" />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        className="space-y-8"
                    >
                        <h3 className="text-2xl text-foreground/80 font-light leading-relaxed">
                            Open for opportunities. If you're looking to build something amazing, drop me a message.
                        </h3>

                        <div className="space-y-6">
                            <a
                                href="mailto:vishaljangid1226@gmail.com"
                                className="flex items-center gap-4 p-4 rounded-2xl bg-glass border border-glass-border hover:border-accent/40 hover:bg-glass/80 transition-all group w-fit pr-10"
                            >
                                <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:scale-110 transition-transform">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-sm text-foreground/50 mb-1">Email Me</div>
                                    <div className="font-medium text-foreground group-hover:text-accent transition-colors">vishaljangid1226@gmail.com</div>
                                </div>
                            </a>

                            <div className="flex gap-4">
                                <a
                                    href="https://linkedin.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-4 rounded-2xl bg-glass border border-glass-border hover:border-accent/40 hover:bg-glass/80 transition-all group"
                                    aria-label="LinkedIn"
                                >
                                    <div className="text-foreground/70 group-hover:text-accent group-hover:scale-110 transition-all">
                                        <Linkedin className="w-6 h-6" />
                                    </div>
                                </a>

                                <a
                                    href="https://github.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-4 rounded-2xl bg-glass border border-glass-border hover:border-accent/40 hover:bg-glass/80 transition-all group"
                                    aria-label="GitHub"
                                >
                                    <div className="text-foreground/70 group-hover:text-foreground group-hover:scale-110 transition-all">
                                        <Github className="w-6 h-6" />
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div className="pt-8 text-foreground/40 text-sm">
                            <p>© 2026 Vishal Jangid. All rights reserved.</p>
                            <p className="mt-1">Designed with precision. Built with passion.</p>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ delay: 0.2 }}
                        onSubmit={handleSubmit}
                        className="bg-glass border border-glass-border rounded-3xl p-8 backdrop-blur-md relative overflow-hidden group/form shadow-2xl"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-purple-600/5 opacity-50 pointer-events-none" />

                        <div className="relative z-10 space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-foreground/70 pl-2">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    placeholder="John Doe"
                                    className="w-full bg-background/50 border border-glass-border border-b-2 border-b-glass-border rounded-xl px-4 py-3 text-foreground placeholder-foreground/30 focus:outline-none focus:border-glass-border focus:border-b-accent transition-colors"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-foreground/70 pl-2">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    placeholder="john@example.com"
                                    className="w-full bg-background/50 border border-glass-border border-b-2 border-b-glass-border rounded-xl px-4 py-3 text-foreground placeholder-foreground/30 focus:outline-none focus:border-glass-border focus:border-b-accent transition-colors"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-foreground/70 pl-2">Message</label>
                                <textarea
                                    id="message"
                                    required
                                    rows={4}
                                    placeholder="Tell me about your project..."
                                    className="w-full bg-background/50 border border-glass-border border-b-2 border-b-glass-border rounded-xl px-4 py-3 text-foreground placeholder-foreground/30 focus:outline-none focus:border-glass-border focus:border-b-accent transition-colors resize-none"
                                />
                            </div>

                            <MagneticButton
                                type="submit"
                                className="w-full py-4 bg-accent text-background font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-accent-hover transition-colors overflow-hidden group"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </span>
                            </MagneticButton>
                        </div>
                    </motion.form>

                </div>
            </div>
        </section>
    );
}
