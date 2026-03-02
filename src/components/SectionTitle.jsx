import { motion } from 'framer-motion'

export default function SectionTitle({ children, subtitle, center = true }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`mb-10 ${center ? 'text-center' : ''}`}
        >
            <h2 className="text-3xl md:text-4xl font-extrabold text-text">
                {children}
            </h2>
            {subtitle && (
                <p className="mt-3 text-text-secondary text-lg max-w-2xl mx-auto">
                    {subtitle}
                </p>
            )}
        </motion.div>
    )
}
