import { useEffect } from "react"

/** A catalog link is `/gallery#<tab>/<section>`. Once that tab's content has rendered, scroll to the section. */
export function useSectionFromHash() {
  useEffect(() => {
    let timer = 0
    const scroll = () => {
      window.clearInterval(timer)
      const id = window.location.hash.slice(1).split("/")[1]
      if (!id) return
      let tries = 0
      // The tab's content can mount after the hash changes (lazy page components), so retry for a couple of seconds.
      timer = window.setInterval(() => {
        const el = document.getElementById(id)
        tries += 1
        if (el || tries >= 20) {
          window.clearInterval(timer)
          el?.scrollIntoView()
        }
      }, 100)
    }
    scroll()
    window.addEventListener("hashchange", scroll)
    return () => {
      window.removeEventListener("hashchange", scroll)
      window.clearInterval(timer)
    }
  }, [])
}
