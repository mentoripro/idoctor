import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { Award, Users, CheckCircle2, Clock } from 'lucide-react';
import { cn } from '../utils/cn';

const benefits = [
    {
        icon: Award,
        title: '15+ лет опыта',
        description: 'Более десятилетия успешной практики и тысячи довольных пациентов.',
    },
    {
        icon: Users,
        title: 'Команда профи',
        description: 'Врачи высшей категории, постоянно повышающие квалификацию.',
    },
    {
        icon: CheckCircle2,
        title: 'Технологии',
        description: 'Современное оборудование мировых стандартов для точной диагностики.',
    },
    {
        icon: Clock,
        title: 'Без очередей',
        description: 'Точная запись и комфортное время ожидания в уютной обстановке.',
    },
];

const images = [
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1453&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1470&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1632&auto=format&fit=crop',
    'https://vecher.kz/uploads/images/2022/05/image_750x_6284c2debfc33.jpg',
];

export const About = () => {
    return (
        <section id="about" className="section-container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={cn(
                                "rounded-3xl overflow-hidden shadow-lg",
                                index % 2 === 1 ? "mt-8" : "mb-8"
                            )}
                        >
                            <img src={img} alt="Clinic" className="w-full h-48 md:h-64 object-cover" />
                        </motion.div>
                    ))}
                </div>

                <div className="order-1 lg:order-2">
                    <SectionHeader
                        title="Передовые технологии для вашего здоровья"
                        subtitle="О нашей клинике"
                        centered={false}
                        description="I-Doctor — это не просто медицинский центр, это место, где здоровье каждого пациента рассматривается как высшая ценность. Мы стремимся сделать качественную медицину доступной и комфортной."
                    />

                    <div className="grid sm:grid-cols-2 gap-6 mt-12">
                        {benefits.map((benefit, index) => (
                            <GlassCard key={index} delay={index * 0.1} className="p-6">
                                <div className="bg-medical-100 w-12 h-12 rounded-2xl flex items-center justify-center text-medical-600 mb-4">
                                    <benefit.icon className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2">{benefit.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{benefit.description}</p>
                            </GlassCard>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
