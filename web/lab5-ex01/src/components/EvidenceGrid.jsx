import { deriveArchive, pageSizes } from '../state/archive.js'
import EvidenceCard from './EvidenceCard.jsx'
import Pagination from './Pagination.jsx'
import './archive.css'

function Filter({ label, value, choices, onChange }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Tất cả</option>
        {choices.map((choice) => <option key={choice}>{choice}</option>)}
      </select>
    </label>
  )
}

export default function EvidenceGrid({ state, dispatch }) {
  const { items, page, pageCount, total, size } = deriveArchive(state)
  const players = [...new Set(state.evidenceList.map(({ player }) => player))].sort()
  const tags = [...new Set(state.evidenceList.map(({ tag }) => tag))].sort()

  function change(type, payload) {
    dispatch({ type, payload })
  }

  return (
    <div className="archive">
      <div className="archive-filters">
        <Filter label="Người chơi" value={state.playerFilter} choices={players}
          onChange={(value) => change('SET_PLAYER_FILTER', value)} />
        <Filter label="Nhãn" value={state.filterTag} choices={tags}
          onChange={(value) => change('SET_FILTER_TAG', value)} />
        <label>
          Mục mỗi trang
          <select value={size} onChange={(event) => change('SET_PAGE_SIZE', Number(event.target.value))}>
            {pageSizes.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <p role="status">{total === 0 ? 'Không có bằng chứng phù hợp.' : `${total} mục · Trang ${page}/${pageCount}`}</p>
      {items.length > 0 && (
        <ul className="archive-grid">
          {items.map((record) => <li key={record._id}><EvidenceCard record={record} /></li>)}
        </ul>
      )}
      <Pagination page={page} pageCount={pageCount} onPageChange={(value) => change('SET_PAGE', value)} />
    </div>
  )
}
