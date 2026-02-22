import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const Experience = () => {
    const education = [
        {
            degree: "Bachelor’s degree in Computer Engineering",
            institution: "A.D. Patel Institute of Technology",
            period: "2020 - 2024",
            description: "Built a strong foundation in computer science principles, algorithms, and software engineering practices."
        }
    ];

    const work = [
        {
            role: "Frontend Developer Intern",
            company: "Sarvadhi Solutions Pvt. Ltd.",
            period: "Present",
            description: "Currently contributing to real-world projects, learning modern workflows, and collaborating with cross-functional teams to deliver high-quality software."
        }
    ];

    return (
        <section id="experience" className="py-20 bg-background relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Education & Experience</h2>
                    <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="space-y-12">
                    {/* Education Section */}
                    <div className="relative">
                        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-500 to-purple-500 transform -translate-x-1/2"></div>

                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className={`flex flex-col md:flex-row gap-8 mb-12 relative ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-background border-4 border-cyan-500 rounded-full transform -translate-x-1/2 mt-1.5 z-10"></div>

                                <div className={`md:w-1/2 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                                    <div className="glass-card p-6 rounded-xl relative hover:border-cyan-500/50 transition-colors">
                                        <div className={`flex items-center gap-2 mb-2 text-cyan-400 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                                            <GraduationCap size={18} />
                                            <span className="text-sm font-medium">Education</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                                        <h4 className="text-gray-300 font-medium mb-2">{edu.institution}</h4>
                                        <div className={`text-sm text-gray-500 mb-4 flex items-center gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                                            <Calendar size={14} /> {edu.period}
                                        </div>
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            {edu.description}
                                        </p>
                                    </div>
                                </div>
                                <div className="md:w-1/2"></div>
                            </motion.div>
                        ))}

                        {/* Work Section */}
                        {work.map((job, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 !== 0 ? -50 : 50 }} // Alternating side based on list position continuation
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }} // Delay for staggering
                                viewport={{ once: true }}
                                className={`flex flex-col md:flex-row gap-8 mb-12 relative flex-row-reverse`}
                            >
                                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-background border-4 border-purple-500 rounded-full transform -translate-x-1/2 mt-1.5 z-10"></div>

                                <div className="md:w-1/2 ml-16 md:ml-0 md:pl-12">
                                    <div className="glass-card p-6 rounded-xl relative hover:border-purple-500/50 transition-colors">
                                        <div className="flex items-center gap-2 mb-2 text-purple-400">
                                            <Briefcase size={18} />
                                            <span className="text-sm font-medium">Experience</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-1">{job.role}</h3>
                                        <h4 className="text-gray-300 font-medium mb-2">{job.company}</h4>
                                        <div className="text-sm text-gray-500 mb-4 flex items-center gap-2">
                                            <Calendar size={14} /> {job.period}
                                        </div>
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            {job.description}
                                        </p>
                                    </div>
                                </div>
                                <div className="md:w-1/2 md:pr-12 md:text-right"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
