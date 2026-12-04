export const pageSizes = [3, 6, 9]

export function deriveArchive({ evidenceList, filterTag, playerFilter, currentPage, pageSize }) {
  const rows = evidenceList.filter(({ tag, player }) =>
    (!filterTag || tag === filterTag) && (!playerFilter || player === playerFilter),
  )
  const size = pageSizes.includes(pageSize) ? pageSize : 6
  const pageCount = Math.ceil(rows.length / size)
  const requestedPage = Number.isInteger(currentPage) ? currentPage : 1
  const page = Math.min(Math.max(requestedPage, 1), Math.max(pageCount, 1))
  const start = (page - 1) * size
  return { items: rows.slice(start, start + size), pageCount, page, total: rows.length, size }
}

export function archiveReducer(state, { type, payload }) {
  switch (type) {
    case 'SET_FILTER_TAG':
      return typeof payload === 'string' && payload !== state.filterTag
        ? { ...state, filterTag: payload, currentPage: 1 }
        : state
    case 'SET_PLAYER_FILTER':
      return typeof payload === 'string' && payload !== state.playerFilter
        ? { ...state, playerFilter: payload, currentPage: 1 }
        : state
    case 'SET_PAGE_SIZE':
      return pageSizes.includes(payload) && payload !== state.pageSize
        ? { ...state, pageSize: payload, currentPage: 1 }
        : state
    case 'SET_PAGE': {
      const { page } = deriveArchive({ ...state, currentPage: payload })
      return page === state.currentPage ? state : { ...state, currentPage: page }
    }
    default:
      return state
  }
}
