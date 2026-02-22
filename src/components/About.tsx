import { motion } from 'framer-motion';
import { Code, Terminal } from 'lucide-react';
import aboutMeImg from '../assets/about_me.png';

const About = () => {
    return (
        <section id="about" className="py-20 bg-surface relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                            <div className="absolute inset-0 bg-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"></div>

                            <img
                                src={aboutMeImg}
                                alt="Coding Workspace"
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 -z-10 rounded-2xl blur-2xl"></div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-semibold text-white mb-6">Passionate Developer & Lifelong Learner</h3>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            I am a passionate developer specialized in frontend and backend technologies. I believe in writing clean code and creating intuitive user experiences. I'm a lifelong learner constantly exploring AI and the latest framework trends.
                        </p>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            My journey in tech has been driven by curiosity and a desire to solve complex problems. Whether it's optimizing performance or designing a pixel-perfect UI, I strive for excellence in every line of code.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="glass p-4 rounded-lg flex items-start gap-4 hover:bg-white/5 transition-colors">
                                <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
                                    <Code size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Clean Code</h4>
                                    <p className="text-sm text-gray-500">Readable, maintainable, and efficient solutions.</p>
                                </div>
                            </div>
                            <div className="glass p-4 rounded-lg flex items-start gap-4 hover:bg-white/5 transition-colors">
                                <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                                    <Terminal size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Problem Solver</h4>
                                    <p className="text-sm text-gray-500">Not afraid to debug for hours to find the solution.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
