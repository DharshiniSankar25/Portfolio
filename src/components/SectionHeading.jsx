export default function SectionHeading({ title, subtitle }) {
  return (
    <header className="mb-10">
      <h2 className="font-serif text-4xl sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-xl">{subtitle}</p>}
    </header>
  )
}
