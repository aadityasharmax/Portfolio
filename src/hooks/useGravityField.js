import { useEffect } from 'react'

// Turns the children of `containerRef` into draggable physics bodies
// (matter-js, loaded on demand). Deactivating restores the original layout.
export default function useGravityField(containerRef, active) {
  useEffect(() => {
    if (!active) return
    let cleanup = () => {}
    let cancelled = false

    import('matter-js').then((module) => {
      if (cancelled || !containerRef.current) return
      const M = module.default ?? module
      const container = containerRef.current
      const cards = [...container.children]
      const rect = container.getBoundingClientRect()

      // Freeze the container, then absolutize each card at its current spot.
      container.style.height = `${rect.height}px`
      container.style.position = 'relative'
      const items = cards.map((el) => {
        const r = el.getBoundingClientRect()
        return { el, w: r.width, h: r.height, x: r.left - rect.left, y: r.top - rect.top }
      })
      items.forEach(({ el, w, x, y }) => {
        el.style.position = 'absolute'
        el.style.top = '0'
        el.style.left = '0'
        el.style.width = `${w}px`
        el.style.margin = '0'
        el.style.transform = `translate(${x}px, ${y}px)`
        el.style.cursor = 'grab'
        // Cards may still be mid scroll-reveal (opacity 0) if gravity was
        // triggered before this section was ever viewed.
        el.style.opacity = '1'
      })

      const engine = M.Engine.create()
      const bodies = items.map((it) =>
        M.Bodies.rectangle(it.x + it.w / 2, it.y + it.h / 2, it.w, it.h, {
          restitution: 0.5,
          friction: 0.4,
          chamfer: { radius: 14 },
        }),
      )
      const W = rect.width
      const H = rect.height
      const walls = [
        M.Bodies.rectangle(W / 2, H + 30, W + 400, 60, { isStatic: true }),
        M.Bodies.rectangle(-30, -H / 2, 60, H * 4, { isStatic: true }),
        M.Bodies.rectangle(W + 30, -H / 2, 60, H * 4, { isStatic: true }),
        M.Bodies.rectangle(W / 2, -H * 2 - 30, W + 400, 60, { isStatic: true }),
      ]
      const mouse = M.Mouse.create(container)
      const mouseConstraint = M.MouseConstraint.create(engine, {
        mouse,
        constraint: { stiffness: 0.15 },
      })
      // Matter's wheel handler would block page scrolling over the section.
      container.removeEventListener('mousewheel', mouse.mousewheel)
      container.removeEventListener('DOMMouseScroll', mouse.mousewheel)

      M.Composite.add(engine.world, [...bodies, ...walls, mouseConstraint])
      bodies.forEach((b) => M.Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.12))

      let raf
      const loop = () => {
        M.Engine.update(engine, 1000 / 60)
        bodies.forEach((b, i) => {
          const it = items[i]
          it.el.style.transform = `translate(${b.position.x - it.w / 2}px, ${
            b.position.y - it.h / 2
          }px) rotate(${b.angle}rad)`
        })
        raf = requestAnimationFrame(loop)
      }
      loop()

      cleanup = () => {
        cancelAnimationFrame(raf)
        const m = mouse
        m.element.removeEventListener('mousemove', m.mousemove)
        m.element.removeEventListener('mousedown', m.mousedown)
        m.element.removeEventListener('mouseup', m.mouseup)
        m.element.removeEventListener('touchmove', m.mousemove)
        m.element.removeEventListener('touchstart', m.mousedown)
        m.element.removeEventListener('touchend', m.mouseup)
        M.Composite.clear(engine.world, false)
        M.Engine.clear(engine)
        items.forEach(({ el }) => {
          el.style.position = ''
          el.style.top = ''
          el.style.left = ''
          el.style.width = ''
          el.style.margin = ''
          el.style.transform = ''
          el.style.cursor = ''
          el.style.opacity = ''
        })
        container.style.height = ''
        container.style.position = ''
      }
    })

    return () => {
      cancelled = true
      cleanup()
    }
  }, [containerRef, active])
}
