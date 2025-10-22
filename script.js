// Persisted Dark Mode — script.js
// Behavior contract:
// - Inputs: user toggles checkbox with id "themeToggle"
// - Output: document attribute data-theme set to "dark" or removed for light
// - Persistence: localStorage key "preferred-theme" set to "dark" or "light"
// - Error modes: gracefully fall back to system preference or light

;(function(){
  const KEY = 'preferred-theme'
  const toggle = document.getElementById('themeToggle')

  if(!toggle){
    console.warn('Theme toggle not found')
    return
  }

  // Read stored preference
  const stored = localStorage.getItem(KEY)

  // Derive initial theme: stored -> system preference -> light
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  let theme = stored || (prefersDark ? 'dark' : 'light')

  // Apply theme to document
  function applyTheme(t){
    if(t === 'dark'){
      document.documentElement.setAttribute('data-theme','dark')
      toggle.checked = true
    } else {
      document.documentElement.removeAttribute('data-theme')
      toggle.checked = false
    }
  }

  applyTheme(theme)

  // Wire toggle change
  toggle.addEventListener('change', function(evt){
    const newTheme = evt.target.checked ? 'dark' : 'light'
    try {
      localStorage.setItem(KEY, newTheme)
    } catch (e) {
      // localStorage might be disabled; ignore but apply theme
      console.warn('Could not save theme preference', e)
    }
    applyTheme(newTheme)
  })

  // Listen to system changes only when user hasn't explicitly chosen
  if(!stored && window.matchMedia){
    const mql = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e) => {
      // only update if user hasn't set a preference
      if(!localStorage.getItem(KEY)){
        applyTheme(e.matches ? 'dark' : 'light')
      }
    }
    try{
      mql.addEventListener('change', handler)
    }catch(e){
      // Safari fallback
      mql.addListener(handler)
    }
  }

})()
