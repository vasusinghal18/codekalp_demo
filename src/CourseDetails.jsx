import React, { useState } from 'react';
import './CourseDetails.css';

// SVG Icons
function CheckCircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function ChevronDownIcon({ expanded }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5v-15z" />
    </svg>
  );
}

const sessions = [
  {
    num: 1,
    title: "Python + Dev Setup",
    desc: "Set up your environment, write your first FastAPI service, get Minikube running locally."
  },
  {
    num: 2,
    title: "LLMs + Tool Calling",
    desc: "Learn how GPT-4o calls functions — build the tool loop manually before using any framework."
  },
  {
    num: 3,
    title: "LangChain + LangGraph",
    desc: "Build a real ReAct agent with multi-turn memory using LangGraph's state machine."
  },
  {
    num: 4,
    title: "Kubernetes + Broken Apps",
    desc: "Deploy intentionally broken apps to Minikube and diagnose them with kubectl."
  },
  {
    num: 5,
    title: "MCP + K8s Bridge",
    desc: "Connect your agent to the live cluster via an MCP server — no more mocks."
  },
  {
    num: 6,
    title: "drishti Full Build",
    desc: "Wire everything together — a working diagnostic agent accessible via HTTP."
  },
  {
    num: 7,
    title: "Langfuse Tracing",
    desc: "Instrument drishti — watch every reasoning step appear in the Langfuse UI."
  },
  {
    num: 8,
    title: "Docker + Helm + Capstone",
    desc: "Containerise and deploy drishti to Minikube — live demo, full end-to-end testing."
  }
];

const diagnoses = [
  { name: "CrashLoopBackOff", look: "A pod keeps restarting and never stays up", how: "Reads logs, finds the startup error" },
  { name: "OOMKilled", look: "An app crashes because it ran out of memory", how: "Inspects the pod's last state and memory limits" },
  { name: "ImagePullBackOff", look: "A pod can't start because the image doesn't exist", how: "Reads cluster events for the pull error" },
  { name: "Pending Pod", look: "A pod is stuck and never gets scheduled", how: "Checks node resources and scheduler events" },
  { name: "Service Unreachable", look: "Your app is running but can't be reached", how: "Checks service selectors and endpoint wiring" }
];

const techStack = [
  { name: "Language", value: "Python 3.11" },
  { name: "LLM", value: "OpenAI GPT-4o" },
  { name: "Agent Framework", value: "LangChain + LangGraph" },
  { name: "Kubernetes", value: "Minikube (local cluster)" },
  { name: "K8s Tools", value: "kubectl-mcp-server via MCP" },
  { name: "Observability", value: "Langfuse" },
  { name: "API", value: "FastAPI" },
  { name: "Containers", value: "Docker" },
  { name: "Deployment", value: "Helm v3" }
];

const skills = [
  { name: "Agentic AI", desc: "Build AI agents that reason, use tools, and take actions autonomously." },
  { name: "DevOps / K8s", desc: "Deploy, manage, and diagnose applications on Kubernetes." },
  { name: "LLM Engineering", desc: "Work with OpenAI's API, tool calling, and structured outputs." },
  { name: "Observability", desc: "Trace and monitor every decision your AI agent makes." },
  { name: "Production Packaging", desc: "Containerise and deploy your agent using Docker and Helm." }
];

