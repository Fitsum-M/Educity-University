import React, { useState, useEffect } from "react";
import { Link } from "react-scroll"; // Recommended for smooth scrolling
import logo_png from '../assets/logo.png';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // This list now uses IDs to match your sections
    const navLinks = [
        { name: 'Home', id: 'hero' },
        { name: 'Programs', id: 'programs' },
        { name: 'Campus', id: 'campus' },
        { name: 'About Us', id: 'about' },
        { name: 'Testimonials', id: 'testimonials' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 md:px-16 lg:px-24 transition-all duration-500 z-50 
            ${isScrolled ? "bg-blue-600 shadow-md py-3" : "bg-transparent py-5"}`}>

            <img src={logo_png} alt="Logo" className="w-32 md:w-40 object-contain cursor-pointer" />
            <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link, i) => (
                    <Link
                        key={i}
                        to={link.id}
                        smooth={true}
                        duration={500}
                        offset={-70} 
                        className="cursor-pointer text-white font-medium hover:text-gray-200 transition-all"
                    >
                        {link.name}
                    </Link>
                ))}
                
                <Link to="contact" smooth={true} duration={500} offset={-70}>
                    <button className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-all">
                        Contact Us
                    </button>
                </Link>
            </div>
            <div className="md:hidden flex items-center">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
                    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isMenuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            <div className={`fixed top-0 left-0 w-full h-screen bg-blue-700 flex flex-col items-center justify-center gap-8 text-xl font-semibold text-white transition-transform duration-500 z-[60] ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <button className="absolute top-6 right-6" onClick={() => setIsMenuOpen(false)}>
                    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {navLinks.map((link, i) => (
                    <Link 
                        key={i} 
                        to={link.id} 
                        smooth={true} 
                        onClick={() => setIsMenuOpen(false)}
                        className="cursor-pointer"
                    >
                        {link.name}
                    </Link>
                ))}

                <Link to="contact" smooth={true} onClick={() => setIsMenuOpen(false)}>
                    <button className="bg-white text-blue-600 px-8 py-3 rounded-full">
                        Contact Us
                    </button>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;