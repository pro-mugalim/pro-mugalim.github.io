export default function CTAButton({ to, children, variant = 'primary', className = '' }) {
    const base = 'inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer'
    const variants = {
        primary: 'bg-accent hover:bg-accent-dark text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 border-none',
        secondary: 'bg-primary hover:bg-primary-dark text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 border-none',
        outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white bg-transparent',
    }

    const handleClick = () => {
        if (to) {
            document.getElementById(to)?.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <button onClick={handleClick} className={`${base} ${variants[variant]} ${className}`}>
            {children}
        </button>
    )
}
