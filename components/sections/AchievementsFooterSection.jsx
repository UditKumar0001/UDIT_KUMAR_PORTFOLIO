'use client'

import { useEffect, useRef, Fragment } from 'react'
import Image from 'next/image'
import { gsap } from '@/lib/gsap'
import {
  FaGithub, FaLinkedinIn, FaMedium, FaInstagram, FaYoutube, FaEnvelope, FaPhoneAlt,
} from 'react-icons/fa'
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi'
import profile from '@/data/profile.json'
import content from '@/data/content.json'
import styles from '@/styles/sections/AchievementsFooterSection.module.css'

const ITEMS = profile.achievements ?? profile.publications ?? []

const SOCIAL_ICONS = {
  GitHub:    <FaGithub     size={13} />,
  LinkedIn:  <FaLinkedinIn size={13} />,
  Medium:    <FaMedium     size={13} />,
  Instagram: <FaInstagram  size={13} />,
  YouTube:   <FaYoutube    size={13} />,
}

const MOBILE_SOCIAL_ICONS = {
  GitHub:    <FaGithub     size={20} />,
  LinkedIn:  <FaLinkedinIn size={20} />,
  Instagram: <FaInstagram  size={20} />,
}
const HERO_SOCIAL_LABELS = ['GitHub', 'LinkedIn', 'Instagram']

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
}

