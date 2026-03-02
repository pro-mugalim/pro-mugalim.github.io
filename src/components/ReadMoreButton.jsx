import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronDown, HiChevronUp } from 'react-icons/hi'

export default function ReadMoreButton({ children, previewLines = 3 }) {
    const [expanded, setExpanded] = useState(false)

    return (
        <div>
            <AnimatePresence initial={false}>
                {expanded && (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        {children}
                    </motion.div>
                )}
            </AnimatePresence>
            <button
                onClick={() => setExpanded(!expanded)}
                className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark transition-colors cursor-pointer bg-transparent border-none"
            >
                {expanded ? (
                    <>
                        Жабуу <HiChevronUp size={16} />
                    </>
                ) : (
                    <>
                        Толугу менен окуу <HiChevronDown size={16} />
                    </>
                )}
            </button>
        </div>
    )
}
