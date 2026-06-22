import { onMounted, onUnmounted } from 'vue'

/**
 * Scroll paytida elementlarga .visible klassini qo'shadi.
 * CSS da .reveal { opacity:0; transform:translateY(40px) } bo'lishi kerak.
 * @param {string} selector - Kuzatiladigan element selektor (default: '.reveal')
 */
export function useReveal(selector = '.reveal') {
  let observer = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target) // bir marta ishlaydi
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    document.querySelectorAll(selector).forEach((el) => observer.observe(el))
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })
}
