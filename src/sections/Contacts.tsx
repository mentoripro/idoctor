import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const contactInfo = [
    {
        icon: MapPin,
        title: 'Адрес',
        details: 'г. Алматы, пр. Абая, 150',
        subDetails: 'БЦ "Достык", 4 этаж',
    },
    {
        icon: Phone,
        title: 'Телефон',
        details: '+7 (702) 972-87-26',
        subDetails: '+7 (702) 972-55-43',
    },
    {
        icon: Mail,
        title: 'Email',
        details: 'info@i-doctor.kz',
        subDetails: 'support@i-doctor.kz',
    },
    {
        icon: Clock,
        title: 'Рабочие часы',
        details: 'Пн-Пт: 08:00 - 20:00',
        subDetails: 'Сб-Вс: 09:00 - 18:00',
    },
];

export const Contacts = () => {
    return (
        <section id="contacts" className="section-container">
            <div className="grid lg:grid-cols-2 gap-16">
                <div>
                    <SectionHeader
                        title="Свяжитесь с нами"
                        subtitle="Контакты"
                        centered={false}
                        description="Мы всегда готовы ответить на ваши вопросы и помочь с выбором подходящего специалиста."
                    />

                    <div className="grid sm:grid-cols-2 gap-8 mt-12">
                        {contactInfo.map((info, index) => (
                            <div key={index} className="flex gap-4">
                                <div className="bg-medical-100 w-12 h-12 rounded-2xl flex items-center justify-center text-medical-600 shrink-0">
                                    <info.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 mb-1">{info.title}</h3>
                                    <p className="text-slate-600 font-medium">{info.details}</p>
                                    <p className="text-slate-400 text-sm">{info.subDetails}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Social networks section removed */}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative h-[500px] rounded-[40px] overflow-hidden shadow-2xl bg-white"
                >
                    {/* Map Placeholder */}
                    <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center text-slate-400 p-12 text-center">
                        <div>
                            <MapPin className="w-16 h-16 mx-auto mb-4 opacity-20" />
                            <p className="text-xl font-bold opacity-30">Интерактивная карта скоро появится</p>
                            <p className="text-slate-500 mt-2 opacity-40">г. Алматы, пр. Абая, 150</p>
                        </div>
                    </div>
                    <iframe
                        title="map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2906.777265163484!2d76.8953!3d43.2351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x388369064c575771%3A0xc3af004245785055!2sAbay%20Ave%20150%2C%20Almaty!5e0!3m2!1sen!2skz!4v1638283838383!5m2!1sen!2skz"
                        className="absolute inset-0 w-full h-full border-0 grayscale opacity-40"
                        loading="lazy"
                    ></iframe>
                </motion.div>
            </div>
        </section>
    );
};
