import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export function useSiteMotion(root) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(root)
      const tablet = window.matchMedia('(min-width: 48em)')
      const desktop = window.matchMedia('(min-width: 62em)')
      const tokens = getComputedStyle(root.current)
      const seconds = (name) => parseFloat(tokens.getPropertyValue(name)) / 1000
      const stagger = seconds('--motion-stagger')
      const entrance = seconds('--motion-entrance')
      const splits = []
      const keepInScrollRange = (instance, limitEnd) => {
        const maxScroll = ScrollTrigger.maxScroll(instance.scroller)
        const start = Math.max(0, Math.min(instance.start, maxScroll - 1))
        const end = Math.max(start + 1, limitEnd ? Math.min(instance.end, maxScroll) : instance.end)
        if (start !== instance.start || end !== instance.end) instance.setPositions(start, end)
      }
      const enter = (trigger, start = 'top 90%') => ({
        trigger, start, toggleActions: 'play none none none',
        onRefresh: instance => keepInScrollRange(instance, false),
      })
      const scrub = (trigger, start, end, smoothing = .8) => ({
        trigger, start, end, scrub: smoothing,
        onRefresh: instance => keepInScrollRange(instance, true),
      })

      const slide = (targets, settings = {}) => {
        if (!targets.length) return
        gsap.from(targets, {
          opacity: 0, y: 25, duration: entrance, ease: 'power2.out',
          clearProps: 'opacity,transform', ...settings,
        })
      }

      slide(select('.site-header__inner'), { y: -30, duration: entrance })
      slide(select('[data-hero-copy]'), { y: 45, stagger: .1, duration: entrance })
      slide(select('[data-hero-board]'), { delay: .1, duration: 1 })
      slide(select('[data-hero-float]'), { y: -38, delay: .28, stagger, duration: entrance })

      select('[data-motion-hero]').forEach(hero => {
        gsap.fromTo(hero.querySelector('[data-hero-sky]'), { yPercent: 0 }, {
          yPercent: () => desktop.matches ? 12 : 0,
          ease: 'none',
          scrollTrigger: { ...scrub(hero, 'top top', 'bottom top', .8), invalidateOnRefresh: true },
        })
        gsap.fromTo(hero.querySelector('[data-hero-scroll-copy]'), { opacity: 1 }, {
          opacity: () => desktop.matches ? 0 : 1, ease: 'none',
          scrollTrigger: { ...scrub(hero, 'top top', '180px top'), invalidateOnRefresh: true },
        })
        gsap.fromTo(hero.querySelector('[data-hero-scroll-board]'), { yPercent: 0 }, {
          yPercent: () => desktop.matches ? -44 : 0, ease: 'none',
          scrollTrigger: { ...scrub(hero, 'top top', '290px top'), invalidateOnRefresh: true },
        })
      })

      select('.product-strip').forEach(trigger => {
        ScrollTrigger.create({ trigger, start: 'top bottom', end: 'bottom top', toggleClass: 'is-in-view' })
      })

      select('.section-heading').forEach((header) => {
        const title = header.querySelector('h2')
        const supporting = [...header.children].filter(element => element !== title)

        if (header.closest('[data-motion-cta]')) {
          slide([title, ...supporting, header.nextElementSibling].filter(Boolean), {
            y: 55, delay: .2, stagger: .1, scrollTrigger: enter(header, 'top 95%'),
          })
          return
        }

        const split = SplitText.create(title, { type: 'words,chars', aria: 'auto', charsClass: 'scroll-letter' })
        splits.push(split)
        gsap.from(split.chars, {
          opacity: .06, skewX: -16, stagger: { amount: .7 }, duration: .5, ease: 'none',
          scrollTrigger: scrub(title, 'top bottom', 'bottom 50%'),
        })
        slide(supporting, {
          y: 35, delay: .2, stagger, scrollTrigger: enter(supporting.at(-1) || title, 'top bottom'),
        })
      })

      select('[data-motion-features]').forEach(features => {
        gsap.from(features.children, {
          scale: () => tablet.matches ? .8 : 1, y: (index) => tablet.matches ? [-33, 40, 44, -48][index] : 16,
          ease: 'none',
          scrollTrigger: { ...scrub(features, 'top bottom', 'center 55%', .6), invalidateOnRefresh: true },
        })
      })

      select('[data-motion-grid]').forEach(grid => {
        const selector = grid.dataset.motionGrid
        slide(selector ? grid.querySelectorAll(selector) : grid.children, {
          y: 45, stagger: .1, scrollTrigger: enter(grid),
        })
      })

      select('[data-motion-teams]').forEach(grid => {
        gsap.from(grid.children, {
          yPercent: (index) => index % 2 ? 24 : -16,
          skewX: (index) => index % 2 ? -8 : 8,
          opacity: .3, ease: 'none', scrollTrigger: scrub(grid, 'top bottom', 'center 68%'),
        })
      })

      select('[data-motion-panel]').forEach(panel => {
        slide([panel], { delay: .1, scrollTrigger: enter(panel, 'top 95%') })
      })

      select('[data-motion-image]').forEach(image => {
        gsap.from(image, {
          scale: desktop.matches ? 1.16 : 1.07, filter: 'blur(10px)', opacity: .45,
          duration: 1.1, ease: 'power1.out', clearProps: 'filter,opacity,transform',
          scrollTrigger: enter(image, 'top 94%'),
        })
      })

      select('[data-motion-handoff]').forEach(board => {
        gsap.from(board, {
          xPercent: () => desktop.matches ? 9 : 0, scale: .93, opacity: .25, ease: 'none',
          scrollTrigger: { ...scrub(board, 'top bottom', 'center 65%', .86), invalidateOnRefresh: true },
        })
      })

      select('[data-motion-flow]').forEach(panel => {
        const nodes = panel.querySelectorAll('[data-flow-node]')
        const lines = panel.querySelectorAll('[data-flow-line]')
        const timeline = gsap.timeline({ scrollTrigger: enter(panel, 'top 82%') })
        if (nodes.length) timeline.from(nodes, { opacity: .25, y: 25, duration: entrance, stagger, clearProps: 'opacity,transform' })
        if (lines.length) timeline.from(lines, { opacity: 0, scaleY: 0, transformOrigin: 'top', duration: .5, clearProps: 'opacity,transform' }, .12)
      })

      select('.integration-orbit').forEach(orbit => {
        const marks = [...orbit.querySelectorAll('.integration-mark')]
        const fromCenter = (mark, axis) => axis === 'x'
          ? (orbit.clientWidth - mark.offsetWidth) / 2 - mark.offsetLeft
          : (orbit.clientHeight - mark.offsetHeight) / 2 - mark.offsetTop

        gsap.from(marks, {
          x: (_, mark) => desktop.matches ? fromCenter(mark, 'x') : 0,
          y: (_, mark) => desktop.matches ? fromCenter(mark, 'y') : 0,
          opacity: () => desktop.matches ? 0 : 1, ease: 'none',
          scrollTrigger: { ...scrub(orbit, 'top bottom', 'center 65%', .95), invalidateOnRefresh: true },
        })
        const glow = gsap.timeline({ scrollTrigger: enter(orbit, 'top 75%') })
        glow.to(marks, { '--orbit-glow': 1, duration: .5, stagger: .06 })
          .to(marks, { '--orbit-glow': 0, duration: .5, stagger: .06 }, '+=1')
        glow.to(orbit.querySelectorAll('.brand, .integration-orbit__art'), {
          scale: 1.1, duration: 2, yoyo: true, repeat: 1,
        }, 0)
      })

      select('[data-motion-chart]').forEach(chart => {
        const ring = chart.querySelector('.license-ring')
        const bars = chart.querySelectorAll('[data-chart-bar]')
        const lines = chart.querySelectorAll('[data-chart-line]')
        const timeline = gsap.timeline({ scrollTrigger: enter(chart, 'top 80%') })
        if (ring) {
          const targetFill = getComputedStyle(ring).getPropertyValue('--ring-fill').trim()
          timeline.fromTo(ring, { '--ring-fill': '0%' }, { '--ring-fill': targetFill, duration: entrance, ease: 'power2.out' })
        }
        if (bars.length) timeline.from(bars, { clipPath: 'inset(0 100% 0 0)', duration: entrance, stagger, clearProps: 'clipPath' }, .1)
        if (lines.length) timeline.from(lines, { strokeDashoffset: 1, duration: entrance, ease: 'power2.out' }, .1)
      })

      const footer = select('.site-footer')[0]
      slide(select('.site-footer__columns > :first-child'), { x: -45, y: 0, scrollTrigger: enter(footer, 'top 94%') })
      slide(select('.site-footer__columns nav'), { y: 0, stagger, scrollTrigger: enter(footer, 'top 93%') })
      const wordmark = select('.site-footer__wordmark')[0]
      gsap.from(wordmark, { '--footer-divider': '0%', duration: 1, ease: 'power1.out', scrollTrigger: enter(wordmark) })
      slide(select('.site-footer__wordmark span'), { delay: .2, y: 55, scrollTrigger: enter(wordmark) })
      slide(select('.site-footer__legal'), { y: 18, scrollTrigger: enter(wordmark, 'bottom bottom') })

      return () => splits.forEach(split => split.revert())
    }, root)

    media.add('(min-height: 36em) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.selector(root)('[data-motion-stack]').forEach(stack => {
        const layers = Array.from(stack.children)
        const inset = layer => parseFloat(getComputedStyle(layer).top)

        // Measure in normal flow so a refresh while the cards overlap keeps the same scroll positions.
        function nextTop(index) {
          const gap = parseFloat(getComputedStyle(stack).rowGap)
          const distance = layers.slice(0, index + 1).reduce((total, layer) => total + layer.offsetHeight + gap, 0)
          return window.scrollY + stack.getBoundingClientRect().top + distance
        }

        layers.slice(0, -1).forEach((layer, index) => {
          gsap.to(layer, {
            scale: .97, transformOrigin: 'center top', ease: 'none',
            scrollTrigger: {
              trigger: stack,
              start: () => nextTop(index) - inset(layer) - layer.offsetHeight,
              end: () => nextTop(index) - inset(layers[index + 1]),
              scrub: .6,
            },
          })
        })
      })
    }, root)

    return () => media.revert()
  }, [root])
}