export default function CourseDetails({ onBack }) {
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeSession, setActiveSession] = useState(null);

  const toggleSession = (index) => {
    setActiveSession(activeSession === index ? null : index);
  };

  return (
    <div className="course-page">
      {/* Back Button */}
      <div className="course-nav">
        <button onClick={onBack} className="btn-back">← Back to CodeKalp</button>
      </div>

      {/* Hero Section */}
      <section className="course-hero">
        <div className="hero-content">
          <h1 className="course-title">Agentic AI + DevOps Bootcamp</h1>
          <p className="course-subtitle">Build <strong>drishti</strong> — Your Own AI-Powered Kubernetes Diagnostic Agent</p>
          
          <div className="course-badges">
            <span className="badge badge-green">8 Weekend Sessions</span>
            <span className="badge badge-blue">FastAPI + LangGraph</span>
            <span className="badge badge-rating"><StarIcon /> 4.9 Rating</span>
          </div>
          
          <div className="pricing-card">
            <h3 className="pricing-heading">What You Will Build (drishti):</h3>
            <ul className="pricing-features">
              <li><CheckCircleIcon /> Connects to a real Kubernetes cluster and inspects it live</li>
              <li><CheckCircleIcon /> Uses GPT-4o to reason about what is broken and why</li>
              <li><CheckCircleIcon /> Diagnoses real failures like CrashLoopBackOff & OOMKilled</li>
              <li><CheckCircleIcon /> Records every decision with full tracing via Langfuse</li>
              <li><CheckCircleIcon /> Runs containerised on Kubernetes using Helm</li>
            </ul>
            <div className="price-row">
              <span className="price-active">₹4,999</span>
              <span className="price-original">₹9,999</span>
            </div>
            <button className="btn-buy" onClick={() => alert("Registration for Batch 1 opening soon!")}>Enroll Now</button>
          </div>
        </div>
      </section>

      {/* Why This Bootcamp */}
      <section className="course-about-section">
        <h2 className="section-title">Why This Bootcamp?</h2>
        <p className="about-text">
          The AI industry is moving fast. Companies are not just looking for people who can use AI tools — they want engineers who can build them. This bootcamp teaches you to combine two of the most in-demand skill sets right now: Agentic AI & DevOps.
        </p>

        <div className="skills-grid">
          {skills.map((skill, idx) => (
            <div key={idx} className="skill-card">
              <span className="skill-title">{skill.name}</span>
              <p className="skill-desc">{skill.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="tech-stack-section" style={{ padding: '40px 20px', borderTop: '1px solid #1e293b' }}>
        <h2 className="section-title">Tech Stack You Will Master</h2>
        <p className="section-desc">You will touch every one of these. No black boxes.</p>
        <div className="tech-stack-grid">
          {techStack.map((tech, idx) => (
            <div key={idx} className="tech-item-card">
              <span className="tech-label">{tech.name}</span>
              <span className="tech-value">{tech.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* What drishti Diagnoses */}
      <section className="diagnoses-section" style={{ padding: '40px 20px', borderTop: '1px solid #1e293b' }}>
        <h2 className="section-title">What Will drishti Diagnose?</h2>
        <p className="section-desc">By the end of the bootcamp, your agent will handle all of these scenarios automatically:</p>
        <div className="diagnoses-list-custom">
          {diagnoses.map((diag, idx) => (
            <div key={idx} className="diag-card">
              <div className="diag-header">
                <span className="diag-badge">{diag.name}</span>
              </div>
              <div className="diag-detail">
                <strong>Symptoms:</strong> {diag.look}
              </div>
              <div className="diag-solution">
                <strong>AI Reasoner:</strong> {diag.how}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum / Journey */}
      <section className="course-modules-section">
        <h2 className="section-title">The 8-Session Journey</h2>
        <p className="section-desc">Immerse yourself in a wealth of knowledge with our comprehensive course content.</p>
        
        <div className="accordion-wrapper">
          {sessions.map((session, idx) => (
            <div key={idx} className="accordion-item">
              <div className="accordion-header" onClick={() => toggleSession(idx)}>
                <span className="accordion-title">Session #{session.num}: {session.title}</span>
                <ChevronDownIcon expanded={activeSession === idx} />
              </div>
              {activeSession === idx && (
                <div className="accordion-body">
                  <div className="lecture-item">
                    <div className="lecture-left">
                      <div className="lecture-icon"><BookIcon /></div>
                      <span className="lecture-title">{session.desc}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Format */}
      <section className="format-section" style={{ padding: '40px 20px', borderTop: '1px solid #1e293b' }}>
        <h2 className="section-title">Bootcamp Format</h2>
        <div className="format-grid">
          <div className="format-item">
            <strong>Duration:</strong> 2 months
          </div>
          <div className="format-item">
            <strong>Sessions:</strong> 8 weekend classes
          </div>
          <div className="format-item">
            <strong>Time per Session:</strong> 2 hours
          </div>
          <div className="format-item">
            <strong>Mode:</strong> Live, interactive, hands-on
          </div>
        </div>
        <p className="format-note" style={{ marginTop: '20px', color: '#94a3b8', fontSize: '14px', lineHeight: '1.6' }}>
          <strong>Session Breakdown:</strong> 30 min concept → 60 min hands-on → 15 min debug → 15 min recap.
          Every session has a clear exit criterion — something working on your machine before you log off.
        </p>
      </section>

      {/* Instructor */}
      <section className="instructor-section">
        <h2 className="section-title">About the Instructor</h2>
        
        <div className="instructor-card">
          <div className="instructor-header">
            <div className="instructor-avatar image-placeholder">
              <span className="avatar-icon">👤</span>
            </div>
            <div className="instructor-info">
              <h3>Sankalp Saxena</h3>
              <p>AI & DevOps Systems Engineer</p>
            </div>
          </div>
          <p className="instructor-bio">
            Sankalp Saxena is a hands-on engineer with experience building production AI and DevOps systems. This bootcamp is designed from real-world patterns — not toy examples.
          </p>
          <div className="instructor-links" style={{ marginTop: '16px', display: 'flex', gap: '16px' }}>
            <a href="https://github.com/sankalp7654" target="_blank" rel="noopener noreferrer" className="ins-link">🐙 GitHub: @sankalp7654</a>
            <a href="https://linkedin.com/in/sankalpsaxen" target="_blank" rel="noopener noreferrer" className="ins-link">💼 LinkedIn: sankalpsaxen</a>
          </div>
        </div>
      </section>
    </div>
  );
}
