export default function Pagination({ page, pageCount, onPageChange }) {
  if (pageCount < 2) return null
  return (
    <nav className="archive-pages" aria-label="Phân trang bằng chứng">
      <button type="button" disabled={page === 1} onClick={() => onPageChange(1)}>Đầu</button>
      <button type="button" disabled={page === 1} onClick={() => onPageChange(page - 1)}>Trước</button>
      <button type="button" disabled={page === pageCount} onClick={() => onPageChange(page + 1)}>Tiếp</button>
      <button type="button" disabled={page === pageCount} onClick={() => onPageChange(pageCount)}>Cuối</button>
    </nav>
  )
}
