import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';

const Hero = () => {
    const typingEffect = "Creative Developer & UI/UX Designer.";

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 100 }
        }
    };

    return (
        <section className="min-h-[80vh] flex flex-col justify-center relative">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-4xl glass-card p-10 md:p-16 relative z-10"
            >
                <motion.p variants={itemVariants} className="text-primary-cyan font-medium text-lg mb-4 tracking-wide uppercase">
                    Hello, my name is
                </motion.p>

                <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
                    Krithi S Kulal.
                </motion.h1>

                <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-bold mb-8 text-white/70">
                    I am a second year <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-cyan to-primary-blue">B.Tech student</span>
                </motion.h2>

                <motion.div variants={itemVariants} className="text-lg text-white/60 mb-10 max-w-2xl leading-relaxed">
                    {typingEffect.split('').map((char, index) => (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 + index * 0.05, duration: 0.1 }}
                        >
                            {char}
                        </motion.span>
                    ))}
                    <br className="mt-2" />
                   Computer and Communication Engineering student exploring web development, UI design, and AI-powered tools.
                </motion.div>

                <motion.div variants={itemVariants} className="flex flex-wrap gap-6 items-center">
                    <a href="#contact" className="group relative px-8 py-4 bg-white text-charcoal-900 font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
                        <span className="relative z-10">Get in Touch</span>
                        <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                        <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-primary-cyan to-primary-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </a>

                    <div className="flex gap-4">
                        <SocialIcon Icon={Github} href="https://github.com" />
                        <SocialIcon Icon={Linkedin} href="https://linkedin.com" />
                        <SocialIcon Icon={Twitter} href="https://twitter.com" />
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

const SocialIcon = ({ Icon, href }) => (
    <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 text-white/70 hover:text-primary-cyan hover:border-primary-cyan hover:bg-white/5 transition-all duration-300"
    >
        <Icon className="w-5 h-5" />
    </a>
);

export default Hero;
