export default function EvidenceCard({ record }) {
  return (
    <article className="archive-card">
      <h3>{record.title}</h3>
      <p>{record.player} · {record.tag}</p>
      <p>{record.tournamentStage} · {record.fps} fps</p>
      <p>{record.description}</p>
    </article>
  )
}
