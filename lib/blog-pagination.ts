export const BLOG_PAGE_SIZE_MOBILE = 3
export const BLOG_PAGE_SIZE_DESKTOP = 9

export function parseBlogPage(value?: string) {
  if (value === undefined) return 1
  if (!/^\d+$/.test(value)) return null
  const page = Number(value)
  if (page < 1) return null
  return page
}

export function blogPageCount(total: number, pageSize: number) {
  return Math.max(1, Math.ceil(Math.max(total, 0) / pageSize))
}

export function blogPageHref(page: number) {
  return page <= 1 ? "/blog" : `/blog?page=${page}`
}

export function blogPaginationItems(current: number, total: number) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, index) => index + 1)
  }

  if (current <= 3) {
    return [1, 2, 3, "ellipsis", total] as const
  }

  if (current >= total - 2) {
    return [1, "ellipsis", total - 2, total - 1, total] as const
  }

  return [1, "ellipsis", current, "ellipsis", total] as const
}
