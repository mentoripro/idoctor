import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { Star, Award } from 'lucide-react';

const doctors = [
    {
        name: 'Др. Азамат Сарсенов',
        specialization: 'Главный врач, Кардиолог',
        experience: '18 лет опыта',
        image: '/azamat.webp',
        rating: 4.9,
    },
    {
        name: 'Др. Айгерим Нургалиева',
        specialization: 'Педиатр высшей категории',
        experience: '12 лет опыта',
        image: '/aigerim.jpg',
        rating: 5.0,
    },
    {
        name: 'Др. Марат Алиев',
        specialization: 'Невролог, Кандидат мед. наук',
        experience: '15 лет опыта',
        image: '/marat.png',
        rating: 4.8,
    },
    {
        name: 'Др. Динара Ахметова',
        specialization: 'Эндокринолог',
        experience: '10 лет опыта',
        image: '/dinara.png',
        rating: 4.9,
    },
];

export const Doctors = () => {
    return (
        <section id="doctors" className="section-container">
            <SectionHeader
                title="Наши ведущие специалисты"
                subtitle="Лучшие врачи"
                description="Команда профессионалов, которые искренне заботятся о вашем благополучии. Каждый врач проходит строгий отбор и регулярную сертификацию."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {doctors.map((doctor, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group"
                    >
                        <GlassCard className="p-0 overflow-hidden border-none shadow-soft hover:shadow-xl transition-shadow duration-500">
                            <div className="relative overflow-hidden h-80">
                                <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-slate-900 text-lg leading-tight">{doctor.name}</h3>
                                    <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2 py-1 rounded-lg text-xs font-bold">
                                        <Star className="w-3 h-3 fill-amber-500" />
                                        {doctor.rating}
                                    </div>
                                </div>
                                <p className="text-medical-600 text-sm font-semibold mb-2">{doctor.specialization}</p>
                                <div className="flex items-center gap-2 text-slate-400 text-xs">
                                    <Award className="w-3 h-3" />
                                    {doctor.experience}
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
