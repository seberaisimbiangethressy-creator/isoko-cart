import { useEffect } from "react"

export function useKeyPress(key, handler) {
  useEffect(() => {
    const onKeyDown = (e) => { if (e.key === key) handler(e) }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [key, handler])
}
