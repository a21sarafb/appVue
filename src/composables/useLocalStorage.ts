import { ref, watch, type Ref } from 'vue'

export function useLocalStorage<T>(key: string, defaultValue: T): Ref<T> {
  const stored = localStorage.getItem(key)
  const initial = stored !== null ? (JSON.parse(stored) as T) : defaultValue
  const data = ref<T>(initial) as Ref<T>

  watch(
    data,
    (newValue) => {
      if (newValue === null || newValue === undefined) {
        localStorage.removeItem(key)
      } else {
        localStorage.setItem(key, JSON.stringify(newValue))
      }
    },
    { deep: true }
  )

  return data
}

export function useLocalStorageState<T>(key: string, defaultValue: T) {
  const value = useLocalStorage<T>(key, defaultValue)

  function reset(): void {
    value.value = defaultValue
  }

  function remove(): void {
    localStorage.removeItem(key)
  }

  return { value, reset, remove }
}
