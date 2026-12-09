import renderMathInElement from 'katex/contrib/auto-render'

const MATH_OPTIONS = {
  delimiters: [
    { left: '$$', right: '$$', display: true },
    { left: '$', right: '$', display: false },
  ],
  throwOnError: false,
  strict: 'ignore' as const,
}

export default function setup() {
  let frame = 0

  const renderVisibleSlides = () => {
    frame = 0
    document.querySelectorAll<HTMLElement>('.slidev-layout').forEach((slide) => {
      renderMathInElement(slide, MATH_OPTIONS)
    })
  }

  const scheduleRender = () => {
    if (frame)
      return
    frame = window.requestAnimationFrame(renderVisibleSlides)
  }

  const observer = new MutationObserver((records) => {
    const needsRender = records.some((record) => {
      return Array.from(record.addedNodes).some((node) => {
        const element = node.nodeType === Node.ELEMENT_NODE
          ? node as Element
          : node.parentElement
        return Boolean(element && !element.closest('.katex'))
      })
    })

    if (needsRender)
      scheduleRender()
  })

  observer.observe(document.body, { childList: true, subtree: true })
  window.addEventListener('load', scheduleRender, { once: true })
  scheduleRender()
}
