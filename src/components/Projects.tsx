import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import diamondBiddingImg from '../assets/diamond_bidding.png';
import diamondAppImg from '../assets/diamond_app.png';
import societyMaintenanceImg from '../assets/society_maintenance.png';

const projects = [
    {
        title: "Diamond Bidding Webapp",
        description: "A comprehensive platform for diamond trading with real-time bidding, inventory management, and user dashboards.",
        tech: ["React", "TypeScript", "Node.js", "Socket.io"],
        image: diamondBiddingImg,
        github: "#",
        live: "#",
        category: "Full Stack"
    },
    {
        title: "Diamond Application",
        description: "Mobile application for diamond merchants to track live prices and manage portfolio on the go.",
        tech: ["React Native", "Firebase", "Redux"],
        image: diamondAppImg,
        github: "#",
        live: "#",
        category: "Mobile"
    },
    {
        title: "Society Maintenance App",
        description: "An app for managing housing society operations, maintenance payments, and resident communication.",
        tech: ["React Native", "Express", "MongoDB"],
        image: societyMaintenanceImg,
        github: "#",
        live: "#",
        category: "Mobile"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-surface relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
                    <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                        A selection of my recent work in web and mobile development.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div key={index} className="h-[480px] relative"> {/* Fixed height grid cell */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="absolute top-0 left-0 w-full h-full hover:h-auto min-h-[480px] bg-background border border-white/10 shadow-lg hover:shadow-cyan-500/20 rounded-xl overflow-hidden transition-all duration-300 z-10 hover:z-50 flex flex-col group"
                            >
                                {/* Image Container */}
                                <div className="h-48 shrink-0 overflow-hidden relative">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80"></div>

                                    <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                                        <span className="text-xs font-medium text-cyan-400">{project.category}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-1 bg-surface">
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors flex items-center gap-2">
                                        {project.title}
                                        <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </h3>

                                    <div className="relative mb-6">
                                        <p className="text-gray-400 text-sm line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                                            {project.description}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                                        {project.tech.map((tag) => (
                                            <span key={tag} className="px-3 py-1 text-xs font-medium bg-white/5 text-gray-300 rounded-full border border-white/5">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-4 pt-4 border-t border-white/10 mt-auto">
                                        <a
                                            href={project.github}
                                            className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <Github size={16} /> Code
                                        </a>
                                        <a
                                            href={project.live}
                                            className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 text-sm transition-colors ml-auto"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Live Demo <ExternalLink size={16} />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
