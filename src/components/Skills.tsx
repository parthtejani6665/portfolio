import { motion } from 'framer-motion';

const skills = {
    Frontend: [
        { name: 'React', level: 'Expert' },
        { name: 'TypeScript', level: 'Advanced' },
        { name: 'Tailwind CSS', level: 'Expert' },
        { name: 'Redux', level: 'Advanced' },
        // { name: 'Framer Motion', level: 'Intermediate' }
    ],
    Backend: [
        { name: 'Node.js', level: 'Advanced' },
        { name: 'Express', level: 'Advanced' },
        { name: 'MongoDB', level: 'Intermediate' },
        { name: 'REST APIs', level: 'Advanced' },
        // { name: 'GraphQL', level: 'Intermediate' }
    ],
    Tools: [
        { name: 'Git', level: 'Advanced' },
        { name: 'Antigravity', level: 'Expert' },
        { name: 'VS Code', level: 'Expert' },
        // { name: 'Figma', level: 'Intermediate' },
        { name: 'Postman', level: 'Advanced' }
    ]
};

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-background relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-600/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-cyan-500/10 rounded-full blur-[100px]"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Skills</h2>
                    <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full"></div>
                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                        My technical proficiency across the full stack development ecosystem.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {Object.entries(skills).map(([category, items], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="glass-card p-8 rounded-2xl"
                        >
                            <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-2">{category}</h3>
                            <div className="space-y-4">
                                {items.map((skill) => (
                                    <div key={skill.name} className="group">
                                        <div className="flex justify-between mb-1">
                                            <span className="text-gray-300 font-medium group-hover:text-white transition-colors">{skill.name}</span>
                                            <span className="text-xs text-gray-500 group-hover:text-cyan-400 transition-colors">{skill.level}</span>
                                        </div>
                                        <div className="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: '100%' }} // Adjust based on level if needed
                                                transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                                                className={`h-1.5 rounded-full ${category === 'Frontend' ? 'bg-cyan-500' :
                                                    category === 'Backend' ? 'bg-purple-500' : 'bg-pink-500'
                                                    }`}
                                            ></motion.div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
