import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { cn } from '../utils/cn';

const navLinks = [
    { name: 'О клинике', href: '#about' },
    { name: 'Услуги', href: '#services' },
    { name: 'Врачи', href: '#doctors' },
    { name: 'Отзывы', href: '#testimonials' },
    { name: 'Контакты', href: '#contacts' },
];

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 py-4',
                isScrolled ? 'top-2' : 'top-0'
            )}
        >
            <div
                className={cn(
                    'max-w-7xl mx-auto flex items-center justify-between transition-all duration-300 h-16 md:h-20 px-6 md:px-10',
                    isScrolled
                        ? 'glass-card rounded-full bg-white/80'
                        : 'bg-transparent'
                )}
            >
                <a href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-medical-600 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform shadow-lg shadow-medical-600/20">
                        <span className="font-bold text-xl">I</span>
                    </div>
                    <span className="text-xl font-bold text-slate-900 tracking-tight">Doctor</span>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-slate-600 hover:text-medical-600 font-medium transition-colors text-sm"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                <div className="hidden lg:flex items-center gap-6">
                    <a href="tel:+77029728726" className="flex items-center gap-2 text-slate-700 hover:text-medical-600 transition-colors font-semibold">
                        <Phone className="w-4 h-4" />
                        +7 (702) 972-87-26
                    </a>
                    <Button size="sm" onClick={() => setIsModalOpen(true)}>Записаться</Button>
                </div>

                {/* Mobile menu button */}
                <button
                    className="lg:hidden p-2 text-slate-600"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-24 left-4 right-4 glass-card p-6 lg:hidden"
                    >
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-slate-700 font-medium text-lg border-b border-slate-100 pb-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="pt-4 flex flex-col gap-4">
                                <a href="tel:+77029728726" className="flex items-center gap-3 text-slate-700 font-semibold">
                                    <Phone className="w-5 h-5 text-medical-600" />
                                    +7 (702) 972-87-26
                                </a>
                                <Button className="w-full" onClick={() => { setIsMenuOpen(false); setIsModalOpen(true); }}>
                                    Записаться на прием
                                </Button>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </header>
    );
};
