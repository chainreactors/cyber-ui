import { useEffect, useState } from 'react'

export function useOverflowScrollFocus(label: string | undefined, content: string) {
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [overflows, setOverflows] = useState(false)

  useEffect(() => {
    if (!element) return
    const measure = () => setOverflows(element.scrollHeight > element.clientHeight || element.scrollWidth > element.clientWidth)
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    if (element.firstElementChild) observer.observe(element.firstElementChild)
    measure()
    return () => observer.disconnect()
  }, [element, content])

  if (!label) return undefined
  return {
    ref: setElement,
    tabIndex: overflows ? 0 : -1,
    role: overflows ? 'region' : undefined,
    'aria-label': overflows ? label : undefined,
  }
}
