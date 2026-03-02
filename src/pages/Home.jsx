import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    HiCheckCircle, HiClock, HiAcademicCap,
    HiLightningBolt, HiBookOpen, HiPencil, HiChevronDown,
    HiChevronUp, HiCalendar, HiPhone
} from 'react-icons/hi'
import { courses, resourcesSite, methodology5E, contact } from '../data/content'
import CTAButton from '../components/CTAButton'
import SectionTitle from '../components/SectionTitle'

const benefits = [
    { icon: <HiLightningBolt size={28} />, text: 'Сабакты эффективдүү өткөрүүгө' },
    { icon: <HiAcademicCap size={28} />, text: 'Окуучулардын билим сапатын жогорулатууга' },
    { icon: <HiBookOpen size={28} />, text: 'Мугалимдин методикалык деңгээлин өстүрүүгө' },
    { icon: <HiClock size={28} />, text: 'Убакытты туура пайдаланууга' },
]

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
}

/* ── Expandable course card ── */
function CourseCard({ course, index }) {
    const [expanded, setExpanded] = useState(false)

    return (
        <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden"
        >
            <div className={`p-6 ${course.popular ? 'border-t-4 border-accent' : ''}`}>
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-4xl">{course.icon}</span>
                        <div>
                            <h3 className="text-lg font-bold text-text">{course.title}</h3>
                            {course.popular && (
                                <span className="inline-block bg-accent/10 text-accent text-xs font-bold px-2 py-0.5 rounded-full mt-1">⭐ Популярдуу</span>
                            )}
                        </div>
                    </div>
                    <div className="text-right shrink-0">
                        <span className="text-2xl font-extrabold text-primary">{course.price}</span>
                        <span className="text-xs text-text-secondary block">сом</span>
                    </div>
                </div>

                <p className="mt-3 text-text-secondary text-sm">{course.shortDesc}</p>

                <div className="mt-3 flex flex-wrap gap-2 text-xs text-text-secondary">
                    <span className="bg-bg px-2.5 py-1 rounded-lg">📋 {course.format}</span>
                    {course.startDate && (
                        <span className="bg-bg px-2.5 py-1 rounded-lg flex items-center gap-1">
                            <HiCalendar className="text-primary" size={12} /> {course.startDate}
                        </span>
                    )}
                    {course.time && (
                        <span className="bg-bg px-2.5 py-1 rounded-lg flex items-center gap-1">
                            <HiClock className="text-primary" size={12} /> {course.time}
                        </span>
                    )}
                </div>

                <button
                    onClick={() => setExpanded(!expanded)}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark transition-colors cursor-pointer bg-transparent border-none"
                >
                    {expanded ? <>Жабуу <HiChevronUp size={16} /></> : <>Толугу менен окуу <HiChevronDown size={16} /></>}
                </button>
            </div>

            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="px-6 pb-6 border-t border-gray-100 pt-4">
                            <p className="text-text text-sm leading-relaxed mb-3">{course.fullDesc}</p>
                            {course.salesDate && <p className="text-sm text-accent font-medium mb-3">📢 {course.salesDate}</p>}
                            {course.features && (
                                <div>
                                    <h4 className="font-semibold text-text mb-2 text-sm">Практикумда үйрөнөсүз:</h4>
                                    <ul className="space-y-1.5">
                                        {course.features.map((f, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                                                <HiCheckCircle className="text-success mt-0.5 shrink-0" size={16} />
                                                <span>{f}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            <div className="mt-4">
                                <CTAButton to="contact">Катталуу</CTAButton>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

/* ── Resource list with expand ── */
function ResourceList({ title, items, icon, delay = 0 }) {
    const [expanded, setExpanded] = useState(false)
    const PREVIEW = 4
    const visible = expanded ? items : items.slice(0, PREVIEW)
    const hasMore = items.length > PREVIEW

    return (
        <motion.div {...fadeUp} transition={{ duration: 0.5, delay }} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">{icon}</div>
                <h3 className="text-lg font-bold text-text">{title}</h3>
            </div>
            <ul className="space-y-2">
                {visible.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <HiCheckCircle className="text-success mt-0.5 shrink-0" size={16} />
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
            {hasMore && (
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark transition-colors cursor-pointer bg-transparent border-none"
                >
                    {expanded ? <>Жабуу <HiChevronUp size={14} /></> : <>+{items.length - PREVIEW} дагы <HiChevronDown size={14} /></>}
                </button>
            )}
        </motion.div>
    )
}

/* ── 5E Step card ── */
function StepCard({ step, index }) {
    const [expanded, setExpanded] = useState(false)

    return (
        <motion.div
            initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative"
        >
            {index < 4 && (
                <div className="hidden md:block absolute left-8 top-full w-0.5 h-8 bg-gray-200" />
            )}

            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden">
                <div className="h-1.5" style={{ backgroundColor: step.color }} />
                <div className="p-6">
                    <div className="flex items-center gap-4 mb-3">
                        <div
                            className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-extrabold text-lg shrink-0"
                            style={{ backgroundColor: step.color }}
                        >
                            {step.id}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-text">{step.title}</h3>
                            <p className="text-text-secondary text-sm">{step.subtitle}</p>
                            {step.duration && (
                                <span className="text-xs bg-bg px-2 py-0.5 rounded-full text-text-secondary">{step.duration}</span>
                            )}
                        </div>
                    </div>

                    <p className="text-sm text-text-secondary mb-3">
                        <span className="font-semibold text-text">Максаты: </span>{step.purpose}
                    </p>

                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark transition-colors cursor-pointer bg-transparent border-none"
                    >
                        {expanded ? <>Жабуу <HiChevronUp size={16} /></> : <>Ыкмалар жана мисалдар <HiChevronDown size={16} /></>}
                    </button>

                    <AnimatePresence>
                        {expanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                            >
                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <h4 className="text-sm font-semibold text-text mb-2">Колдонулуучу ыкмалар:</h4>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {step.methods.map((m, i) => (
                                            <span
                                                key={i}
                                                className="text-xs px-3 py-1.5 rounded-lg font-medium"
                                                style={{ backgroundColor: step.color + '15', color: step.color }}
                                            >
                                                {m}
                                            </span>
                                        ))}
                                    </div>
                                    {step.example && (
                                        <div className="bg-bg rounded-xl p-4">
                                            <span className="text-xs font-semibold text-text-secondary block mb-1">Мисал:</span>
                                            <p className="text-sm text-text italic">{step.example}</p>
                                        </div>
                                    )}
                                    {step.note && (
                                        <p className="mt-3 text-xs text-text-secondary italic">💡 {step.note}</p>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    )
}

/* ── Registration steps data ── */
const registrationSteps = [
    { num: 1, icon: '📋', title: 'Курсту тандаңыз', desc: 'Төмөндөгү курстардан өзүңүзгө ылайыктуусун тандаңыз.' },
    { num: 2, icon: '💳', title: 'Төлөм жүргүзүңүз', desc: `Мбанк аркылуу ${contact.phone} (${contact.name}) номерине төлөм жүргүзүңүз.` },
    { num: 3, icon: '📱', title: 'Чекти жибериңиз', desc: `Төлөм чегиңизди ${contact.phone} номерине WhatsApp же телефон аркылуу жибериңиз.` },
    { num: 4, icon: '🎓', title: 'Окууну баштаңыз!', desc: 'Биз сизге кирүү маалыматын жөнөтөбүз. Ийгилик!' },
]

/* ════════════════════════════════════════════════
   HOME — SINGLE PAGE
   ════════════════════════════════════════════════ */
export default function Home() {
    const [showTeacherBenefits, setShowTeacherBenefits] = useState(false)

    const whatsappNumber = contact.phone.replace(/^0/, '996')
    const whatsappBase = `https://wa.me/${whatsappNumber}`
    const makeWhatsAppLink = (courseName) => {
        const text = encodeURIComponent(`Саламатсызбы! Мен "${courseName}" курсуна катталгым келет.`)
        return `${whatsappBase}?text=${text}`
    }

    return (
        <div>
            {/* ───── HERO ───── */}
            <section id="hero" className="relative bg-gradient-to-br from-primary via-primary-dark to-primary overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                            <span className="text-accent">Про Мугалим</span>
                            <span className="text-xl md:text-2xl font-medium text-white/90 block mt-3">
                                Кыргыз тили мугалимдери үчүн заманбап платформа
                            </span>
                        </h1>
                        <p className="mt-5 text-base text-white/80 max-w-2xl mx-auto">
                            Убакытты үнөмдөгөн, сапаттуу жана даяр методикалык материалдарды сунуш кылган бирдиктүү онлайн платформа.
                        </p>
                        <div className="mt-7 flex flex-col sm:flex-row gap-4 justify-center">
                            <CTAButton to="contact">Катталуу</CTAButton>
                            <button
                                onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
                                className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-sm border-2 border-white/40 text-white hover:bg-white/10 transition-all cursor-pointer bg-transparent"
                            >
                                Курстарды көрүү ↓
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ───── BENEFITS ───── */}
            <section className="py-14 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionTitle subtitle="Биздин платформа мугалимдерге чоң мүмкүнчүлүк түзөт">
                        Эмне үчүн <span className="text-primary">Про Мугалим</span>?
                    </SectionTitle>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {benefits.map((b, i) => (
                            <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-bg rounded-2xl p-5 text-center hover:shadow-lg transition-shadow">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">{b.icon}</div>
                                <p className="font-semibold text-text text-sm">{b.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───── COURSES ───── */}
            <section id="courses" className="py-14 scroll-mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionTitle subtitle="Ар бир мугалим жана бүтүрүүчү үчүн ылайыктуу курс">
                        Биздин <span className="text-accent">курстар</span>
                    </SectionTitle>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {courses.map((course, i) => (
                            <CourseCard key={course.id} course={course} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ───── RESOURCES ───── */}
            <section id="resources" className="py-14 bg-white scroll-mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionTitle subtitle={resourcesSite.description}>
                        Мугалимдер үчүн <span className="text-accent">ресурстар</span>
                    </SectionTitle>

                    <motion.div {...fadeUp} className="text-center mb-8">
                        <div className="inline-flex items-center gap-3 bg-accent/10 rounded-2xl px-6 py-3">
                            <span className="text-3xl font-extrabold text-primary">{resourcesSite.price}</span>
                            <div className="text-left">
                                <span className="text-sm text-text-secondary block">сом</span>
                                <span className="text-xs text-text-secondary">4 чейрекке толук</span>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
                        <ResourceList title={resourcesSite.kyrgyzLanguage.title} items={resourcesSite.kyrgyzLanguage.items} icon={<HiPencil size={20} />} delay={0} />
                        <ResourceList title={resourcesSite.kyrgyzLiterature.title} items={resourcesSite.kyrgyzLiterature.items} icon={<HiBookOpen size={20} />} delay={0.1} />
                    </div>

                    <div className="flex flex-wrap gap-3 justify-center">
                        {resourcesSite.platformBenefits.map((b, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 bg-primary/5 text-text text-sm px-4 py-2 rounded-xl">
                                <HiCheckCircle className="text-success" size={16} /> {b}
                            </span>
                        ))}
                    </div>

                    <div className="text-center mt-6">
                        <CTAButton to="contact">Ресурстарга кирүү</CTAButton>
                    </div>
                </div>
            </section>

            {/* ───── 5E METHODOLOGY ───── */}
            <section id="methodology" className="py-14 scroll-mt-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionTitle subtitle={methodology5E.intro}>
                        <span className="text-primary">5E</span> Модели
                    </SectionTitle>

                    <div className="space-y-8 mb-12">
                        {methodology5E.steps.map((step, i) => (
                            <StepCard key={step.id} step={step} index={i} />
                        ))}
                    </div>

                    {/* Advantages */}
                    <motion.div {...fadeUp} className="bg-white rounded-2xl shadow-md p-8 mb-8">
                        <h3 className="text-2xl font-bold text-text mb-4">5E моделинин артыкчылыктары</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {methodology5E.advantages.map((a, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <HiCheckCircle className="text-success shrink-0" />
                                    <span className="text-sm text-text">{a}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Teacher benefits */}
                    <motion.div {...fadeUp} className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-8 text-white">
                        <h3 className="text-2xl font-bold mb-2">Мугалим үчүн бул модель</h3>
                        <p className="text-white/70 text-sm mb-1">{methodology5E.summary}</p>

                        <button
                            onClick={() => setShowTeacherBenefits(!showTeacherBenefits)}
                            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-white transition-colors cursor-pointer bg-transparent border-none"
                        >
                            {showTeacherBenefits ? <>Жабуу <HiChevronUp size={16} /></> : <>Толугураак <HiChevronDown size={16} /></>}
                        </button>

                        <AnimatePresence>
                            {showTeacherBenefits && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                >
                                    <div className="mt-4 space-y-2">
                                        {methodology5E.teacherBenefits.map((b, i) => (
                                            <div key={i} className="flex items-center gap-2">
                                                <HiCheckCircle className="text-accent shrink-0" />
                                                <span className="text-sm text-white/90">{b}</span>
                                            </div>
                                        ))}
                                        <p className="text-white/80 text-sm mt-3">жардам берет.</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* ───── PRICING TABLE ───── */}
            <section id="pricing" className="py-14 bg-white scroll-mt-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionTitle subtitle="Ар бир продуктунун баасы жана форматы">
                        Баалар <span className="text-accent">таблицасы</span>
                    </SectionTitle>
                    <motion.div {...fadeUp} className="overflow-x-auto">
                        <table className="w-full bg-bg rounded-2xl overflow-hidden shadow-md text-sm">
                            <thead>
                                <tr className="bg-primary text-white">
                                    <th className="text-left px-5 py-3 font-semibold">Продукт</th>
                                    <th className="text-center px-5 py-3 font-semibold">Баасы</th>
                                    <th className="text-center px-5 py-3 font-semibold">Формат</th>
                                </tr>
                            </thead>
                            <tbody>
                                {courses.map((c, i) => (
                                    <tr key={c.id} className={`${i % 2 === 0 ? 'bg-white' : 'bg-bg'} hover:bg-primary/5 transition-colors`}>
                                        <td className="px-5 py-3 font-medium"><span className="mr-1.5">{c.icon}</span>{c.title}</td>
                                        <td className="px-5 py-3 text-center font-bold text-primary">{c.price} сом</td>
                                        <td className="px-5 py-3 text-center text-text-secondary">{c.format}</td>
                                    </tr>
                                ))}
                                <tr className="bg-white hover:bg-primary/5 transition-colors">
                                    <td className="px-5 py-3 font-medium">📚 Ресурстар сайты</td>
                                    <td className="px-5 py-3 text-center font-bold text-primary">{resourcesSite.price} сом</td>
                                    <td className="px-5 py-3 text-center text-text-secondary">Онлайн платформа</td>
                                </tr>
                            </tbody>
                        </table>
                    </motion.div>
                    <div className="text-center mt-6">
                        <CTAButton to="contact">Азыр катталуу</CTAButton>
                    </div>
                </div>
            </section>

            {/* ───── CONTACT / REGISTRATION ───── */}
            <section id="contact" className="py-16 md:py-20 scroll-mt-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionTitle subtitle="3 кадам менен курска катталыңыз — оңой жана ыңгайлуу">
                        Кантип <span className="text-accent">катталуу</span> керек?
                    </SectionTitle>

                    {/* How it works — steps */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
                        {registrationSteps.map((s, i) => (
                            <motion.div
                                key={s.num}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                                className="bg-white rounded-2xl shadow-md p-6 text-center relative"
                            >
                                <span className="text-4xl block mb-3">{s.icon}</span>
                                <span className="absolute top-3 left-3 w-7 h-7 rounded-full bg-primary text-white font-bold text-xs flex items-center justify-center">
                                    {s.num}
                                </span>
                                <h4 className="font-bold text-text mb-1">{s.title}</h4>
                                <p className="text-sm text-text-secondary">{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Payment info & quick contact */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="space-y-6"
                        >
                            {/* Payment card */}
                            <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 text-white">
                                <h3 className="text-2xl font-bold mb-6">Төлөм маалыматы</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                                            <HiPhone className="text-accent" size={24} />
                                        </div>
                                        <div>
                                            <p className="text-white/60 text-sm">Телефон / Мбанк</p>
                                            <p className="font-bold text-lg">{contact.phone}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                                            <span className="text-xl">💳</span>
                                        </div>
                                        <div>
                                            <p className="text-white/60 text-sm">Төлөм ыкмасы</p>
                                            <p className="font-bold">{contact.paymentMethod}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                                            <span className="text-xl">👤</span>
                                        </div>
                                        <div>
                                            <p className="text-white/60 text-sm">Алуучу</p>
                                            <p className="font-bold">{contact.name}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-6 p-4 bg-white/10 rounded-xl">
                                    <p className="text-sm text-white/80">
                                        📌 Төлөм жүргүзгөндөн кийин чекти {contact.phone} номерине жибериңиз.
                                    </p>
                                </div>
                            </div>

                            {/* Quick contact */}
                            <div className="bg-accent/10 rounded-2xl p-6">
                                <h4 className="font-bold text-text mb-2">📞 Тез байланыш</h4>
                                <p className="text-sm text-text-secondary mb-4">
                                    Суроолоруңуз болсо, биз менен байланышыңыз — жардам берүүгө даярбыз!
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <a
                                        href={`tel:+${whatsappNumber}`}
                                        className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold text-sm px-5 py-3 rounded-xl transition-all no-underline"
                                    >
                                        <HiPhone size={18} /> Чалуу
                                    </a>
                                    <a
                                        href={whatsappBase}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe57] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-all no-underline"
                                    >
                                        💬 WhatsApp жазуу
                                    </a>
                                </div>
                            </div>
                        </motion.div>

                        {/* Course quick-pick cards */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="space-y-4"
                        >
                            <h3 className="text-xl font-bold text-text mb-2">Курсту тандап, WhatsApp аркылуу катталыңыз</h3>
                            {courses.map((c) => (
                                <a
                                    key={c.id}
                                    href={makeWhatsAppLink(c.title)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-between gap-4 bg-white rounded-2xl shadow-md hover:shadow-xl p-5 transition-all hover:-translate-y-0.5 no-underline group"
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <span className="text-3xl shrink-0">{c.icon}</span>
                                        <div className="min-w-0">
                                            <h4 className="font-bold text-text text-sm group-hover:text-primary transition-colors truncate">
                                                {c.title}
                                            </h4>
                                            <p className="text-xs text-text-secondary truncate">{c.format}</p>
                                        </div>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <span className="text-lg font-extrabold text-primary">{c.price}</span>
                                        <span className="text-xs text-text-secondary block">сом</span>
                                    </div>
                                </a>
                            ))}
                            <p className="text-xs text-text-secondary text-center mt-2">
                                Курсту басканда WhatsApp ачылып, автоматтуу билдирүү жазылат
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ───── CTA BANNER ───── */}
            <section className="py-14 bg-gradient-to-r from-accent to-accent-dark">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <motion.div {...fadeUp}>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">Заманбап мугалим болууга даярсызбы?</h2>
                        <p className="text-white/90 text-lg mb-6">Бүгүн катталып, кесиптик өсүүңүздү баштаңыз!</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <CTAButton to="contact" variant="secondary">Катталуу</CTAButton>
                            <CTAButton to="methodology" variant="outline">
                                <span className="text-white">5E Модели →</span>
                            </CTAButton>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
