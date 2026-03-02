import { contact, navLinks } from '../data/content'
import { HiPhone } from 'react-icons/hi'

export default function Footer() {
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <footer className="bg-primary-dark text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-extrabold mb-3">
                            <span className="text-white">Про</span>{' '}
                            <span className="text-accent">Мугалим</span>
                        </h3>
                        <p className="text-white/70 text-sm leading-relaxed">
                            Кыргыз тили мугалимдеринин профессионалдык колдоочусу жана жардамчысы.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-semibold mb-3 text-accent">Навигация</h4>
                        <ul className="space-y-2">
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <button
                                        onClick={() => scrollTo(link.path)}
                                        className="text-white/70 hover:text-white text-sm transition-colors cursor-pointer bg-transparent border-none p-0"
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold mb-3 text-accent">Байланыш</h4>
                        <div className="space-y-2 text-sm text-white/70">
                            <div className="flex items-center gap-2">
                                <HiPhone className="text-accent" />
                                <span>{contact.phone}</span>
                            </div>
                            <p>{contact.paymentMethod}: {contact.phone} ({contact.name})</p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm text-white/50">
                    © 2026 Про Мугалим. Бардык укуктар корголгон.
                </div>
            </div>
        </footer>
    )
}