export default function AchievementsFooterSection() {
  const wrapperRef = useRef(null)
  const stickyRef  = useRef(null)

  // image
  const imageWrapRef    = useRef(null)
  const imageOverlayRef = useRef(null)

  // achievements content
  const pubContentRef = useRef(null)
  const labelRef      = useRef(null)
  const headingRef    = useRef(null)
  const dividerRef    = useRef(null)
  const itemRefs      = useRef([])

  // image-only interstitial
  const interstitialRef = useRef(null)

  // footer
  const footerContentRef = useRef(null)
  const leftRef          = useRef(null)
  const rightRef         = useRef(null)
  const bigNameRef       = useRef(null)
  const bottomBarRef     = useRef(null)

  useEffect(() => {
    const wrapper  = wrapperRef.current
    const sticky   = stickyRef.current
    const scroller = document.querySelector('main')
    if (!wrapper || !sticky || !scroller) return

    const isMobile = window.innerWidth < 768

    // ── Entry animation ─────────────────────────────────────
    let pubAnimDone = false

    function resetPubAnim() {
      pubAnimDone = false
      gsap.set(labelRef.current,   { opacity: 0, y: -16, rotateX: 40, transformPerspective: 500, transformOrigin: '50% 0%' })
      gsap.set(headingRef.current, { opacity: 0, y: -30, rotateX: 35, transformPerspective: 700, transformOrigin: '50% 0%' })
      gsap.set(dividerRef.current, { scaleX: 0, transformOrigin: 'left center' })
      itemRefs.current.forEach(el => {
        if (el) gsap.set(el, { opacity: 0, y: 28, rotateX: 18, transformPerspective: 900, transformOrigin: '50% 0%' })
      })
    }

    function playPubAnim() {
      if (pubAnimDone) return
      pubAnimDone = true
      gsap.to(labelRef.current,   { opacity: 1, y: 0, rotateX: 0, duration: 0.55, ease: 'power3.out' })
      gsap.to(headingRef.current, { opacity: 1, y: 0, rotateX: 0, duration: 0.75, ease: 'expo.out', delay: 0.08 })
      gsap.to(dividerRef.current, { scaleX: 1, duration: 0.7, ease: 'power2.inOut', delay: 0.25 })
      itemRefs.current.forEach((el, i) => {
        if (el) gsap.to(el, { opacity: 1, y: 0, rotateX: 0, duration: 0.6, ease: 'power3.out', delay: 0.32 + i * 0.1 })
      })
    }

    // ── Initial image position (full-width background) ───────
    function setImageLeft() {
      const vw = window.innerWidth
      gsap.set(imageWrapRef.current, { width: vw, x: 0, opacity: 1 })
      if (imageOverlayRef.current) gsap.set(imageOverlayRef.current, { opacity: 1 })
    }

    // ── Scroll-driven animation ───────────────────────────────
    function onScroll() {
      const vh   = window.innerHeight
      const dist = -wrapper.getBoundingClientRect().top

      if (dist > -vh * 0.5 && dist < vh * 0.35) {
        playPubAnim()
      } else if (dist < -vh * 0.4) {
        resetPubAnim()
        setImageLeft()
      }

      // 300vh/svh wrapper → 2 viewports of scroll travel
      const p = Math.max(0, Math.min(1, dist / (2 * vh)))

      // ── Phase 1: achievements fade out ────────────────────
      const pubFadeEnd = isMobile ? 0.25 : 0.28
      const pubFade = 1 - Math.max(0, Math.min(1, p / pubFadeEnd))
      gsap.set(pubContentRef.current, { opacity: pubFade, pointerEvents: pubFade > 0.05 ? 'auto' : 'none' })

      const vw = window.innerWidth

      if (isMobile) {
        const interIn  = Math.max(0, Math.min(1, (p - 0.28) / 0.17))
        const interOut = Math.max(0, Math.min(1, (p - 0.60) / 0.12))
        gsap.set(interstitialRef.current, { opacity: interIn * (1 - interOut), pointerEvents: 'none' })
      } else {
        // ── Phase 2: image shrinks full-width → centered ─────
        const imgRaw = Math.max(0, Math.min(1, (p - 0.12) / 0.53))
        const imgP   = easeInOut(imgRaw)

        const startW  = vw
        const endW    = vw * 0.34
        const w       = startW + imgP * (endW - startW)
        const centerX = imgP * (vw - w) / 2

        // Dark overlay eases back during interstitial, softens slightly for footer contrast
        const xfadeRaw = Math.max(0, Math.min(1, (p - 0.65) / 0.27))
        const xfade    = 0.5 - 0.5 * Math.cos(Math.PI * xfadeRaw)

        if (imageOverlayRef.current) {
          gsap.set(imageOverlayRef.current, { opacity: (1 - imgP) * 0.9 + xfade * 0.42 })
        }

        // ── Interstitial ─────────────────────────────────────
        const interIn  = Math.max(0, Math.min(1, (p - 0.25) / 0.15))
        const interOut = Math.max(0, Math.min(1, (p - 0.54) / 0.14))
        gsap.set(interstitialRef.current, { opacity: interIn * (1 - interOut), pointerEvents: 'none' })

        // Keep portrait subtly centered behind the footer columns
        gsap.set(imageWrapRef.current, { width: w, x: centerX, opacity: 1 - xfade * 0.42 })
      }

      // ── Footer text fades in ──────────────────────────────
      const footerStart = isMobile ? 0.72 : 0.75
      const footerRange = isMobile ? 0.20 : 0.25
      const footerFade = Math.max(0, Math.min(1, (p - footerStart) / footerRange))
      gsap.set(footerContentRef.current, { opacity: footerFade, pointerEvents: footerFade > 0.05 ? 'auto' : 'none' })
    }

    resetPubAnim()
    setImageLeft()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      scroller.removeEventListener('scroll', onScroll)
    }
  }, [])

  const year = new Date().getFullYear()
  const monogram = `${profile.name.first[0] ?? ''}${profile.name.last[0] ?? ''}`.toUpperCase()
  const telHref = profile.phone ? `tel:${profile.phone.replace(/\s+/g, '')}` : null

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <div ref={stickyRef} className={styles.sticky}>

        {/* ── Mobile background image ── */}
        <div className={styles.mobileFooterBg}>
          <Image
            src="/assets/footer-studio.jpg"
            alt=""
            fill
            quality={100}
            className={styles.mobileFooterBgImg}
            sizes="100vw"
            priority={false}
          />
        </div>

        {/* ── Mobile permanent dark overlay ── */}
        <div className={styles.mobileDarkOverlay} aria-hidden />

        {/* ── Floating portrait image ── */}
        <div ref={imageWrapRef} className={styles.imageWrap}>
          <Image
            src="/assets/footer-studio.jpg"
            alt={profile.name.full}
            fill
            quality={100}
            className={styles.imageEl}
            sizes="(max-width: 767px) 100vw, 50vw"
            priority={false}
          />
          <div ref={imageOverlayRef} className={styles.imageOverlay} />
        </div>

        {/* ── Achievements & Clubs content ── */}
        <div ref={pubContentRef} className={styles.pubContent}>
          <span className={styles.watermark} aria-hidden>HONORS</span>

          <div className={styles.pubHero}>
            <p  ref={labelRef}   className={styles.label}>Honors &amp; Clubs</p>
            <h2 ref={headingRef} className={styles.heading}>Achievements</h2>
          </div>

          <div ref={dividerRef} className={styles.divider} />

          <div className={styles.list}>
            {ITEMS.map((item, i) => {
              const inner = (
                <>
                  <div className={styles.num}>0{i + 1}.</div>
                  <div className={styles.itemBody}>
                    <div className={styles.itemTop}>
                      <h3 className={styles.title}>{item.title}</h3>
                      <span className={styles.platform}>{item.platform}</span>
                    </div>
                    <p className={styles.desc}>{item.desc}</p>
                  </div>
                  <div className={styles.itemRight}>
                    <span className={styles.year}>{item.year}</span>
                    {item.link && (
                      <span className={styles.readBtn}>
                        {item.ctaLabel ?? 'View'} <FiArrowUpRight size={11} />
                      </span>
                    )}
                  </div>
                </>
              )

              return item.link ? (
                <a
                  key={item.id}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  ref={el => { itemRefs.current[i] = el }}
                  className={styles.item}
                >
                  {inner}
                </a>
              ) : (
                <div
                  key={item.id}
                  ref={el => { itemRefs.current[i] = el }}
                  className={`${styles.item} ${styles.itemStatic}`}
                >
                  {inner}
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Image-only interstitial (step 2) ── */}
        <div ref={interstitialRef} className={styles.interstitial} aria-hidden>

          <div className={styles.interstitialLeft}>
            <div className={styles.interStat}>
              <span className={styles.interLabel}>{content.interstitial.availabilityLabel}</span>
              <span className={styles.interBig}>{profile.location.availability}</span>
            </div>
            <div className={styles.interDividerH} />
            <div className={styles.interStat}>
              <span className={styles.interLabel}>{content.interstitial.basedInLabel}</span>
              <span className={styles.interBig}>{profile.location.based}</span>
            </div>
          </div>

          <div className={styles.interstitialRight}>
            {profile.stats.map((stat, i) => (
              <Fragment key={stat.label}>
                {i > 0 && <div className={styles.interDividerV} />}
                <div className={styles.interNum}>
                  <span className={styles.interCount}>{stat.value}</span>
                  <span className={styles.interNumLabel}>
                    {(content.interstitial.statLabels[i] ?? stat.label).split('\n').map((line, j) => (
                      <Fragment key={j}>{line}{j === 0 && <br />}</Fragment>
                    ))}
                  </span>
                </div>
              </Fragment>
            ))}
          </div>

          <div className={styles.interstitialBottom}>
            <span className={styles.interScrollText}>Continue</span>
            <span className={styles.interScrollLine} />
          </div>

        </div>

        {/* ── Radial vignette (footer phase) ── */}
        <div className={styles.vignetteOverlay} aria-hidden />

        {/* ── Footer content ── */}
        <div ref={footerContentRef} className={styles.footerContent}>

          {/* ── Mobile layout ── */}
          <div className={styles.mobileLayout}>
            <div className={styles.mobileBrand}>
              <span className={styles.mobileRoleDot} />
              <span className={styles.mobileRoleText}>{profile.roles.short.toUpperCase()}</span>
            </div>
            <h2 className={styles.mobileName}>
              {profile.name.first.toUpperCase()}
              <br />
              <span className={styles.mobileNameGhost}>{profile.name.last.toUpperCase()}</span>
            </h2>
            <p className={styles.mobileDesc}>{profile.description}</p>
            <div className={styles.mobileCtas}>
              <a href={`mailto:${profile.email}`} className={styles.mobileTalkBtn}>
                Let&apos;s talk <FiArrowUpRight />
              </a>
              {telHref && (
                <a href={telHref} className={styles.mobilePhoneBtn}>
                  <FaPhoneAlt size={13} /> {profile.phone}
                </a>
              )}
            </div>
            <div className={styles.mobileSocialRow}>
              {HERO_SOCIAL_LABELS.map((label, i) => {
                const s = profile.socials.find(s => s.label === label)
                if (!s) return null
                return (
                  <Fragment key={label}>
                    {i > 0 && <div className={styles.mobileSocialDivider} aria-hidden />}
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.mobileSocialLink} aria-label={label}>
                      <span className={styles.mobileSocialIconEl}>{MOBILE_SOCIAL_ICONS[label]}</span>
                      <span className={styles.mobileSocialLabelEl}>{label.toUpperCase()}</span>
                    </a>
                  </Fragment>
                )
              })}
            </div>
            <div className={styles.mobileScrollHint} aria-hidden>
              <FiChevronDown size={18} />
              <span className={styles.mobileScrollText}>Scroll to explore</span>
            </div>
          </div>

          <div className={styles.mainGrid}>

            <div ref={leftRef} className={styles.leftCol}>
              <div className={styles.identityBlock}>
                <p className={styles.greetLine}>
                  <span className={styles.greetDot} />
                  {getGreeting()}
                </p>
                <p className={styles.roleLabel}>{profile.roles.short}</p>
                <h2 className={styles.nameHeading}>
                  {profile.name.first}
                  <br />
                  <span className={styles.nameGhost}>{profile.name.last}</span>
                </h2>
              </div>

              <div className={styles.footerInfo}>
                <p className={styles.footerDescription}>{profile.description}</p>
                <div className={styles.footerLinks}>
                  {profile.socials.map((s, i) => (
                    <span key={s.label} className={styles.footerLinkWrap}>
                      {i > 0 && <span className={styles.footerPipe}>|</span>}
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.footerLink}
                      >
                        {SOCIAL_ICONS[s.label] && (
                          <span className={styles.socialIcon}>{SOCIAL_ICONS[s.label]}</span>
                        )}
                        {s.label}
                      </a>
                    </span>
                  ))}
                </div>
                <div className={styles.contactLinks}>
                  <a href={`mailto:${profile.email}`} className={styles.footerMail}>
                    <FaEnvelope size={12} />
                    {profile.email}
                  </a>
                  {telHref && (
                    <a href={telHref} className={styles.footerMail}>
                      <FaPhoneAlt size={12} />
                      {profile.phone}
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className={styles.centerSpace} />

            <div ref={rightRef} className={styles.rightCol}>
              <div className={styles.ctaBlock}>
                <p className={styles.ctaEyebrow}>{content.footer.eyebrow}</p>
                <p className={styles.ctaHeading}>
                  {content.footer.ctaLines.map((line, i) => (
                    <span key={i}>{line}<br /></span>
                  ))}
                  <span className={styles.ctaAccent}>{content.footer.ctaAccent}</span>
                </p>
                <a href={`mailto:${profile.email}`} className={styles.talkBtn}>
                  Let&apos;s talk →
                </a>
              </div>
            </div>

          </div>

          <div ref={bigNameRef} className={styles.signatureWrap}>
            <h2 className={styles.signatureText}>{profile.name.full.toUpperCase()}</h2>
          </div>

          <div ref={bottomBarRef} className={styles.bottomBar}>
            <div className={styles.bottomLeft}>
              <div className={styles.monogram}>
                <span className={styles.monoLetters}>{monogram}</span>
                <span className={styles.monoDot} />
              </div>
              <span className={styles.leftDivider} />
              <div className={styles.copyBlock}>
                <p className={styles.copy}>© {year} {profile.name.full.toUpperCase()}</p>
                <p className={styles.copyAll}>ALL RIGHTS RESERVED</p>
              </div>
            </div>
            <div className={styles.bottomRight}>
              <span className={styles.builtWith}>
                Built with Next.js, GSAP,
                <br />
                Three.js and CSS Modules
              </span>
              <span className={styles.barDivider} />
              <span className={styles.sunIcon}>✺</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
