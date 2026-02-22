"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";

const links = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "tech", label: "Tech Stack" },
    { id: "leadership", label: "Leadership" },
    { id: "contact", label: "Contact" },
];

interface NavbarProps {
    activeSection: string;
    onNavigate: (id: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);

    // Prevent scrolling when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    const handleNav = (id: string) => {
        onNavigate(id);
        setIsOpen(false);
    };

    return (
        <>
            {/* Desktop Navbar & Mobile Toggle */}
            <nav className="fixed top-6 right-6 lg:top-6 lg:left-1/2 lg:right-auto lg:-translate-x-1/2 z-[60] flex items-center">
                {/* Mobile Toggle Button */}
                <button
                    className="lg:hidden p-3 rounded-full bg-glass border border-glass-border backdrop-blur-md text-foreground shadow-lg active:scale-95 transition-all outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Menu"
                >
                    <motion.div
                        initial={false}
                        animate={{ rotate: isOpen ? 90 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </motion.div>
                </button>

                {/* Desktop Navigation Links */}
                <div className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-glass border border-glass-border backdrop-blur-md">
                    {links.map((link) => {
                        const isActive = activeSection === link.id;
                        return (
                            <button
                                key={link.id}
                                onClick={() => handleNav(link.id)}
                                className={cn(
                                    "relative px-4 py-2 text-sm font-medium transition-colors rounded-full",
                                    isActive ? "text-background" : "text-foreground/70 hover:text-foreground"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="desktop-indicator"
                                        className="absolute inset-0 bg-accent rounded-full -z-10 shadow-[0_0_15px_rgba(0,240,255,0.5)]"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{link.label}</span>
                            </button>
                        );
                    })}
                </div>
            </nav>

            {/* Mobile Fullscreen Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
                        exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-50 bg-background/90 lg:hidden flex flex-col items-center justify-center"
                    >
                        <div className="flex flex-col items-center gap-6 w-full px-6">
                            {links.map((link, i) => {
                                const isActive = activeSection === link.id;
                                return (
                                    <motion.button
                                        key={link.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 + 0.1 }}
                                        onClick={() => handleNav(link.id)}
                                        className={cn(
                                            "relative text-3xl font-bold tracking-tight py-2 w-full text-center transition-colors",
                                            isActive ? "text-accent" : "text-foreground/70 hover:text-foreground"
                                        )}
                                    >
                                        {link.label}
                                        {isActive && (
                                            <motion.div
                                                layoutId="mobile-indicator"
                                                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-accent rounded-full shadow-[0_0_10px_rgba(0,240,255,0.8)]"
                                            />
                                        )}
                                    </motion.button>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
