import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Autoplay, Keyboard, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import './hero-swiper.css'

export interface HeroSlide {
  id: string
  image: string
  imageLabel: string
  eyebrow: string
  title: string
  description: string
  primaryTo: string
  primaryLabel: string
  secondaryTo: string
  secondaryLabel: string
}

const AUTO_DELAY_MS = 5500

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  if (slides.length === 0) return null

  return (
    <section
      className="relative w-full overflow-hidden bg-secondary"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured campaigns"
    >
      <Swiper
        className="hero-swiper min-h-[78vh] w-full"
        modules={[Autoplay, Pagination, Navigation, Keyboard]}
        slidesPerView={1}
        speed={500}
        loop={slides.length > 1}
        // keyboard={{ enabled: true }}
        pagination={
          slides.length > 1
            ? {
                clickable: true,
                dynamicBullets: false,
              }
            : false
        }
        // navigation={slides.length > 1}
        autoplay={
          reduceMotion || slides.length <= 1
            ? false
            : {
                delay: AUTO_DELAY_MS,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
                waitForTransition: true,
              }
        }
        grabCursor
      >
        {slides.map((s) => (
          <SwiperSlide key={s.id} className="!h-auto">
            <div className="relative min-h-[78vh] w-full">
              <img
                src={s.image}
                alt={s.imageLabel}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-secondary/45" aria-hidden />
              <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-4 pb-28 pt-28 text-primary sm:px-6 lg:px-8 lg:pb-28">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary/80">
                  {s.eyebrow}
                </p>
                <h1 className="font-heading mt-4 max-w-3xl text-4xl leading-tight sm:text-5xl lg:text-6xl">
                  {s.title}
                </h1>
                <p className="mt-6 max-w-xl text-sm text-primary/90 sm:text-base">{s.description}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to={s.primaryTo}
                    className="rounded-lg bg-accent px-8 py-3.5 text-sm font-medium uppercase tracking-widest text-white transition hover:bg-accent-hover"
                  >
                    {s.primaryLabel}
                  </Link>
                  <Link
                    to={s.secondaryTo}
                    className="rounded-lg border border-primary/40 px-8 py-3.5 text-sm font-medium uppercase tracking-widest text-primary transition hover:bg-primary/10"
                  >
                    {s.secondaryLabel}
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
