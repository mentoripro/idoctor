import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';

const testimonials = [
    {
        name: 'Марина Каспийская',
        date: '12 Декабря 2024',
        text: 'Замечательная клиника! Очень вежливый персонал и профессиональные врачи. Приходила на прием к терапевту, все подробно объяснили и назначили грамотное лечение. Теперь только к вам!',
        avatar: '/marina.jpg',
        rating: 5,
    },
    {
        name: 'Олег Николаев',
        date: '5 Ноября 2024',
        text: 'Современное оборудование и чистота. Проходил комплексное обследование, все анализы сделали быстро, результаты пришли на почту уже на следующий день. Очень удобно!',
        avatar: '/oleg.jpg',
        rating: 5,
    },
    {
        name: 'Анна Васильева',
        date: '20 Октября 2025',
        text: 'Лучший педиатр в городе работает здесь! Мой ребенок перестал бояться врачей после посещения I-Doctor. Спасибо большое за ваше терпение и профессионализм.',
        avatar: '/anna.jpg',
        rating: 4,
    },
];

export const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
    const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section id="testimonials" className="bg-medical-900 py-24 overflow-hidden relative">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-medical-500/10 rounded-full blur-[120px] -z-0" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-medical-400/10 rounded-full blur-[120px] -z-0" />

            <div className="section-container relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <SectionHeader
                            title="Что говорят наши пациенты"
                            subtitle="Отзывы"
                            centered={false}
                            className="mb-8"
                        />
                        <p className="text-slate-300 text-lg mb-10 max-w-md">
                            Мы гордимся тем, что помогаем тысячам людей сохранять и приумножать свое здоровье. Ваше доверие — наша главная мотивация.
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={prev}
                                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-medical-900 transition-all"
                            >
                                <ChevronLeft />
                            </button>
                            <button
                                onClick={next}
                                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-medical-900 transition-all"
                            >
                                <ChevronRight />
                            </button>
                        </div>

                        <div className="mt-12 flex items-center gap-4">
                            <div className="flex -space-x-3">
                                {testimonials.map((t, i) => (
                                    <img key={i} src={t.avatar} className="w-10 h-10 rounded-full border-2 border-medical-900 object-cover" />
                                ))}
                                <div className="w-10 h-10 rounded-full bg-medical-600 border-2 border-medical-900 flex items-center justify-center text-white text-xs font-bold">
                                    +2k
                                </div>
                            </div>
                            <p className="text-sm text-slate-400">Более 2000 положительных отзывов</p>
                        </div>
                    </div>

                    <div className="relative h-[400px]">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 100 }}
                                animate={{
                                    opacity: activeIndex === index ? 1 : 0,
                                    x: activeIndex === index ? 0 : 100,
                                    zIndex: activeIndex === index ? 20 : 0
                                }}
                                transition={{ duration: 0.5 }}
                                className="absolute inset-0"
                            >
                                <GlassCard className="h-full flex flex-col justify-between bg-white/10 backdrop-blur-xl border-white/10">
                                    <div>
                                        <Quote className="w-12 h-12 text-medical-500 mb-6 opacity-50" />
                                        <p className="text-xl text-white italic leading-relaxed">
                                            "{testimonial.text}"
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                        <div className="flex items-center gap-4">
                                            <img src={testimonial.avatar} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover border-2 border-medical-500" />
                                            <div>
                                                <h4 className="font-bold text-white text-lg">{testimonial.name}</h4>
                                                <p className="text-medical-400 text-sm">{testimonial.date}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={cn("w-4 h-4", i < testimonial.rating ? "fill-amber-400 text-amber-400" : "text-white/20")} />
                                            ))}
                                        </div>
                                    </div>
                                </GlassCard>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
