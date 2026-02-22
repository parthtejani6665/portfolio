import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { ArrowRight, Linkedin, Github, FileText } from "lucide-react";
import { Link } from "react-scroll";

const Hero = () => {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background pt-20"
        >
            {/* Animated Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] right-[10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[10%] w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[100px]" />
                <div className="absolute top-[40%] left-[40%] w-[300px] h-[300px] bg-pink-500/20 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">

                {/* LEFT TEXT */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block px-3 py-1 mb-4 border border-cyan-500/30 rounded-full bg-cyan-500/10">
                        <span className="text-cyan-400 text-sm">Available for work</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                        Hi, I'm <br />
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                            Parth Tejani
                        </span>
                    </h1>

                    {/* FIXED TYPE ANIMATION */}
                    <div className="text-xl md:text-2xl text-gray-300 mb-8 h-[60px]">
                        I am a{" "}
                        <TypeAnimation
                            sequence={[
                                "Frontend Developer",
                                1500,
                                "Backend Developer",
                                1500,
                                "React Specialist",
                                1500,
                                "React Native Developer",
                                1500,
                                "Tech Enthusiast",
                                1500,
                                "FullStack Developer",
                                1500,
                            ]}
                            wrapper="span"
                            className="font-semibold text-cyan-400"
                            repeat={Infinity}
                        />
                    </div>

                    <p className="text-gray-400 mb-10 max-w-lg">
                        Passionate about building seamless web and mobile experiences.
                        Specialized in React, TypeScript, Node, Express, and React Native.
                    </p>

                    <div className="flex gap-4">
                        <Link
                            to="projects"
                            smooth
                            duration={500}
                            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white flex items-center gap-2 cursor-pointer"
                        >
                            View Work <ArrowRight size={18} />
                        </Link>

                        <a
                            href="#contact"
                            className="px-8 py-3 border border-white/20 rounded-full text-white"
                        >
                            Contact Me
                        </a>
                    </div>

                    <div className="flex gap-6 mt-10 text-gray-400">
                        <a href="https://github.com/parthtejani6665" target="_blank">
                            <Github size={24} />
                        </a>
                        <a href="https://www.linkedin.com/in/parth-tejani-55a1a6257/" target="_blank">
                            <Linkedin size={24} />
                        </a>
                        <a href="#" target="_blank">
                            <FileText size={24} />
                        </a>
                    </div>
                </motion.div>

                {/* RIGHT IMAGE */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative hidden md:flex justify-center"
                >
                    <div className="relative w-[400px] h-[500px]">
                        {/* Background Blob for Image */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 rounded-[2rem] transform rotate-6 border border-white/10 backdrop-blur-sm z-0"></div>

                        {/* Main Image Container */}
                        <div className="absolute inset-0 bg-surface/50 rounded-[2rem] border border-white/10 backdrop-blur-md z-10 overflow-hidden flex items-end justify-center shadow-2xl">
                            <img
                                src="https://via.placeholder.com/400x500"
                                alt="Parth"
                                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-20"></div>
                        </div>

                        {/* Floating Badges */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -right-8 top-20 glass p-3 rounded-lg z-30 shadow-lg border-l-4 border-cyan-400 flex items-center gap-3 pr-6"
                        >
                            <div className="bg-cyan-500/20 p-2 rounded-md">
                                <span className="text-2xl">⚛️</span>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium">Specialist</p>
                                <p className="text-white font-bold">React & Node</p>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -left-12 bottom-32 glass p-3 rounded-lg z-30 shadow-lg border-l-4 border-purple-500 flex items-center gap-3 pr-6"
                        >
                            <div className="bg-purple-500/20 p-2 rounded-md">
                                <span className="text-2xl">🚀</span>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium">Experience</p>
                                <p className="text-white font-bold">Fresher</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;