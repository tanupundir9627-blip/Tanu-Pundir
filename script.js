/* ═══════════════════════════════════════════════════════
   GravityBoost Digital — Script
   Navbar · Carousel · Scroll Animations · Floating Physics · Counters
   ═══════════════════════════════════════════════════════ */

;(function () {
  'use strict'

  /* ──────────────────────────────────────────────
     1. STICKY NAVBAR + Active Link Tracking
     ────────────────────────────────────────────── */
  const navbar    = document.getElementById('navbar')
  const navToggle = document.getElementById('nav-toggle')
  const navMenu   = document.getElementById('nav-menu')
  const navLinks  = document.querySelectorAll('.navbar__link:not(.navbar__link--cta)')
  const sections  = document.querySelectorAll('section[id], header[id]')

  // Shrink navbar on scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50)
  })

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open')
    navMenu.classList.toggle('open')
  })

  // Close menu on link click (mobile)
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open')
      navMenu.classList.remove('open')
    })
  })

  // Highlight active section in navbar
  const observerNav = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id)
          })
        }
      })
    },
    { rootMargin: '-40% 0px -55% 0px' }
  )

  sections.forEach(sec => observerNav.observe(sec))

  /* ──────────────────────────────────────────────
     2. SCROLL-REVEAL ANIMATION
     ────────────────────────────────────────────── */
  const animatedEls = document.querySelectorAll('.animate-on-scroll')

  const observerReveal = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          obs.unobserve(entry.target) // animate only once
        }
      })
    },
    { threshold: 0.15 }
  )

  animatedEls.forEach(el => observerReveal.observe(el))

  /* ──────────────────────────────────────────────
     3. TESTIMONIAL CAROUSEL
     ────────────────────────────────────────────── */
  const track    = document.getElementById('carousel-track')
  const slides   = track.querySelectorAll('.carousel__slide')
  const prevBtn  = document.getElementById('carousel-prev')
  const nextBtn  = document.getElementById('carousel-next')
  const dotsWrap = document.getElementById('carousel-dots')
  let current    = 0
  let autoplay

  // Build dot indicators
  slides.forEach((_, i) => {
    const dot = document.createElement('button')
    dot.classList.add('carousel__dot')
    if (i === 0) dot.classList.add('active')
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`)
    dot.addEventListener('click', () => goTo(i))
    dotsWrap.appendChild(dot)
  })

  const dots = dotsWrap.querySelectorAll('.carousel__dot')

  function goTo(index) {
    current = (index + slides.length) % slides.length
    track.style.transform = `translateX(-${current * 100}%)`
    dots.forEach((d, i) => d.classList.toggle('active', i === current))
    resetAutoplay()
  }

  prevBtn.addEventListener('click', () => goTo(current - 1))
  nextBtn.addEventListener('click', () => goTo(current + 1))

  // Autoplay every 5 s
  function startAutoplay() {
    autoplay = setInterval(() => goTo(current + 1), 5000)
  }

  function resetAutoplay() {
    clearInterval(autoplay)
    startAutoplay()
  }

  startAutoplay()

  // Swipe support (touch)
  let touchStartX = 0
  track.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX
  }, { passive: true })

  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1)
    }
  }, { passive: true })

  /* ──────────────────────────────────────────────
     4. FLOATING SHAPES — Gentle Physics Drift
     ────────────────────────────────────────────── */
  const shapes = document.querySelectorAll('.floating-shapes .shape')
  const shapeData = []

  shapes.forEach(shape => {
    shapeData.push({
      el: shape,
      x: Math.random() * 20 - 10,
      y: Math.random() * 20 - 10,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
    })
  })

  // Very light physics loop — slow drifting
  function animateShapes() {
    shapeData.forEach(s => {
      s.x += s.vx
      s.y += s.vy

      // Soft boundary bounce
      if (Math.abs(s.x) > 30) s.vx *= -1
      if (Math.abs(s.y) > 30) s.vy *= -1

      s.el.style.transform = `translate(${s.x}px, ${s.y}px)`
    })
    requestAnimationFrame(animateShapes)
  }

  animateShapes()

  /* ──────────────────────────────────────────────
     5. PARALLAX — Mouse-move on Hero
     ────────────────────────────────────────────── */
  const heroSection = document.getElementById('hero')
  const orbitContainer = document.querySelector('.hero__orbit')

  if (orbitContainer && window.matchMedia('(min-width: 769px)').matches) {
    heroSection.addEventListener('mousemove', e => {
      const rect = heroSection.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2  // -1 to 1
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2

      orbitContainer.style.transform = `translate(${x * 18}px, ${y * 18}px)`
    })
  }

  /* ──────────────────────────────────────────────
     6. CARD TILT MICRO-INTERACTION
     ────────────────────────────────────────────── */
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / (rect.width / 2)
      const dy = (e.clientY - cy) / (rect.height / 2)

      card.style.transform = `perspective(800px) rotateY(${dx * 4}deg) rotateX(${-dy * 4}deg) translateY(-8px) scale(1.02)`
    })

    card.addEventListener('mouseleave', () => {
      card.style.transform = ''
    })
  })

  /* ──────────────────────────────────────────────
     7. STAT COUNTER — Animate numbers on scroll
     ────────────────────────────────────────────── */
  const statNumbers = document.querySelectorAll('[data-count]')

  const observerCount = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target
          const target = parseInt(el.dataset.count, 10)
          animateCounter(el, target)
          obs.unobserve(el)
        }
      })
    },
    { threshold: 0.4 }
  )

  statNumbers.forEach(el => observerCount.observe(el))

  function animateCounter(el, target) {
    const duration = 1800 // ms
    const start = performance.now()

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      el.textContent = Math.round(eased * target)
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }

  /* ──────────────────────────────────────────────
     8. CONTACT FORM — Front-end only mock submit
     ────────────────────────────────────────────── */
  const contactForm = document.getElementById('contact-form')
  const successMsg  = document.getElementById('form-success')

  contactForm.addEventListener('submit', e => {
    e.preventDefault()

    // Very basic validation
    const name  = contactForm.name.value.trim()
    const email = contactForm.email.value.trim()

    if (!name || !email) {
      alert('Please fill in at least your name and email.')
      return
    }

    // Show success message
    successMsg.hidden = false
    contactForm.reset()

    // Hide success after 4 s
    setTimeout(() => { successMsg.hidden = true }, 4000)
  })

})()
