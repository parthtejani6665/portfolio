import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';
import { Link } from 'react-scroll';

const Footer = () => {
    return (
        <footer className="bg-surface py-8 border-t border-white/10 relative">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-gray-400 text-sm">
                    © {new Date().getFullYear()} Parth Tejani. All rights reserved.
                </div>

                <div className="flex items-center gap-6">
                    <a href="https://github.com/parthtejani6665" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <Github size={20} />
                    </a>
                    <a href="https://www.linkedin.com/in/parth-tejani-55a1a6257/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <Twitter size={20} />
                    </a>
                </div>

                <Link
                    to="home"
                    smooth={true}
                    duration={500}
                    className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-cyan-500 hover:bg-cyan-400 text-white p-2 rounded-full cursor-pointer transition-colors shadow-lg shadow-cyan-500/20"
                >
                    <ArrowUp size={20} />
                </Link>
            </div>
        </footer>
    );
};

export default Footer;
