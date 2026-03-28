import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────
interface Doctor {
  name: string;
  degree: string;
  specialty: string;
  experience: string;
  photo: string;
  initials: string;
}

interface Testimonial {
  quote: string;
  author: string;
  initials: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────
const doctors: Doctor[] = [
  {
    name: "Dr. Anjali Nair",
    degree: "MD",
    specialty: "General Medicine",
    experience: "12+ years",
    photo: "/assets/generated/doctor-anjali.dim_400x400.jpg",
    initials: "AN",
  },
  {
    name: "Dr. Vikram Mehta",
    degree: "MD",
    specialty: "Pediatrics",
    experience: "9+ years",
    photo: "/assets/generated/doctor-vikram.dim_400x400.jpg",
    initials: "VM",
  },
  {
    name: "Dr. Priya Deshmukh",
    degree: "MS",
    specialty: "Obstetrics & Gynecology",
    experience: "10+ years",
    photo: "/assets/generated/doctor-priya.dim_400x400.jpg",
    initials: "PD",
  },
  {
    name: "Dr. Neha Sharma",
    degree: "MD",
    specialty: "Psychiatry",
    experience: "8+ years",
    photo: "/assets/generated/doctor-neha.dim_400x400.jpg",
    initials: "NS",
  },
];

const testimonials: Testimonial[] = [
  {
    quote:
      "Dr. Anjali Nair helped me manage my diabetes with such care. The clinic's calming environment is a bonus.",
    author: "Sunita K.",
    initials: "SK",
  },
  {
    quote:
      "My son loves visiting Dr. Vikram! He's always patient and explains everything so clearly.",
    author: "Rajesh M.",
    initials: "RM",
  },
  {
    quote:
      "The mental wellness sessions with Dr. Neha gave me tools to handle stress. Truly life-changing.",
    author: "Priya S.",
    initials: "PS",
  },
];

// ─── Hooks ───────────────────────────────────────────────────────────────────
function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1 },
    );
    const elements = document.querySelectorAll(".section-fade");
    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
}

// ─── SVG Icons ───────────────────────────────────────────────────────────────
const LeafIcon = () => (
  <svg
    aria-hidden="true"
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </svg>
);

const HeartIcon = () => (
  <svg
    aria-hidden="true"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const StethoscopeIcon = () => (
  <svg
    aria-hidden="true"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
    <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
    <circle cx="20" cy="10" r="2" />
  </svg>
);

const BabyIcon = () => (
  <svg
    aria-hidden="true"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="9" cy="7" r="4" />
    <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    <path d="M21 21v-2a4 4 0 0 0-1-7.85" />
  </svg>
);

const WomanIcon = () => (
  <svg
    aria-hidden="true"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M12 14v7" />
    <path d="M9 19h6" />
  </svg>
);

const TherapyIcon = () => (
  <svg
    aria-hidden="true"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="5" r="2" />
    <path d="M6 20v-5l6-5 6 5v5" />
    <path d="M6 15h12" />
  </svg>
);

const BrainIcon = () => (
  <svg
    aria-hidden="true"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 3a3 3 0 0 0-3 3v.5A3.5 3.5 0 0 0 3 10v.5A3.5 3.5 0 0 0 6.5 14H9v7h2v-7h2v7h2v-7h2.5A3.5 3.5 0 0 0 21 10.5V10a3.5 3.5 0 0 0-3-3.45V6a3 3 0 0 0-3-3H9z" />
  </svg>
);

const CheckIcon = () => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ClockIcon = () => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const StarIcon = () => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const LocationIcon = () => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 15 19.79 19.79 0 0 1 1.93 6.5a2 2 0 0 1 1.99-2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.45A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
  </svg>
);

const PlayIcon = () => (
  <svg
    aria-hidden="true"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
  >
    <polygon points="5 3 19 12 5 21 5 3" fill="oklch(0.68 0.2 27)" />
  </svg>
);

