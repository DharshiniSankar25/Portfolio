export default function SkillGroup({ title, items }) {
  return (
    <div className="card p-6">
      <h3 className="mb-4 font-semibold">{title}</h3>
      <ul className="flex flex-wrap gap-2">{items.map((s) => <li key={s} className="tag text-sm">{s}</li>)}</ul>
    </div>
  )
}
