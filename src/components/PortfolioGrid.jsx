import React from 'react';
import ProjectCard from './ProjectCard';
import { motion } from 'framer-motion';

const MOCK_PROJECTS = [
    {
        title: "On-Device Agentic System for Intelligent Battery Optimization",
        description:
            "Developed a prototype on-device agentic system to optimize battery usage based on contextual and usage patterns. Built a Flask-based backend for model inference and system communication during a hackathon under strict time constraints.",
        techStack: [
            "Python",
            "Flask",
            "Machine Learning",
            "REST APIs",
            "System Optimization",
            "Git"
        ],
        imageUrl:
            "https://images.unsplash.com/photo-1581093588401-22d3e4c4f4b0?q=80&w=800&auto=format&fit=crop",
        githubLink: "https://github.com",
        liveDemoLink: null
    },
    {
        title: "Computer Vision using Remote Sensing",
        description:
            "Implemented deep learning-based computer vision pipelines on remote sensing data to extract spatial features from satellite imagery, focusing on image classification and pattern recognition.",
        techStack: [
            "Python",
            "PyTorch",
            "Computer Vision",
            "Remote Sensing",
            "OpenCV",
            "Deep Learning"
        ],
        imageUrl:
            "https://images.unsplash.com/photo-1508615039623-a25605d2b022?q=80&w=800&auto=format&fit=crop",
        githubLink: "https://github.com",
        liveDemoLink: null
    },
    {
        title: "Credit Card Fraud Detection",
        description:
            "Built a supervised machine learning model to detect fraudulent credit card transactions from highly imbalanced datasets, optimizing recall and F1-score to minimize false negatives.",
        techStack: [
            "Python",
            "Scikit-learn",
            "Machine Learning",
            "Pandas",
            "NumPy",
            "Imbalanced Data"
        ],
        imageUrl:
            "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=800&auto=format&fit=crop",
        githubLink: "https://github.com",
        liveDemoLink: null
    },
    {
        title: "Hate Speech Detection (NLP)",
        description:
            "Developed an NLP-based text classification system to identify hate speech using TF-IDF vectorization and supervised learning models, comparing multiple classifiers for robustness and accuracy.",
        techStack: [
            "Python",
            "NLP",
            "TF-IDF",
            "Scikit-learn",
            "Text Classification"
        ],
        imageUrl:
            "https://images.unsplash.com/photo-1526378722484-cc5cdd6c84d5?q=80&w=800&auto=format&fit=crop",
        githubLink: "https://github.com",
        liveDemoLink: null
    },
    {
        title: "News Article Classification",
        description:
            "Designed a multi-class machine learning model to categorize news articles into predefined classes using feature extraction and supervised classification techniques.",
        techStack: [
            "Python",
            "Machine Learning",
            "NLP",
            "Scikit-learn",
            "Text Analytics"
        ],
        imageUrl:
            "https://images.unsplash.com/photo-1581092160607-ee67e90b1e1c?q=80&w=800&auto=format&fit=crop",
        githubLink: "https://github.com",
        liveDemoLink: null
    },
    {
        title: "Air Quality Index (AQI) Analysis",
        description:
            "Analyzed real-world AQI datasets to identify pollution trends and patterns through data cleaning, statistical analysis, and visualization.",
        techStack: [
            "Python",
            "Pandas",
            "Matplotlib",
            "Seaborn",
            "Data Analysis",
            "Visualization"
        ],
        imageUrl:
            "https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=800&auto=format&fit=crop",
        githubLink: "https://github.com",
        liveDemoLink: null
    }
];

const PortfolioGrid = () => {
    return (
        <section id="work" className="scroll-mt-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-12"
            >
                <span className="text-primary-cyan uppercase tracking-widest text-sm font-bold block mb-2">
                    Selected Works
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                    Featured Projects
                </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {MOCK_PROJECTS.map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                ))}
            </div>

            <div className="mt-16 text-center">
                <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block px-8 py-4 border border-white/20 rounded-full text-white hover:bg-white/5 hover:border-primary-cyan transition-colors duration-300"
                >
                    View Full Archive
                </a>
            </div>
        </section>
    );
};

export default PortfolioGrid;