import { ref, computed, type Ref } from 'vue'

export interface UsePaginationOptions {
  initialPage?: number
  initialPerPage?: number
}

export function usePagination<T>(items: Ref<T[]>, options: UsePaginationOptions = {}) {
  const page = ref(options.initialPage ?? 1)
  const perPage = ref(options.initialPerPage ?? 10)

  const total = computed(() => items.value.length)
  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / perPage.value)))

  const paginatedItems = computed(() => {
    const start = (page.value - 1) * perPage.value
    const end = start + perPage.value
    return items.value.slice(start, end)
  })

  const meta = computed(() => ({
    page: page.value,
    perPage: perPage.value,
    total: total.value,
    totalPages: totalPages.value,
    from: total.value === 0 ? 0 : (page.value - 1) * perPage.value + 1,
    to: Math.min(page.value * perPage.value, total.value),
    hasNextPage: page.value < totalPages.value,
    hasPrevPage: page.value > 1,
  }))

  const pageNumbers = computed(() => {
    const pages: (number | '...')[] = []
    const total = totalPages.value
    const current = page.value
    const delta = 2

    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i)
      return pages
    }

    pages.push(1)
    if (current - delta > 2) pages.push('...')
    for (let i = Math.max(2, current - delta); i <= Math.min(total - 1, current + delta); i++) {
      pages.push(i)
    }
    if (current + delta < total - 1) pages.push('...')
    pages.push(total)

    return pages
  })

  function goToPage(p: number): void {
    if (p >= 1 && p <= totalPages.value) page.value = p
  }

  function nextPage(): void {
    goToPage(page.value + 1)
  }

  function prevPage(): void {
    goToPage(page.value - 1)
  }

  function firstPage(): void {
    page.value = 1
  }

  function lastPage(): void {
    page.value = totalPages.value
  }

  function setPerPage(count: number): void {
    perPage.value = count
    page.value = 1
  }

  // Reset to first page when items change
  function reset(): void {
    page.value = 1
  }

  return {
    page,
    perPage,
    total,
    totalPages,
    paginatedItems,
    meta,
    pageNumbers,
    goToPage,
    nextPage,
    prevPage,
    firstPage,
    lastPage,
    setPerPage,
    reset,
  }
}
