import { useMemo } from 'react'

interface VirtualResult {
  startIndex: number
  endIndex: number
  topPadding: number
  totalHeight: number
}

export function useVirtualScroll(
  rowCount: number,
  rowHeight: number,
  viewportHeight: number,
  scrollTop: number,
  overscan = 8,
): VirtualResult {
  return useMemo(() => {
    const visibleCount = Math.ceil(viewportHeight / rowHeight)
    const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan)
    const endIndex = Math.min(rowCount, startIndex + visibleCount + overscan * 2)
    return {
      startIndex,
      endIndex,
      topPadding: startIndex * rowHeight,
      totalHeight: rowCount * rowHeight,
    }
  }, [overscan, rowCount, rowHeight, scrollTop, viewportHeight])
}
