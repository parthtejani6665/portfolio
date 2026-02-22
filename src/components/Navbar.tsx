import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-scroll';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', to: 'home' },
        { name: 'About', to: 'about' },
        { name: 'Skills', to: 'skills' },
        { name: 'Projects', to: 'projects' },
        { name: 'Experience', to: 'experience' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4 shadow-lg' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link
                    to="home"
                    smooth={true}
                    duration={500}
                    className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent cursor-pointer"
                >
                    Parth Tejani
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8 items-center">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            smooth={true}
                            duration={500}
                            offset={-70}
                            className="text-gray-300 hover:text-cyan-400 transition-colors cursor-pointer text-sm font-medium tracking-wide uppercase"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a href="https://github.com/parthtejani" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <Github size={20} />
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white focus:outline-none">
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full glass border-t border-gray-800">
                    <div className="flex flex-col items-center py-6 space-y-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                smooth={true}
                                duration={500}
                                offset={-70}
                                onClick={() => setIsOpen(false)}
                                className="text-gray-300 hover:text-cyan-400 text-lg font-medium cursor-pointer"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex space-x-6 pt-4 border-t border-gray-700 w-1/2 justify-center">
                            <a href="#" className="text-gray-400 hover:text-white"><Github size={24} /></a>
                            <a href="#" className="text-gray-400 hover:text-white"><Linkedin size={24} /></a>
                            <a href="#" className="text-gray-400 hover:text-white"><Twitter size={24} /></a>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
