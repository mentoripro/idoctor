import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from './Button';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const Modal = ({ isOpen, onClose }: ModalProps) => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [phone, setPhone] = useState('+7 (');

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.startsWith('7')) value = value.slice(1);

        // Max length for 10 digits + prefix '7' is 11, so we take 10 digits
        value = value.slice(0, 10);

        let formatted = '+7 (';
        if (value.length > 0) formatted += value.slice(0, 3);
        if (value.length >= 3) formatted += ') ' + value.slice(3, 6);
        if (value.length >= 6) formatted += '-' + value.slice(6, 8);
        if (value.length >= 8) formatted += '-' + value.slice(8, 10);

        // If user deleted everything back to prefix, keep prefix
        if (value.length === 0) formatted = '+7 (';

        setPhone(formatted);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        // Reset after 3 seconds and close
        setTimeout(() => {
            setIsSubmitted(false);
            setPhone('+7 (');
            onClose();
        }, 3000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
                    >
                        {/* Modal Content */}
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-2xl p-8 w-full max-w-md relative shadow-2xl"
                        >
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            {isSubmitted ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Спасибо!</h3>
                                    <p className="text-slate-600">Мы свяжемся с вами в ближайшее время.</p>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-2 text-center">Запись на прием</h3>
                                    <p className="text-slate-500 text-center mb-6">Оставьте свои данные, и мы перезвоним вам для уточнения деталей.</p>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                                                Ваше имя
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-600 focus:ring-4 focus:ring-medical-50 outline-none transition-all"
                                                placeholder="Иван Иванов"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
                                                Номер телефона
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                required
                                                value={phone}
                                                onChange={handlePhoneChange}
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-600 focus:ring-4 focus:ring-medical-50 outline-none transition-all"
                                                placeholder="+7 (___) ___-__-__"
                                            />
                                        </div>
                                        <Button className="w-full mt-2" size="lg">
                                            Отправить заявку
                                        </Button>
                                    </form>
                                </>
                            )}
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
