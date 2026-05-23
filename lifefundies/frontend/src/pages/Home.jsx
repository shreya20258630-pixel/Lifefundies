import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <p className="eyebrow">Welcome to LifeFundies</p>
        <h1>Build clarity, confidence, and direction for life.</h1>
        <p className="subtitle">
          LifeFundies is a holistic life-guidance platform designed for students and young professionals who want practical support across career, relationships, well-being, and personal growth.
        </p>
        <div className="hero-actions">
          <Link className="button primary" to="/objective">
            Explore Objective
          </Link>
          <Link className="button secondary" to="/contact">
            Contact Founder
          </Link>
        </div>
      </section>

      <section className="section card-grid">
        <article className="card">
          <h2>Why LifeFundies?</h2>
          <p>
            LifeFundies provides a safe, anonymous, and non-judgmental environment for guidance that is relatable, structured, and tailored for modern youth.
          </p>
        </article>
        <article className="card">
          <h2>18 Life Domains</h2>
          <p>
            We focus on a unified framework across career, well-being, relationships, habits, purpose, and life transitions.
          </p>
        </article>
        <article className="card">
          <h2>Inclusive Support</h2>
          <p>
            From one-to-one guidance to peer sessions and mentor conversations, our model is built for clarity and practical action.
          </p>
        </article>
      </section>

      <section className="section">
        <h2>Core Services</h2>
        <ul>
          <li>Anonymous listening-based sessions</li>
          <li>Structured life-guidance conversations</li>
          <li>Domain-specific mentor support</li>
          <li>Peer-to-peer and group sessions</li>
          <li>Holistic life-skills programs</li>
        </ul>
      </section>
    </div>
  )
}
