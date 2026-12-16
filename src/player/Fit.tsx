import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/** Scales a fixed-size stage to fit (contain) its parent, centred. */
export function Fit({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(Math.min(e.contentRect.width / w, e.contentRect.height / h)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [w, h])
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden">
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: w,
          height: h,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  )
}
