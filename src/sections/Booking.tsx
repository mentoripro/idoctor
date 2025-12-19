import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';
import { Calendar, User, Phone, ClipboardList } from 'lucide-react';

export const Booking = () => {
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // Logic for form submission
        alert('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
    };

    return (
        <section id="booking" className="py-24 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-medical-50/50 -z-10" />

            <div className="section-container">
                <div className="max-w-4xl mx-auto">
                    <SectionHeader
                        title="Записаться на прием"
                        subtitle="Запись онлайн"
                        description="Заполните форму ниже, и наши администраторы свяжутся с вами в течение 15 минут для подтверждения времени записи."
                    />

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <GlassCard className="p-8 md:p-12">
                            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 ml-1">Ваше имя</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                        <input
                                            required
                                            type="text"
                                            placeholder="Иван Иванов"
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-medical-500 focus:border-transparent outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 ml-1">Телефон</label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                        <input
                                            required
                                            type="tel"
                                            placeholder="+7 (___) ___-__-__"
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-medical-500 focus:border-transparent outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 ml-1">Выберите услугу</label>
                                    <div className="relative">
                                        <ClipboardList className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                        <select className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-medical-500 focus:border-transparent outline-none transition-all appearance-none cursor-pointer">
                                            <option>Терапия</option>
                                            <option>Кардиология</option>
                                            <option>Неврология</option>
                                            <option>Педиатрия</option>
                                            <option>Лабораторные анализы</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 ml-1">Желаемая дата</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                        <input
                                            required
                                            type="date"
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-medical-500 focus:border-transparent outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="md:col-span-2 pt-4">
                                    <Button size="lg" className="w-full shadow-xl shadow-medical-600/30">
                                        Подтвердить запись
                                    </Button>
                                    <p className="text-center text-xs text-slate-400 mt-6">
                                        Нажимая на кнопку, вы соглашаетесь с Политикой конфиденциальности и Офертой.
                                    </p>
                                </div>
                            </form>
                        </GlassCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
