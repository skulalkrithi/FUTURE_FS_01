import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative rounded-2xl overflow-hidden glass mix-blend-luminosity hover:mix-blend-normal transition-all duration-500 h-[400px]"
        >
            {/* Background Image Project View */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-20"
                style={{ backgroundImage: `url(${project.imageUrl})` }}
            />

            {/* Content Overlay */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/40 to-transparent">
                <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center justify-between mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <div className="flex gap-3">
                            {project.githubLink && (
                                <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-white/70 hover:text-primary-cyan transition-colors">
                                    <Github className="w-6 h-6" />
                                </a>
                            )}
                            {project.liveDemoLink && (
                                <a href={project.liveDemoLink} target="_blank" rel="noreferrer" className="text-white/70 hover:text-primary-cyan transition-colors">
                                    <ExternalLink className="w-6 h-6" />
                                </a>
                            )}
                        </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>

                    <p className="text-white/70 mb-6 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                        {project.description}
                    </p>

                    <ul className="flex flex-wrap gap-2 mt-auto">
                        {project.techStack.map((tech, i) => (
                            <li key={i} className="text-xs font-mono px-3 py-1 rounded-full bg-white/10 text-primary-cyan backdrop-blur-sm border border-white/5">
                                {tech}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
