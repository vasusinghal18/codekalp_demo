import { useState, useEffect, useRef } from "react";
import "./App.css";
import CourseDetails from "./CourseDetails";
import ContactUs from "./ContactUs";


/* ── Countdown Hook ─────────────────────────────────────────────────── */
function useCountdown(targetDate) {
  const calc = () => {
    const diff = Math.max(0, new Date(targetDate) - Date.now());
    return {
      days: String(Math.floor(diff / 86400000)).padStart(2, "0"),
      hours: String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0"),
      minutes: String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0"),
      seconds: String(Math.floor((diff % 60000) / 1000)).padStart(2, "0"),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* ── Logo SVG ───────────────────────────────────────────────────────── */
function LogoIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
      <rect width="34" height="34" rx="8" fill="url(#lg)" />
      <path d="M9 12L5 17L9 22" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25 12L29 17L25 22" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 9L15 25" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6c47ff" />
          <stop offset="1" stopColor="#9b37ff" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ── Check Icon ─────────────────────────────────────────────────────── */
function CheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="11" cy="11" r="10" fill="#22c55e" />
      <path d="M7 11.5L9.5 14L15 9" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RocketIcon({ color = "#3b82f6" }) {
  return (
    <div className="feature-icon" style={{ borderColor: color, boxShadow: `0 0 15px ${color}44` }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-4 5-4" />
        <path d="M12 15v5s3.03-.55 5-2c2.2-1.62 4-5 4-5" />
      </svg>
    </div>
  );
}

function CalendarIcon({ color = "#f43f5e" }) {
  return (
    <div className="feature-icon" style={{ borderColor: color }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" />
        <path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" />
      </svg>
    </div>
  );
}

function QuickLink({ label }) {
  return (
    <button className="quick-link-btn">
      <span>{label}</span>
      <span className="ql-arrow">↗</span>
    </button>
  );
}

function CourseCard({ tag, title, desc, isNew, onClick }) {
  return (
    <div className="course-card">
      {isNew && <span className="new-badge new-badge--abs">New</span>}
      <div className="course-thumb image-placeholder">
        <span className="thumb-label">{title}</span>
      </div>
      <div className="course-body">
        <span className="course-tag">{tag}</span>
        <h3 className="course-title">{title}</h3>
        <p className="course-desc">{desc}</p>
        <button className="course-btn" onClick={onClick}>Go to Course →</button>
      </div>
    </div>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="stat-card">
      <span className="stat-val">{value}</span>
      <span className="stat-lbl">{label}</span>
    </div>
  );
}

function SocialCard({ icon, label, sub, color }) {
  return (
    <div className="social-card" style={{ "--sc": color }}>
      <div className="social-icon">{icon}</div>
      <div>
        <p className="social-name">{label}</p>
        <p className="social-sub">{sub}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState("home");
  const [bannerVisible, setBannerVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const target = useRef(new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString()).current;
  const timer = useCountdown(target);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const copyCoupon = () => {
    navigator.clipboard?.writeText("SUMM30").catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const navLinks = ["Home", "Courses", "DevChallenge", "Fruitbox Flex", "Quick Compiler", "Core Subjects", "Mock Tests", "Contact", "Articles"];
  const quickLinks = ["Agentic AI", "Kubernetes", "DevOps Bridge", "LangGraph", "FastAPI Service", "Langfuse Trace", "Helm v3 Deploy"];
  
  const features = [
    { icon: <CalendarIcon color="#f43f5e" />, title: "Live Hands-On Bootcamp", desc: "Build a fully operational diagnostic AI agent (drishti) deployed on production Kubernetes." },
    { icon: <RocketIcon color="#22c55e" />, title: "Next-Gen Engineering Skills", desc: "Master the cutting-edge fusion of autonomous agentic systems and cloud-native DevOps." },
  ];

  const testimonials = [
    { name: 'Parth Singh', role: 'DevOps Engineer', text: 'Building drishti was an absolute game changer. Understanding how to connect LangGraph to a Kubernetes cluster via an MCP server demystified AI agents for me completely!' },
    { name: 'Vedant Jain', role: 'Software Engineer', text: 'This is the only bootcamp that teaches production deployment of AI systems. Containerising our agent and deploying it via Helm charts made it feel like a real product.' },
    { name: 'Rishi Kant', role: 'Backend Developer', text: 'The session breakdown of concept then hands-on building is perfect. I had drishti running inside my local Minikube cluster and tracing on Langfuse on day one!' }
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(slideTimer);
  }, [testimonials.length]);

  const courses = [
    { tag: "AI + DevOps", isNew: true, title: "Agentic AI + DevOps Bootcamp", desc: "Build drishti — a fully working AI agent that connects to real K8s, diagnoses pods, and runs via Helm." }
  ];

  if (currentView === "course") {
    return <CourseDetails onBack={() => setCurrentView("home")} />;
  }
  
  if (currentView === "contact") {
    return <ContactUs onBack={() => setCurrentView("home")} />;
  }

  return (
    <div className="app">
      {bannerVisible && (
        <div className="ann-banner">
          <div className="ann-inner">
            <span className="ann-emoji">🎊</span>
            <span className="ann-text">SUMMER Sale is LIVE! Use coupon code "SUMM30" to avail 30% OFF</span>
            <button className="ann-coupon" onClick={copyCoupon}>{copied ? "✓ Copied!" : "SUMM30"}</button>
          </div>
          <button className="ann-close" onClick={() => setBannerVisible(false)}>✕</button>
        </div>
      )}

      <nav className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
        <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); setCurrentView("home"); }}>
          <LogoIcon />
          <span className="logo-text"><span className="logo-code">CODE</span><span className="logo-help"> KALP</span></span>
        </a>
        <button className="hamburger" onClick={() => setMenuOpen(true)} aria-label="Open menu"><span /><span /><span /></button>
      </nav>

      <div className={`menu-overlay${menuOpen ? " menu-overlay--open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu-top">
          <a href="#" className="nav-logo" onClick={() => { setMenuOpen(false); setCurrentView("home"); }}>
            <LogoIcon /><span className="logo-text"><span className="logo-code">CODE</span><span className="logo-help"> KALP</span></span>
          </a>
          <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Close">✕</button>
        </div>
        <nav className="menu-links">
          <a 
            href="#" 
            className="menu-link" 
            onClick={(e) => {
              e.preventDefault();
              setCurrentView("course");
              setMenuOpen(false);
            }}
          >
            Course Details
          </a>
          <a 
            href="#" 
            className="menu-link" 
            onClick={(e) => {
              e.preventDefault();
              setCurrentView("contact");
              setMenuOpen(false);
            }}
          >
            Contact Us
          </a>
        </nav>
        <div className="menu-footer"><button className="menu-login">Login</button></div>
      </div>

      <section className="hero">
        <h1 className="hero-title">Design<span className="dot">.</span>Deploy<span className="dot">.</span>Diagnose</h1>
        <div className="hero-divider"><span className="divider-line" /><span className="divider-dot" /><span className="divider-line" /></div>

        <div className="supreme-card">
          <h2 className="supreme-title">AI + DevOps <span className="red">BOOTCAMP</span> is finally LIVE</h2>
          <div className="countdown">
            {[["days", "DAYS"], ["hours", "HOURS"], ["minutes", "MINUTES"], ["seconds", "SECONDS"]].map(([k, l]) => (
              <div key={k} className="countdown-box"><span className="countdown-val">{timer[k]}</span><span className="countdown-lbl">{l}</span></div>
            ))}
          </div>
          <div className="supreme-thumb-wrap">
            <span className="new-badge new-badge--abs">New</span>
            <div className="supreme-thumb image-placeholder">
              <div className="thumb-content">
                <span className="thumb-top">Agentic AI</span><span className="thumb-main">drishti</span>
                <div className="thumb-logos">
                  <span className="tl meta">P</span><span className="tl amz">y</span><span className="tl apl">🤖</span><span className="tl net">K</span><span className="tl goog">8</span>
                </div>
              </div>
            </div>
          </div>
          <p className="supreme-course-name">Build Your Own AI-Powered Kubernetes Diagnostic Agent</p>
          <ul className="feature-checks">
            {[
              ["8 Weekend", "Sessions · 2 Hours Each"],
              ["drishti AI Agent", "built from scratch using LangGraph"],
              ["Connects Live", "to inspect Kubernetes clusters autonomously"],
              ["Diagnoses failures", "like CrashLoopBackOff & OOMKilled"],
              ["Full tracing", "observability via Langfuse UI"],
              ["Helm & Docker", "deployment in production K8s"]
            ].map(([bold, rest]) => (
              <li key={bold} className="check-item"><CheckIcon /><span><strong>{bold}</strong> {rest}</span></li>
            ))}
          </ul>
          <button className="btn-red btn-full" onClick={() => setCurrentView("course")}>Explore Bootcamp</button>
        </div>
      </section>

      <section className="quick-links-section">
        <div className="ql-grid">{quickLinks.map((l) => <QuickLink key={l} label={l} />)}</div>
      </section>


      <section className="about-section">
        <div className="about-badge">📈</div>
        <p className="about-eyebrow">Who are We</p>
        <h2 className="about-title">Bridging the Gap<br />between AI &amp; Infrastructure</h2>
        <p className="about-desc">Unveil the essence of CodeKalp: a forward-thinking platform dedicated to bridging the gap between Agentic AI and Cloud Infrastructure. We empower engineers to build, deploy, and scale production-grade AI systems.</p>
        <button className="btn-purple">Let's Connect</button>
      </section>

      <section className="why-section">
        <RocketIcon color="#3b82f6" />
        <p className="section-eyebrow">Why We're Your</p>
        <h2 className="section-title">Best Code Learning Choice?</h2>
        <p className="section-desc">Choose CodeKalp for an unparalleled coding experience.</p>
        <button className="btn-purple" style={{ marginBottom: "40px" }}>Let's Connect</button>
        <div className="features-grid">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <div style={{ marginBottom: "10px" }}>{f.icon}</div>
              <h4 className="feature-title">{f.title}</h4>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="advantages-section">
        <h2 className="section-title">CodeKalp Advantages: Your Competitive Edge</h2>
        <p className="section-desc">Explore the unique benefits that set CodeKalp apart, giving you the competitive edge in your coding endeavors.</p>
        <div className="advantages-list">
          {["Live 8-Session Hands-on Coding", "Production-grade Docker & Helm packaging", "Real cluster Kubernetes diagnostics", "Observability tracing via Langfuse"].map((adv) => (
            <div key={adv} className="advantage-item"><span>{adv}</span><CheckIcon /></div>
          ))}
        </div>
        <div className="advantage-img image-placeholder" style={{ height: "200px" }}><span style={{ color: "#4b5563" }}>drishti Observability Flow</span></div>
      </section>

      <section className="testimonial-section">
        <h2 className="testimonial-title">What our Student Says</h2>
        <p className="testimonial-desc">Discover inspiration and insights through recent reviews from our students. Their success stories reflect the transformative journey of learning and growth with CodeKalp.</p>
        <div className="testimonial-container">
          <div className="testimonial-track" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
            {testimonials.map((t, idx) => (
              <div key={idx} className="testimonial-slide">
                <div className="testimonial-card">
                  <div className="testimonial-header">
                    <div className="testimonial-avatar image-placeholder" style={{ width: "48px", height: "48px", background: "#111" }}>
                      <span style={{ fontSize: "10px" }}>👤</span>
                    </div>
                    <div className="testimonial-info"><h4>{t.name}</h4><span>{t.role}</span></div>
                  </div>
                  <p className="testimonial-text">{t.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="testimonial-dots">
            {testimonials.map((_, idx) => (
              <button key={idx} className={`dot-btn ${idx === activeSlide ? 'active' : ''}`} onClick={() => setActiveSlide(idx)} />
            ))}
          </div>
        </div>
      </section>



      <section className="courses-section">
        <p className="section-eyebrow">Our Courses</p>
        <h2 className="section-title">Learn from the Best</h2>
        <div className="courses-list">{courses.map((c) => <CourseCard key={c.title} {...c} onClick={() => setCurrentView("course")} />)}</div>
      </section>


      <footer className="footer">
        <div className="footer-logo">
          <LogoIcon /><span className="logo-text"><span className="logo-code">CODE</span><span className="logo-help"> KALP</span></span>
        </div>
        <div className="footer-cols">
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {["Home", "Courses", "Labs", "Articles", "Tutorials", "Contact"].map((l) => (
                <li key={l}>
                  <a 
                    href="#" 
                    onClick={(e) => { 
                      e.preventDefault(); 
                      if (l === "Contact") {
                        setCurrentView("contact");
                      } else if (l === "Courses") {
                        setCurrentView("home");
                        setTimeout(() => {
                          document.querySelector(".courses-section")?.scrollIntoView({ behavior: "smooth" });
                        }, 150);
                      } else {
                        setCurrentView("home"); 
                      }
                    }}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col"><h4>Legal</h4><ul>{["Privacy Policy", "Terms of use", "Refund & Cancellation Policy"].map((l) => <li key={l}><a href="#">{l}</a></li>)}</ul></div>
        </div>
        <div className="footer-contact"><h4>GET IN TOUCH</h4><a href="mailto:Support@Codekalp.in" className="footer-email"><span>✉</span> Support@Codekalp.in</a></div>
        <div className="footer-bottom">Copyright © 2026 Sorting Code Kalp Technologies Pvt Ltd. All Rights Reserved.</div>
      </footer>
    </div>
  );
}
