import { useState, useEffect } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { navLinks } from '../data/content'

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('hero')

    // Track visible sections with IntersectionObserver
    useEffect(() => {
        const sectionIds = navLinks.map((l) => l.path)

        const handleIntersect = (entries) => {
            const visible = entries
                .filter((e) => e.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

            if (visible.length > 0) {
                setActiveSection(visible[0].target.id)
            }
        }

        const observer = new IntersectionObserver(handleIntersect, {
            rootMargin: '-80px 0px -40% 0px',
            threshold: 0.1,
        })

        sectionIds.forEach((id) => {
            const el = document.getElementById(id)
            if (el) observer.observe(el)
        })

        return () => observer.disconnect()
    }, [])

    // Reset to hero when scrolled to very top
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY < 100) setActiveSection('hero')
        }
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollTo = (id) => {
        setOpen(false)
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <button
                        onClick={() => scrollTo('hero')}
                        className="flex items-center gap-2 bg-transparent border-none cursor-pointer"
                    >
                        <span className="text-2xl font-extrabold text-primary">Про</span>
                        <span className="text-2xl font-extrabold text-accent">Мугалим</span>
                    </button>

                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <button
                                key={link.path}
                                onClick={() => scrollTo(link.path)}
                                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors border-none cursor-pointer ${activeSection === link.path
                                    ? 'bg-primary text-white'
                                    : 'bg-transparent text-text hover:bg-primary/10 hover:text-primary'
                                    }`}
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    <button
                        className="md:hidden p-2 rounded-lg text-text hover:bg-gray-100 bg-transparent border-none cursor-pointer"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <HiX size={24} /> : <HiMenu size={24} />}
                    </button>
                </div>
            </div>

            {open && (
                <div className="md:hidden bg-white border-t">
                    <div className="px-4 py-3 space-y-1">
                        {navLinks.map((link) => (
                            <button
                                key={link.path}
                                onClick={() => scrollTo(link.path)}
                                className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium border-none cursor-pointer ${activeSection === link.path
                                    ? 'bg-primary text-white'
                                    : 'bg-transparent text-text hover:bg-primary/10'
                                    }`}
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    )
}
