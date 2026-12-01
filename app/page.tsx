'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Hero } from '@/components/Hero'
import Velaris from '@/components/ui/velaris'
import { WordmarkFooter } from '@/components/ui/wordmark-footer'
import { LiquidButton } from '@/components/ui/liquid-glass-button'
import { LiquidLink } from '@/components/ui/liquid-glass-link'

gsap.registerPlugin(ScrollTrigger)

const FOOTER_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Products', href: '#products' },
      { label: 'System Logs', href: '#system-logs' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Call us', href: 'tel:+1-800-SEAI-NOW' },
      { label: 'Email', href: 'mailto:workwithseai@gmail.com' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy.html' },
      { label: 'Terms', href: '/terms.html' },
    ],
  },
]

export default function Page() {
  const gsapInitialized = useRef(false)
  const [showCallPopup, setShowCallPopup] = useState(false)
const [selectedContact, setSelectedContact] = useState<{ name: string; tel: string } | null>(null)

  useEffect(() => {
    if (gsapInitialized.current) return
    gsapInitialized.current = true

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger)

    // Hero entrance animation
    gsap.from('.hero-headline', {
      y: 40,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.2,
    })

    gsap.from('.hero-subhead', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      delay: 0.6,
    })

    // Cleanup on unmount
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
      gsapInitialized.current = false
    }
  }, [])

  return (
    <main className="min-h-screen bg-[#F6F6F6] text-[#0A0A0A] selection:bg-[#0A0A0A] selection:text-[#F6F6F6]">
      <nav className="sticky top-0 z-50 w-full bg-[#F6F6F6]/95 backdrop-blur border-b border-[#0A0A0A]/20 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between relative">
          <div className="flex items-center gap-2 cursor-pointer">
            <Image
              src="/seai-logo.png"
              alt="Seai"
              width={512}
              height={512}
              priority
              className="h-8 w-8"
            />
          </div>
          <div className="hidden md:flex items-center gap-3 font-mono uppercase tracking-widest absolute left-1/2 -translate-x-1/2">
            <LiquidLink href="#products" size="sm" className="uppercase tracking-widest">
              Products
            </LiquidLink>
            <LiquidLink href="#services" size="sm" className="uppercase tracking-widest">
              Services
            </LiquidLink>
          </div>
          <LiquidButton
            variant="default"
            size="lg"
            className="uppercase tracking-widest"
            onClick={() => setShowCallPopup(true)}
          >
            CALL US RIGHT NOW
          </LiquidButton>
        </div>
      </nav>

      {showCallPopup && (
        <>
          {/* First level: pick a contact */}
          {selectedContact === null && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-6"
              onClick={() => setShowCallPopup(false)}
            >
              <div
                className="relative rounded-[24px] p-[2px] bg-[#0A0A0A] shadow-[0_0_20px_rgba(0,0,0,0.4),0_0_40px_rgba(0,0,0,0.25)] border border-[#2A2A2A]/60 max-w-sm w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative overflow-hidden rounded-[22px] bg-[#0A0A0A]/90 border border-[#1A1A1A]/40 p-8">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#F6F6F6]/40 mb-8">
                    Call Us
                  </div>
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      setSelectedContact({ name: 'Ebrahim', tel: '+918928337839' })
                    }}
                    className="block w-full text-left mb-6 text-sm font-bold text-[#F6F6F6] hover:underline hover:text-[#F6F6F6]/90 transition-colors"
                  >
                    +91 89283 37839 — Ebrahim
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      setSelectedContact({ name: 'Amey', tel: '+919167150607' })
                    }}
                    className="block w-full text-left mb-8 text-sm font-bold text-[#F6F6F6] hover:underline hover:text-[#F6F6F6]/90 transition-colors"
                  >
                    +91 9167150607 — Amey
                  </button>
                  <p className="text-xs text-[#F6F6F6]/50 leading-relaxed">
                    Please text on WhatsApp. Calls are available only between 10 AM
                    and 7 PM.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Second level: confirm the call */}
          {selectedContact !== null && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6"
              onClick={() => setSelectedContact(null)}
            >
              <div
                className="relative rounded-[24px] p-[2px] bg-[#0A0A0A] shadow-[0_0_20px_rgba(0,0,0,0.4),0_0_40px_rgba(0,0,0,0.25)] border border-[#2A2A2A]/60 max-w-sm w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative overflow-hidden rounded-[22px] bg-[#0A0A0A]/90 border border-[#1A1A1A]/40 p-8">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#F6F6F6]/40 mb-8">
                    Confirm Call
                  </div>
                  <p className="text-sm font-bold text-[#F6F6F6] mb-6">
                    Call {selectedContact.name}?
                  </p>
                  <p className="text-xs text-[#F6F6F6]/50 mb-8 leading-relaxed">
                    {selectedContact.tel}
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setSelectedContact(null)
                        window.location.href = `tel:${selectedContact.tel}`
                      }}
                      className="flex-1 py-3 text-xs font-bold uppercase tracking-widest text-[#F6F6F6] bg-[#1A1A1A] border border-[#3A3A3A] rounded-lg hover:bg-[#2A2A2A] transition-colors"
                    >
                      Call
                    </button>
                    <button
                      onClick={() => setSelectedContact(null)}
                      className="flex-1 py-3 text-xs font-bold uppercase tracking-widest text-[#F6F6F6]/50 border border-[#2A2A2A]/40 rounded-lg hover:bg-[#151515] transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <Hero />

      <section id="about" className="relative w-full bg-[#F6F6F6] border-b border-[#0A0A0A] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#0A0A0A]/50 mb-12">
            About Seai
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-6 leading-tight">
                Built for small businesses that
                <br />
                want to automate everything.
              </h2>
              <p className="font-mono text-base leading-relaxed text-[#0A0A0A]/90 mb-8">
                Seai is an automation service business wiring lead capture, fulfillment,
                and operations end to end. No code to maintain, no stack to stitch together —
                just systems that run while you focus on your craft.
              </p>
              <p className="font-mono text-base leading-relaxed text-[#0A0A0A]/90 mb-8">
                We design, deploy, and run your workflows so every lead is qualified,
                every job is fulfilled, and every operation is logged — automatically.
              </p>
              <div className="flex items-center gap-4">
                <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
                <span className="font-mono text-sm font-semibold text-[#0A0A0A]/80">
                  All systems normal
                </span>
              </div>
            </div>
            <div className="relative rounded-2xl p-2 h-full shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(0,0,0,0.9),inset_-3px_-3px_0.5px_-3px_rgba(0,0,0,0.85),inset_1px_1px_1px_-0.5px_rgba(0,0,0,0.6),inset_-1px_-1px_1px_-0.5px_rgba(0,0,0,0.6),inset_0_0_6px_6px_rgba(0,0,0,0.12),inset_0_0_2px_2px_rgba(0,0,0,0.06),0_0_12px_rgba(255,255,255,0.15)]">
              <div className="relative overflow-hidden rounded-lg bg-[#0A0A0A]">
                <Velaris
                  height="100%"
                  className="absolute inset-0 pointer-events-none"
                  bg="#0A0A0A"
                  colors={['#3d3d3d', '#5c5c5c', '#1f1f1f', '#0a0a0a']}
                  speed={1.2}
                  grain={0.4}
                />
                <div className="relative z-10 p-12 lg:p-16 flex flex-col justify-center h-full">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#F6F6F6]/50 mb-12">
                    HOW IT WORKS
                  </div>
                  <div className="space-y-8">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs font-bold text-[#F6F6F6]/40">01</span>
                      <div>
                        <h3 className="font-mono text-sm font-bold text-[#F6F6F6] mb-1">Discovery</h3>
                        <p className="font-mono text-xs text-[#F6F6F6]/60 leading-relaxed">
                          We map your current workflow and find where automation saves time.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs font-bold text-[#F6F6F6]/40">02</span>
                      <div>
                        <h3 className="font-mono text-sm font-bold text-[#F6F6F6] mb-1">Build</h3>
                        <p className="font-mono text-xs text-[#F6F6F6]/60 leading-relaxed">
                          We wire your tools into one automated pipeline, end to end.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs font-bold text-[#F6F6F6]/40">03</span>
                      <div>
                        <h3 className="font-mono text-sm font-bold text-[#F6F6F6] mb-1">Run</h3>
                        <p className="font-mono text-xs text-[#F6F6F6]/60 leading-relaxed">
                          We monitor and maintain it so you don't have to.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="relative w-full bg-[#F6F6F6] border-b border-[#0A0A0A] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#0A0A0A]/50 mb-12">
            Products
          </div>
          <div className="relative rounded-2xl p-2 h-full shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(0,0,0,0.9),inset_-3px_-3px_0.5px_-3px_rgba(0,0,0,0.85),inset_1px_1px_1px_-0.5px_rgba(0,0,0,0.6),inset_-1px_-1px_1px_-0.5px_rgba(0,0,0,0.6),inset_0_0_6px_6px_rgba(0,0,0,0.12),inset_0_0_2px_2px_rgba(0,0,0,0.06),0_0_12px_rgba(255,255,255,0.15)]">
            <div className="relative overflow-hidden rounded-lg bg-[#0A0A0A]">
              <Velaris
                height="100%"
                className="absolute inset-0 pointer-events-none"
                bg="#0A0A0A"
                colors={['#3d3d3d', '#5c5c5c', '#1f1f1f', '#0a0a0a']}
                speed={1.2}
                grain={0.4}
              />
              <div className="relative z-10 p-12 lg:p-16 flex flex-col justify-center h-full">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#F6F6F6]/50 mb-12">
                  PRODUCTS
                </div>
                <div className="space-y-4">
                  {[
                    { brand: 'SEAI', name: 'Voice' },
                    { brand: 'SEAI', name: 'Converse' },
                    { brand: 'SEAI', name: 'CRM Pulse' },
                    { brand: 'SEAI', name: 'Book' },
                    { brand: 'SEAI', name: 'Care' },
                    { brand: 'SEAI', name: 'Docs' },
                  ].map((product) => (
                    <div
                      key={product.name}
                      className="flex items-center justify-between gap-4 py-2 border-b border-[#F6F6F6]/10 last:border-b-0"
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono text-xs font-bold text-[#F6F6F6]/40 shrink-0">
                          {product.brand}
                        </span>
                        <h3 className="font-mono text-sm font-bold text-[#F6F6F6] truncate">
                          {product.name}
                        </h3>
                      </div>
                      <LiquidLink
                        href="#site-footer"
                        size="sm"
                        className="uppercase tracking-widest shrink-0 text-[#F6F6F6]"
                      >
                        Explore
                      </LiquidLink>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WordmarkFooter
        id="site-footer"
        name="Seai."
        legalName="Seai Automation Systems"
        year={2026}
        description="High-impact workflow automation for small businesses — lead capture, fulfillment, and operations, wired end to end."
        status="All systems normal"
        email="workwithseai@gmail.com"
        navLabel="Footer"
        columns={FOOTER_COLUMNS}
        credit={{ label: '+1 800 SEAI NOW', href: 'tel:+1-800-SEAI-NOW' }}
      />
    </main>
  )
}
