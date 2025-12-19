import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { Stethoscope, HeartPulse, Brain, Bone, Thermometer, Microscope } from 'lucide-react';
import { cn } from '../utils/cn';

const services = [
    {
        icon: HeartPulse,
        title: 'Кардиология',
        description: 'Комплексная диагностика и лечение заболеваний сердечно-сосудистой системы.',
        color: 'bg-rose-100 text-rose-600',
    },
    {
        icon: Stethoscope,
        title: 'Терапия',
        description: 'Общая медицинская практика, профилактика и ведение хронических заболеваний.',
        color: 'bg-blue-100 text-blue-600',
    },
    {
        icon: Brain,
        title: 'Неврология',
        description: 'Лечение заболеваний центральной и периферической нервной системы.',
        color: 'bg-purple-100 text-purple-600',
    },
    {
        icon: Bone,
        title: 'Травматология',
        description: 'Консервативное и оперативное лечение патологий опорно-двигательного аппарата.',
        color: 'bg-orange-100 text-orange-600',
    },
    {
        icon: Thermometer,
        title: 'Педиатрия',
        description: 'Забота о здоровье самых маленьких пациентов с рождения до 18 лет.',
        color: 'bg-teal-100 text-teal-600',
    },
    {
        icon: Microscope,
        title: 'Лаборатория',
        description: 'Более 2000 видов анализов с максимально быстрой выдачей результатов.',
        color: 'bg-medical-100 text-medical-600',
    },
];

export const Services = () => {
    return (
        <section id="services" className="bg-slate-50/50 py-24">
            <div className="section-container">
                <SectionHeader
                    title="Наши медицинские направления"
                    subtitle="Наши услуги"
                    description="Широкий спектр медицинских услуг для всей семьи. Мы используем только проверенные методики и современное оборудование."
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            <GlassCard className="h-full group hover:bg-white transition-all duration-300">
                                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110", service.color)}>
                                    <service.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                                <p className="text-slate-500 mb-6 leading-relaxed">{service.description}</p>
                                <a
                                    href="#booking"
                                    className="inline-flex items-center gap-2 text-medical-600 font-semibold text-sm hover:gap-3 transition-all"
                                >
                                    Узнать больше
                                    <span className="text-lg">→</span>
                                </a>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
