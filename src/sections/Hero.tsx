import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { ArrowRight, Activity, ShieldCheck, UserCheck } from 'lucide-react';

export const Hero = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    return (
        <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-medical-100/50 rounded-l-[100px] -z-10 hidden lg:block" />
            <div className="absolute top-20 right-20 w-64 h-64 bg-medical-300/20 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-medical-200/20 rounded-full blur-3xl -z-10" />

            <div className="section-container grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-flex items-center gap-2 bg-medical-100 text-medical-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                        <Activity className="w-4 h-4" />
                        Ваше здоровье — наш приоритет
                    </span>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
                        Современная <span className="text-medical-600">медицина</span>, которой можно доверять
                    </h1>
                    <p className="text-xl text-slate-600 mb-8 max-w-lg">
                        В клинике I-Doctor мы объединяем передовые технологии и многолетний опыт ведущих специалистов для заботы о вашем здоровье.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button size="lg" className="gap-2" onClick={() => setIsModalOpen(true)}>
                            Записаться на прием
                            <ArrowRight className="w-5 h-5" />
                        </Button>
                        <Button variant="secondary" size="lg" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
                            Наши услуги
                        </Button>
                    </div>

                    <div className="mt-12 flex items-center gap-8 border-t border-slate-200 pt-8">
                        <div className="flex items-center gap-3">
                            <div className="bg-medical-100 p-2 rounded-lg">
                                <ShieldCheck className="w-6 h-6 text-medical-600" />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">100%</p>
                                <p className="text-sm text-slate-500">Безопасно</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="bg-medical-100 p-2 rounded-lg">
                                <UserCheck className="w-6 h-6 text-medical-600" />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">50+</p>
                                <p className="text-sm text-slate-500">Специалистов</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=2070&auto=format&fit=crop"
                            alt="Doctor"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                    {/* Decorative clinical element */}
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-6 -left-6 z-20 glass-card p-6 flex items-center gap-4 max-w-[240px]"
                    >
                        <div className="w-12 h-12 bg-medical-500 rounded-full flex items-center justify-center text-white shrink-0">
                            <Activity className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Качество</p>
                            <p className="text-sm font-bold text-slate-900 uppercase">Премиум сервис</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </section>
    );
};