// ─── Components ──────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: scrolled ? "white" : "white",
        boxShadow: scrolled
          ? "0 2px 16px rgba(0,0,0,0.08)"
          : "0 1px 0 rgba(0,0,0,0.06)",
        transition: "box-shadow 0.3s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 70,
        }}
      >
        {/* Logo */}
        <button
          type="button"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
            background: "none",
            border: "none",
            padding: 0,
          }}
          onClick={() => scrollTo("hero")}
        >
          <span style={{ color: "oklch(0.67 0.13 118)" }}>
            <LeafIcon />
          </span>
          <span
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: 20,
              color: "oklch(0.67 0.13 118)",
            }}
          >
            HealWell Clinic
          </span>
        </button>

        {/* Desktop Nav */}
        <nav
          style={{ display: "flex", gap: 32, alignItems: "center" }}
          className="hidden md:flex"
        >
          {[
            ["Services", "services"],
            ["Doctors", "doctors"],
            ["Why Us", "why-us"],
            ["Contact", "contact"],
          ].map(([label, id]) => (
            <button
              type="button"
              key={id}
              onClick={() => scrollTo(id)}
              data-ocid={`nav.${id.replace("-", "_")}.link`}
              style={{
                background: "none",
                border: "none",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
                fontSize: 15,
                color: "oklch(0.22 0 0)",
                cursor: "pointer",
                transition: "color 0.2s",
                padding: "4px 0",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "oklch(0.67 0.13 118)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "oklch(0.22 0 0)";
              }}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            className="btn-coral"
            onClick={() => scrollTo("contact")}
            data-ocid="nav.book_appointment.button"
          >
            Book Appointment
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="md:hidden"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 8,
          }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="oklch(0.22 0 0)"
            strokeWidth="2"
          >
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: "white",
              borderTop: "1px solid oklch(0.9 0.01 96)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "1rem 1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {[
                ["Services", "services"],
                ["Doctors", "doctors"],
                ["Why Us", "why-us"],
                ["Contact", "contact"],
              ].map(([label, id]) => (
                <button
                  type="button"
                  key={id}
                  onClick={() => scrollTo(id)}
                  style={{
                    background: "none",
                    border: "none",
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 500,
                    fontSize: 16,
                    color: "oklch(0.22 0 0)",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                className="btn-coral"
                style={{ width: "fit-content" }}
                onClick={() => scrollTo("contact")}
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        backgroundImage: "url(/assets/generated/hero-clinic.dim_1600x900.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        overflow: "hidden",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.38)",
        }}
      />

      {/* Floating organic shapes */}
      <div
        className="animate-drift-1"
        style={{
          position: "absolute",
          top: "15%",
          right: "20%",
          width: 180,
          height: 180,
          borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
          background: "rgba(136,176,75,0.15)",
          pointerEvents: "none",
        }}
      />
      <div
        className="animate-drift-2"
        style={{
          position: "absolute",
          bottom: "20%",
          right: "10%",
          width: 120,
          height: 120,
          borderRadius: "40% 60% 30% 70% / 60% 40% 60% 40%",
          background: "rgba(255,111,97,0.12)",
          pointerEvents: "none",
        }}
      />

      {/* Wellness Tip Badge */}
      <div
        style={{
          position: "absolute",
          top: 24,
          right: 24,
          background: "white",
          border: "2px solid oklch(0.68 0.2 27)",
          borderRadius: 12,
          padding: "10px 16px",
          fontSize: 13,
          fontFamily: "Poppins, sans-serif",
          fontWeight: 500,
          color: "oklch(0.22 0 0)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          maxWidth: 220,
          zIndex: 10,
        }}
      >
        🌿 Tip: Stay hydrated today
      </div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 1.5rem",
          width: "100%",
          zIndex: 5,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ maxWidth: 620 }}
        >
          {/* Pulsing heart */}
          <div
            className="animate-pulse-heart"
            style={{
              color: "oklch(0.68 0.2 27)",
              marginBottom: 16,
              display: "inline-block",
            }}
          >
            <HeartIcon />
          </div>

          <h1
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(36px, 5vw, 58px)",
              color: "white",
              lineHeight: 1.15,
              marginBottom: 12,
            }}
          >
            HealWell Clinic
          </h1>
          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 600,
              fontSize: "clamp(20px, 3vw, 28px)",
              color: "oklch(0.87 0.13 118)",
              marginBottom: 16,
            }}
          >
            Whole Health. Human Care.
          </p>
          <p
            style={{
              fontSize: 17,
              color: "rgba(255,255,255,0.88)",
              marginBottom: 36,
              lineHeight: 1.6,
              fontFamily: "Open Sans, sans-serif",
            }}
          >
            Expert care for the whole family in a calming environment
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button
              type="button"
              className="btn-coral"
              onClick={() =>
                document
                  .getElementById("services")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="hero.services.button"
            >
              Our Services
            </button>
            <button
              type="button"
              className="btn-outline-white"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="hero.book_appointment.button"
            >
              Book Appointment
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const services = [
  {
    icon: <StethoscopeIcon />,
    title: "General Medicine",
    desc: "Annual checkups, diabetes, hypertension, thyroid disorders, and comprehensive adult healthcare.",
  },
  {
    icon: <BabyIcon />,
    title: "Pediatrics",
    desc: "Vaccinations, growth monitoring, child nutrition, developmental screenings, and newborn care.",
  },
  {
    icon: <WomanIcon />,
    title: "Gynecology",
    desc: "Prenatal care, PCOS management, pap smears, family planning, and menopausal support.",
  },
  {
    icon: <TherapyIcon />,
    title: "Physiotherapy",
    desc: "Sports rehab, post-surgical recovery, back & neck pain, arthritis management.",
  },
  {
    icon: <BrainIcon />,
    title: "Mental Wellness",
    desc: "Anxiety counseling, stress management, child psychology, and couples therapy.",
  },
];

function ServicesSection() {
  return (
    <section
      id="services"
      style={{ background: "oklch(0.99 0.01 96)", padding: "80px 1.5rem" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          className="section-fade"
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: 13,
              color: "oklch(0.68 0.2 27)",
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
            }}
          >
            What We Offer
          </p>
          <h2
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 3.5vw, 40px)",
              color: "oklch(0.67 0.13 118)",
              marginBottom: 12,
            }}
          >
            Our Specialties
          </h2>
          <p
            style={{
              color: "oklch(0.5 0.02 96)",
              maxWidth: 520,
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Comprehensive care across five medical specialties, delivered with
            compassion and expertise.
          </p>
        </div>

        <div
          className="section-fade"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 24,
          }}
        >
          {services.map((s) => (
            <div
              key={s.title}
              className="service-card"
              data-ocid={`services.${s.title.toLowerCase().replace(/ /g, "_")}.card`}
              style={{
                background: "white",
                borderRadius: 16,
                padding: "32px 24px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
                transition: "all 0.3s ease",
                cursor: "default",
                borderLeft: "3px solid transparent",
              }}
            >
              <div
                className="service-icon"
                style={{
                  color: "oklch(0.67 0.13 118)",
                  marginBottom: 18,
                  transition: "color 0.3s ease",
                }}
              >
                {s.icon}
              </div>
              <h3
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 600,
                  fontSize: 17,
                  color: "oklch(0.22 0 0)",
                  marginBottom: 10,
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: "oklch(0.5 0.02 96)",
                  lineHeight: 1.6,
                }}
              >
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DoctorsSection() {
  const scrollToContact = (specialty: string) => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const sel = document.getElementById(
        "specialty-select",
      ) as HTMLSelectElement | null;
      if (sel) sel.value = specialty;
    }, 600);
  };

  return (
    <section
      id="doctors"
      style={{ background: "white", padding: "80px 1.5rem" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          className="section-fade"
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: 13,
              color: "oklch(0.68 0.2 27)",
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
            }}
          >
            Our Team
          </p>
          <h2
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 3.5vw, 40px)",
              color: "oklch(0.22 0 0)",
              marginBottom: 12,
            }}
          >
            Expert Team
          </h2>
          <p
            style={{
              color: "oklch(0.5 0.02 96)",
              maxWidth: 500,
              margin: "0 auto",
            }}
          >
            Meet our dedicated physicians committed to your health and
            wellbeing.
          </p>
        </div>

        <div
          className="section-fade"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 28,
          }}
        >
          {doctors.map((doc, i) => (
            <div
              key={doc.name}
              className="doctor-card"
              data-ocid={`doctors.item.${i + 1}`}
              style={{
                background: "white",
                borderRadius: 16,
                boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
                overflow: "hidden",
                transition: "all 0.3s ease",
                border: "1.5px solid transparent",
              }}
            >
              <img
                src={doc.photo}
                alt={doc.name}
                style={{
                  width: "100%",
                  height: 200,
                  objectFit: "cover",
                  objectPosition: "top",
                }}
              />
              <div style={{ padding: "20px 20px 24px" }}>
                <h3
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 700,
                    fontSize: 17,
                    color: "oklch(0.22 0 0)",
                    marginBottom: 4,
                  }}
                >
                  {doc.name}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: "oklch(0.67 0.13 118)",
                    fontWeight: 600,
                    marginBottom: 4,
                  }}
                >
                  {doc.degree} – {doc.specialty}
                </p>
                <p
                  style={{
                    fontSize: 12,
                    color: "oklch(0.5 0.02 96)",
                    marginBottom: 16,
                  }}
                >
                  {doc.experience} experience
                </p>
                <button
                  type="button"
                  className="btn-coral"
                  style={{ width: "100%", textAlign: "center" }}
                  onClick={() => scrollToContact(doc.specialty)}
                  data-ocid={`doctors.book_appointment.button.${i + 1}`}
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  const reasons = [
    {
      icon: <CheckIcon />,
      title: "Experienced Specialists",
      desc: "Highly qualified doctors with years of practice",
    },
    {
      icon: <HeartIcon />,
      title: "Compassionate Care",
      desc: "We listen and treat every patient with empathy",
    },
    {
      icon: <ClockIcon />,
      title: "Advanced Facilities",
      desc: "Modern equipment and comfortable environment",
    },
    {
      icon: <StarIcon />,
      title: "Holistic Approach",
      desc: "We treat the whole person, not just symptoms",
    },
    {
      icon: <LocationIcon />,
      title: "Convenient Location",
      desc: "Easy access with ample parking",
    },
  ];

  return (
    <section
      id="why-us"
      style={{ background: "oklch(0.99 0.01 96)", padding: "80px 1.5rem" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          className="section-fade"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 48,
            alignItems: "center",
          }}
        >
          {/* Left */}
          <div>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: 13,
                color: "oklch(0.68 0.2 27)",
                textTransform: "uppercase",
                letterSpacing: 2,
                marginBottom: 8,
              }}
            >
              Our Promise
            </p>
            <h2
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(26px, 3vw, 36px)",
                color: "oklch(0.22 0 0)",
                marginBottom: 32,
              }}
            >
              Why Choose HealWell?
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {reasons.map((r) => (
                <div
                  key={r.title}
                  style={{ display: "flex", gap: 16, alignItems: "flex-start" }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: "oklch(0.95 0.04 118)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "oklch(0.67 0.13 118)",
                      flexShrink: 0,
                    }}
                  >
                    {r.icon}
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: "Poppins, sans-serif",
                        fontWeight: 600,
                        fontSize: 15,
                        color: "oklch(0.22 0 0)",
                        marginBottom: 2,
                      }}
                    >
                      {r.title}
                    </p>
                    <p
                      style={{
                        fontSize: 14,
                        color: "oklch(0.5 0.02 96)",
                        lineHeight: 1.5,
                      }}
                    >
                      {r.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right – Virtual Tour */}
          <button
            type="button"
            aria-label="Virtual clinic tour"
            style={{
              position: "relative",
              borderRadius: 20,
              overflow: "hidden",
              boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
              cursor: "pointer",
              background: "none",
              border: "none",
              padding: 0,
              width: "100%",
            }}
          >
            <img
              src="/assets/generated/virtual-tour.dim_800x500.jpg"
              alt="Virtual Clinic Tour"
              style={{
                width: "100%",
                display: "block",
                objectFit: "cover",
                height: 340,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.3)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: "50%",
                  background: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                  marginBottom: 12,
                }}
              >
                <PlayIcon />
              </div>
              <p
                style={{
                  color: "white",
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 600,
                  fontSize: 16,
                  letterSpacing: 0.5,
                }}
              >
                Take a Tour
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

