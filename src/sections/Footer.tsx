


export const Footer = () => {
    return (
        <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
            <div className="section-container">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-2">
                        <a href="/" className="flex items-center gap-2 mb-6">
                            <div className="w-10 h-10 bg-medical-600 rounded-xl flex items-center justify-center text-white">
                                <span className="font-bold text-xl">I</span>
                            </div>
                            <span className="text-xl font-bold text-slate-900 tracking-tight">Doctor</span>
                        </a>
                        <p className="text-slate-500 max-w-sm mb-6 leading-relaxed">
                            Ваш надежный партнер в мире здоровья. Мы заботимся о вас, используя лучшие достижения современной медицины и технологий.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-wider">Навигация</h4>
                        <ul className="space-y-4">
                            {['О клинике', 'Услуги', 'Врачи', 'Цены', 'Контакты'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-slate-500 hover:text-medical-600 transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-wider">Юридическая инфо</h4>
                        <ul className="space-y-4">
                            {['Политика конфиденциальности', 'Пользовательское соглашение', 'Лицензии', 'Оферта'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-slate-500 hover:text-medical-600 transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
                    <p>© {new Date().getFullYear()} I-Doctor Medical Clinic. Все права защищены.</p>
                    <p>Разработчик: <a href="https://aibek-32f39.web.app/" target="_blank" rel="noopener noreferrer" className="text-medical-600 font-medium hover:underline">Aibek.dev</a></p>
                </div>
            </div>
        </footer>
    );
};
