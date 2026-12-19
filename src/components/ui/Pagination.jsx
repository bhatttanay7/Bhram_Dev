import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import './pagination.css'

export default function Pagination({ page, pageCount, onPageChange, label }) {
  const [jumpValue, setJumpValue] = useState(String(page))

  useEffect(() => setJumpValue(String(page)), [page])
  if (pageCount <= 1) return null

  return <nav className="content-pagination" aria-label={`${label} pagination`}>
    <button type="button" onClick={() => onPageChange(Math.max(1, page - 1))} disabled={page === 1} aria-label="Previous page">
      <ChevronLeft size={15} /> <span>Previous</span>
    </button>
    <div className="content-pagination-pages" aria-label="Page numbers">
      {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => <button
        type="button"
        key={pageNumber}
        className={pageNumber === page ? 'is-current' : ''}
        aria-current={pageNumber === page ? 'page' : undefined}
        aria-label={`Page ${pageNumber}`}
        onClick={() => onPageChange(pageNumber)}
      >{pageNumber}</button>)}
    </div>
    <label className="content-pagination-jump"><span>Go to</span>
      <input aria-label={`Go to ${label} page`} type="text" inputMode="numeric" pattern="[0-9]*" value={jumpValue}
        onChange={(event) => setJumpValue(event.target.value.replace(/\D/g, ''))}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            const nextPage = Number(jumpValue)
            if (nextPage >= 1 && nextPage <= pageCount) onPageChange(nextPage)
          }
        }}
        onBlur={() => {
          const nextPage = Math.min(pageCount, Math.max(1, Number(jumpValue) || page))
          setJumpValue(String(nextPage))
          onPageChange(nextPage)
        }}
      />
      <span>of {pageCount}</span>
    </label>
    <button type="button" onClick={() => onPageChange(Math.min(pageCount, page + 1))} disabled={page === pageCount} aria-label="Next page">
      <span>Next</span> <ChevronRight size={15} />
    </button>
  </nav>
}
