const root = document.documentElement
try { root.classList.toggle('dark', localStorage.theme === 'dark') } catch {}

// Local file navigation and older browsers may skip cross-document transitions.
root.classList.add('page-entry')
window.addEventListener('pagereveal', event => {
  if (event.viewTransition) root.classList.remove('page-entry')
})

document.addEventListener('DOMContentLoaded', () => {
  const theme = document.querySelector('#theme')
  const moon = theme.innerHTML
  function updateIcon() {
    theme.innerHTML = root.classList.contains('dark')
      ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1"/></svg>'
      : moon
  }
  updateIcon()
  theme.onclick = () => {
    const dark = root.classList.toggle('dark')
    updateIcon()
    try { localStorage.theme = dark ? 'dark' : 'light' } catch {}
  }

  const search = document.querySelector('input[type=search]')
  if (!search) return
  search.oninput = () => {
    const words = search.value.trim().toLowerCase().split(/\s+/)
    let count = 0
    for (const year of document.querySelectorAll('.papers h2')) {
      year.hidden = true
      for (let paper = year.nextElementSibling; paper?.matches('article'); paper = paper.nextElementSibling) {
        const text = paper.textContent.toLowerCase()
        paper.hidden = !words.every(word => text.includes(word))
        if (!paper.hidden) {
          year.hidden = false
          count++
        }
      }
    }
    search.nextElementSibling.hidden = count > 0
  }
  search.oninput()
})

document.addEventListener('DOMContentLoaded', () => {
  for (const result of document.querySelectorAll('.result')) {
    const panels = result.querySelectorAll('.panel')
    const buttons = result.querySelectorAll('button')
    buttons.forEach((button, index) => {
      button.onclick = () => {
        buttons.forEach((item, i) => {
          item.setAttribute('aria-pressed', String(index === i))
          panels[i].hidden = index !== i
        })
      }
    })
  }

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('arrived')
        reveal.unobserve(entry.target)
      }
    })
    document.querySelectorAll('#latest article, .result').forEach(el => reveal.observe(el))
  }
})

// Local edits appear immediately. Published pages also contain a static snapshot.
function refreshList(html) {
  const snapshot = document.currentScript.previousElementSibling
  const next = document.createElement('template')
  next.innerHTML = html.trim()
  if (snapshot.innerHTML.trim() !== next.innerHTML) snapshot.replaceChildren(next.content)
}
document.addEventListener('DOMContentLoaded', () => {
  const copyright = document.querySelector('footer span')
  if (copyright) copyright.textContent = '© ' + new Date().getFullYear() + ' Qingsong Yan'
})
