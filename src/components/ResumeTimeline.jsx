import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const EXPERIENCE_DATA = [
    {
        id: 1,
        title: "B.Tech in Computer & Communication Engineering",
        company: "Manipal Institute of Technology, Manipal",
        date: "2024 – 2028",
        description: "Undergraduate coursework in computer systems, data-centric computing, and communication technologies, with growing focus on data analysis, machine learning, and software development.",
        type: "education"
    },
    {
        id: 2,
        title: "The Data Alchemists, MIT Manipal",
        company: "Management Committee Member",
        date: "2025 – Present",
        description: "Core member of a student-led data community focused on data science, machine learning, AI, analytics, and big data. Contribute to technical discussions, knowledge-sharing initiatives, and community-driven data projects.",
        type: "work"
    },
    {
        id: 3,
        title: "Lean In, MIT Manipal",
        company: "Management Committee Member",
        date: "2025 – Present",
        description: "Part of the founding Manipal chapter of Lean In, contributing to initiatives that build a supportive peer community and promote leadership, collaboration, and empowerment among women.",
        type: "work"
    }
];

const TimelineItem = ({ item, index }) => {
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`mb-12 flex justify-between items-center w-full ${isEven ? 'flex-row-reverse left-timeline' : 'right-timeline'}`}
        >
            <div className="order-1 w-5/12"></div>

            {/* Center timeline dot with icon */}
            <div className="z-20 flex items-center order-1 outline outline-4 outline-charcoal-900 bg-gradient-to-br from-primary-cyan to-primary-blue shadow-xl w-12 h-12 rounded-full absolute left-1/2 -translate-x-1/2">
                <h1 className="mx-auto font-semibold text-lg text-white">
                    {item.type === 'work' ? <Briefcase className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
                </h1>
            </div>

            <div className="order-1 glass-card p-6 w-5/12 shadow-xl hover:scale-[1.02] transition-transform duration-300 relative group">
                <div className={`absolute top-6 w-0 h-0 border-y-8 border-y-transparent ${isEven ? 'border-r-8 border-r-white/10 -left-2' : 'border-l-8 border-l-white/10 -right-2'}`}></div>

                <div className="flex items-center gap-2 text-primary-cyan text-sm font-semibold mb-1">
                    <Calendar className="w-4 h-4" />
                    <span>{item.date}</span>
                </div>

                <h3 className="font-bold text-xl text-white mb-1 group-hover:text-primary-cyan transition-colors">{item.title}</h3>
                <h4 className="text-white/60 text-sm font-medium mb-4">{item.company}</h4>
                <p className="text-sm leading-relaxed text-white/70">
                    {item.description}
                </p>
            </div>
        </motion.div>
    );
};

const ResumeTimeline = () => {
    return (
        <section id="resume" className="scroll-mt-24 pt-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center mb-20"
            >
                <span className="text-primary-cyan uppercase tracking-widest text-sm font-bold block mb-2">My Journey</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white">Experience & Education</h2>
            </motion.div>

            <div className="container mx-auto px-4 py-8 relative">
                {/* The vertical timeline line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>

                <div className="relative wrap overflow-hidden p-10 h-full">
                    {EXPERIENCE_DATA.map((item, index) => (
                        <TimelineItem key={item.id} item={item} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ResumeTimeline;
