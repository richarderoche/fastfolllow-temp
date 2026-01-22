'use client'
import Logo from '@/components/logo'
import { animate, createScope, stagger } from 'animejs'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

export default function Home() {
  const root = useRef(null)
  const scope = useRef(null)

  useEffect(() => {
    scope.current = createScope({ root }).add((self) => {
      animate('.ani-reveal', {
        opacity: {
          from: 0,
        },
        y: {
          from: 30,
        },
        filter: {
          from: 'blur(10px)',
        },
        easing: 'outQuad',
        delay: stagger(200, { start: 100 }),
        duration: stagger(150, { start: 800 }),
      })
    })
    return () => {
      scope.current?.revert()
    }
  }, [])


  return (
    <main
      ref={root}
      className="flex flex-col justify-center gap-gut min-h-screen p-gut md:p-gut-200 lg:p-gut-300 max-w-[1200px] mx-auto "
    >
      <div className="flex flex-col gap-gut-150">
        <div className="ani-reveal">
          <Logo className="w-full h-auto " />
        </div>
        <div className="grid grid-cols-1 gap-gut md:grid-cols-2">
          <p className="ani-reveal ts-p-md text-balance">
            Coming Soon!
          </p>
          <div className="flex flex-col gap-gut">
            <p className="ani-reveal ts-p-md text-balance max-w-[60ch]">
            FastFollow Post is a commercial post-production house specializing in editorial, finishing, and fast, flexible support for advertising agencies and brands.
            </p>
            <div className="ani-reveal">
              <Link href="https://wearearis.com/contact" target="_blank" className="bg-white/15 hover:bg-white hover:text-black transition-colors px-em py-[.4em] rounded-full inline-flex items-center justify-center">Get in touch</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