function WellnessTip() {
  return (
    <section style={{ padding: "48px 1.5rem", background: "white" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div
          className="section-fade"
          style={{
            background: "oklch(0.96 0.04 27)",
            border: "2px solid oklch(0.67 0.13 118)",
            borderRadius: 20,
            padding: "40px 48px",
            textAlign: "center",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.transform =
              "translateY(-4px)";
            (e.currentTarget as HTMLElement).style.boxShadow =
              "0 12px 32px rgba(136,176,75,0.2)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            (e.currentTarget as HTMLElement).style.boxShadow = "none";
          }}
        >
          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: 20,
              color: "oklch(0.67 0.13 118)",
              marginBottom: 12,
            }}
          >
            🌿 Wellness Tip of the Day
          </p>
          <p
            style={{
              fontSize: 17,
              color: "oklch(0.22 0 0)",
              lineHeight: 1.7,
              fontFamily: "Open Sans, sans-serif",
              maxWidth: 560,
              margin: "0 auto",
            }}
          >
            Take 5 deep breaths before every meal to support digestion and
            reduce stress. A moment of mindfulness transforms every bite.
          </p>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused]);

  return (
    <section
      id="testimonials"
      style={{ background: "white", padding: "80px 1.5rem" }}
    >
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div
          className="section-fade"
          style={{ textAlign: "center", marginBottom: 48 }}
        >
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: 13,
              color: "oklch(0.68 0.2 27)",
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
            }}
          >
            Patient Stories
          </p>
          <h2
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 3.5vw, 40px)",
              color: "oklch(0.22 0 0)",
            }}
          >
            What Our Patients Say
          </h2>
        </div>

        <div
          className="section-fade"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          data-ocid="testimonials.panel"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              style={{
                background: "oklch(0.99 0.01 96)",
                borderRadius: 20,
                padding: "40px 44px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.07)",
                position: "relative",
                minHeight: 220,
              }}
            >
              {/* Big quote mark */}
              <span
                style={{
                  position: "absolute",
                  top: 16,
                  left: 28,
                  fontSize: 80,
                  lineHeight: 1,
                  color: "oklch(0.68 0.2 27)",
                  opacity: 0.25,
                  fontFamily: "Georgia, serif",
                  pointerEvents: "none",
                }}
              >
                &ldquo;
              </span>
              <div style={{ paddingTop: 20 }}>
                <p
                  style={{
                    fontSize: 17,
                    lineHeight: 1.7,
                    color: "oklch(0.3 0 0)",
                    marginBottom: 24,
                    fontStyle: "italic",
                    fontFamily: "Open Sans, sans-serif",
                  }}
                >
                  &ldquo;{testimonials[active].quote}&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: "oklch(0.67 0.13 118)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                    }}
                  >
                    {testimonials[active].initials}
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: "Poppins, sans-serif",
                        fontWeight: 700,
                        fontSize: 15,
                        color: "oklch(0.22 0 0)",
                      }}
                    >
                      {testimonials[active].author}
                    </p>
                    <div
                      style={{ display: "flex", gap: 2, alignItems: "center" }}
                    >
                      {["s1", "s2", "s3", "s4", "s5"].map((sk) => (
                        <span
                          key={sk}
                          style={{ color: "oklch(0.75 0.18 80)", fontSize: 14 }}
                        >
                          ★
                        </span>
                      ))}
                      <span
                        style={{
                          marginLeft: 8,
                          fontSize: 11,
                          background: "oklch(0.95 0.04 118)",
                          color: "oklch(0.5 0.1 118)",
                          borderRadius: 9999,
                          padding: "2px 10px",
                          fontWeight: 600,
                        }}
                      >
                        Verified Patient
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 10,
              marginTop: 24,
            }}
          >
            {testimonials.map((t, i) => (
              <button
                type="button"
                key={t.author}
                onClick={() => setActive(i)}
                data-ocid={`testimonials.toggle.${(i + 1) as 1 | 2 | 3}`}
                style={{
                  width: i === active ? 28 : 10,
                  height: 10,
                  borderRadius: 9999,
                  background:
                    i === active ? "oklch(0.68 0.2 27)" : "oklch(0.85 0.02 96)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0,
                }}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    specialty: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 10,
    border: "1.5px solid oklch(0.88 0.02 96)",
    fontSize: 14,
    fontFamily: "Open Sans, sans-serif",
    background: "white",
    color: "oklch(0.22 0 0)",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section
      id="contact"
      style={{ background: "oklch(0.99 0.01 96)", padding: "80px 1.5rem" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          className="section-fade"
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: 13,
              color: "oklch(0.68 0.2 27)",
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
            }}
          >
            Get In Touch
          </p>
          <h2
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 3.5vw, 40px)",
              color: "oklch(0.22 0 0)",
            }}
          >
            Book an Appointment
          </h2>
        </div>

        <div
          className="section-fade"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 48,
          }}
        >
          {/* Form */}
          <div
            style={{
              background: "white",
              borderRadius: 20,
              padding: "36px 32px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.07)",
            }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                data-ocid="contact.success_state"
                style={{ textAlign: "center", padding: "40px 20px" }}
              >
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <h3
                  style={{
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    fontSize: 22,
                    color: "oklch(0.67 0.13 118)",
                    marginBottom: 8,
                  }}
                >
                  Appointment Requested!
                </h3>
                <p style={{ color: "oklch(0.5 0.02 96)", lineHeight: 1.6 }}>
                  Thank you {form.name}! We'll confirm your appointment within 2
                  hours. You'll receive a call at {form.phone}.
                </p>
                <button
                  type="button"
                  className="btn-coral"
                  style={{ marginTop: 24 }}
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      phone: "",
                      email: "",
                      date: "",
                      specialty: "",
                      message: "",
                    });
                  }}
                >
                  Book Another
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                  }}
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      style={{
                        display: "block",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "oklch(0.4 0.01 96)",
                        marginBottom: 6,
                      }}
                    >
                      Full Name *
                    </label>
                    <input
                      required
                      id="contact-name"
                      type="text"
                      placeholder="Priya Sharma"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      style={inputStyle}
                      data-ocid="contact.name.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      style={{
                        display: "block",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "oklch(0.4 0.01 96)",
                        marginBottom: 6,
                      }}
                    >
                      Phone *
                    </label>
                    <input
                      required
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      style={inputStyle}
                      data-ocid="contact.phone.input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    style={{
                      display: "block",
                      fontSize: 13,
                      fontWeight: 600,
                      color: "oklch(0.4 0.01 96)",
                      marginBottom: 6,
                    }}
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    style={inputStyle}
                    data-ocid="contact.email.input"
                  />
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                  }}
                >
                  <div>
                    <label
                      htmlFor="contact-date"
                      style={{
                        display: "block",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "oklch(0.4 0.01 96)",
                        marginBottom: 6,
                      }}
                    >
                      Preferred Date
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      value={form.date}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, date: e.target.value }))
                      }
                      style={inputStyle}
                      data-ocid="contact.date.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="specialty-select"
                      style={{
                        display: "block",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "oklch(0.4 0.01 96)",
                        marginBottom: 6,
                      }}
                    >
                      Specialty
                    </label>
                    <select
                      id="specialty-select"
                      value={form.specialty}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, specialty: e.target.value }))
                      }
                      style={{ ...inputStyle, cursor: "pointer" }}
                      data-ocid="contact.specialty.select"
                    >
                      <option value="">Select…</option>
                      <option value="General Medicine">General Medicine</option>
                      <option value="Pediatrics">Pediatrics</option>
                      <option value="Gynecology">Gynecology</option>
                      <option value="Physiotherapy">Physiotherapy</option>
                      <option value="Mental Wellness">Mental Wellness</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    style={{
                      display: "block",
                      fontSize: 13,
                      fontWeight: 600,
                      color: "oklch(0.4 0.01 96)",
                      marginBottom: 6,
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Briefly describe your concern..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    style={{ ...inputStyle, resize: "vertical" }}
                    data-ocid="contact.message.textarea"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-coral"
                  disabled={submitting}
                  style={{
                    width: "100%",
                    padding: "14px",
                    fontSize: 15,
                    marginTop: 4,
                  }}
                  data-ocid="contact.submit.button"
                >
                  {submitting ? "Booking..." : "Book Appointment"}
                </button>
              </form>
            )}
          </div>

          {/* Info + Map */}
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div
              style={{
                background: "white",
                borderRadius: 20,
                padding: "28px 28px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.07)",
              }}
            >
              <h3
                style={{
                  fontFamily: "Poppins",
                  fontWeight: 700,
                  fontSize: 18,
                  color: "oklch(0.22 0 0)",
                  marginBottom: 20,
                }}
              >
                Contact Info
              </h3>
              {[
                { icon: <PhoneIcon />, text: "+91 98765 43210" },
                { icon: <MailIcon />, text: "hello@healwellclinic.com" },
                {
                  icon: <ClockIcon />,
                  text: "Mon–Sat: 9:00 AM – 8:00 PM | Sunday: Closed",
                },
                {
                  icon: <LocationIcon />,
                  text: "123 Green Valley Road, Koregaon Park, Pune – 411001",
                },
              ].map((item) => (
                <div
                  key={item.text}
                  style={{
                    display: "flex",
                    gap: 14,
                    alignItems: "flex-start",
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      color: "oklch(0.67 0.13 118)",
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    {item.icon}
                  </div>
                  <p
                    style={{
                      fontSize: 14,
                      color: "oklch(0.35 0.01 96)",
                      lineHeight: 1.5,
                    }}
                  >
                    {item.text}
                  </p>
                </div>
              ))}

              {/* Social */}
              <div style={{ display: "flex", gap: 14, marginTop: 20 }}>
                {[
                  {
                    icon: <InstagramIcon />,
                    href: "https://instagram.com/healwellclinic",
                    label: "Instagram",
                  },
                  {
                    icon: <FacebookIcon />,
                    href: "https://facebook.com/healwellclinic",
                    label: "Facebook",
                  },
                  {
                    icon: <YoutubeIcon />,
                    href: "https://youtube.com/healwellclinic",
                    label: "YouTube",
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: "oklch(0.95 0.04 118)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "oklch(0.67 0.13 118)",
                      transition: "background 0.2s, color 0.2s",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background =
                        "oklch(0.68 0.2 27)";
                      (e.currentTarget as HTMLElement).style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background =
                        "oklch(0.95 0.04 118)";
                      (e.currentTarget as HTMLElement).style.color =
                        "oklch(0.67 0.13 118)";
                    }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Map */}
            <div
              style={{
                borderRadius: 20,
                overflow: "hidden",
                boxShadow: "0 8px 32px rgba(0,0,0,0.07)",
              }}
            >
              <iframe
                title="HealWell Clinic Location"
                src="https://maps.google.com/maps?q=Koregaon+Park,+Pune&output=embed"
                width="100%"
                height="240"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer
      style={{
        background: "oklch(0.22 0 0)",
        color: "white",
        padding: "60px 1.5rem 0",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 48,
            paddingBottom: 48,
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 12,
              }}
            >
              <span style={{ color: "oklch(0.67 0.13 118)" }}>
                <LeafIcon />
              </span>
              <span
                style={{
                  fontFamily: "Poppins",
                  fontWeight: 700,
                  fontSize: 18,
                  color: "oklch(0.87 0.13 118)",
                }}
              >
                HealWell Clinic
              </span>
            </div>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: 14,
                color: "oklch(0.68 0.2 27)",
                marginBottom: 12,
              }}
            >
              Whole Health. Human Care.
            </p>
            <p
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.7,
                maxWidth: 260,
              }}
            >
              A holistic healthcare center dedicated to your complete wellbeing
              – body, mind, and spirit.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontFamily: "Poppins",
                fontWeight: 700,
                fontSize: 15,
                marginBottom: 20,
                color: "white",
              }}
            >
              Quick Links
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                ["Services", "services"],
                ["Doctors", "doctors"],
                ["Why Us", "why-us"],
                ["Contact", "contact"],
              ].map(([label, id]) => (
                <button
                  type="button"
                  key={id}
                  onClick={() => scrollTo(id)}
                  data-ocid={`footer.${id.replace("-", "_")}.link`}
                  style={{
                    background: "none",
                    border: "none",
                    color: "rgba(255,255,255,0.65)",
                    cursor: "pointer",
                    textAlign: "left",
                    fontSize: 14,
                    fontFamily: "Open Sans, sans-serif",
                    transition: "color 0.2s",
                    padding: 0,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "oklch(0.87 0.13 118)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "rgba(255,255,255,0.65)";
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4
              style={{
                fontFamily: "Poppins",
                fontWeight: 700,
                fontSize: 15,
                marginBottom: 8,
                color: "white",
              }}
            >
              Stay Healthy
            </h4>
            <p
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.6)",
                marginBottom: 16,
                lineHeight: 1.6,
              }}
            >
              Subscribe for wellness tips and clinic updates.
            </p>
            {subscribed ? (
              <p
                style={{
                  color: "oklch(0.87 0.13 118)",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                ✓ You're subscribed!
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubscribed(true);
                }}
                style={{ display: "flex", gap: 8 }}
              >
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-ocid="footer.newsletter.input"
                  style={{
                    flex: 1,
                    padding: "10px 14px",
                    borderRadius: 9999,
                    border: "1px solid rgba(255,255,255,0.2)",
                    background: "rgba(255,255,255,0.1)",
                    color: "white",
                    fontSize: 13,
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  className="btn-coral"
                  style={{ padding: "10px 18px", fontSize: 13 }}
                  data-ocid="footer.newsletter.submit_button"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            padding: "20px 0",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
            © {year} HealWell Clinic. All rights reserved. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "oklch(0.87 0.13 118)", textDecoration: "none" }}
            >
              caffeine.ai
            </a>
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            {[
              {
                icon: <InstagramIcon />,
                href: "https://instagram.com/healwellclinic",
                label: "Instagram",
              },
              {
                icon: <FacebookIcon />,
                href: "https://facebook.com/healwellclinic",
                label: "Facebook",
              },
              {
                icon: <YoutubeIcon />,
                href: "https://youtube.com/healwellclinic",
                label: "YouTube",
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{
                  color: "rgba(255,255,255,0.5)",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "oklch(0.87 0.13 118)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  useScrollAnimation();

  return (
    <div
      style={{
        fontFamily: "Open Sans, sans-serif",
        color: "oklch(0.22 0 0)",
        background: "oklch(0.99 0.01 96)",
      }}
    >
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <DoctorsSection />
        <WellnessTip />
        <TestimonialsSection />
        <WhyUsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
