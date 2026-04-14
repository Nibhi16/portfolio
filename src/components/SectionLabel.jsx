function SectionLabel({ children, className = '' }) {
  return (
    <p
      className={`mb-4 inline-flex rounded-full border border-ink/20 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-ink/70 ${className}`}
    >
      {children}
    </p>
  )
}

export default SectionLabel
