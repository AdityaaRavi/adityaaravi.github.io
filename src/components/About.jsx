import React from 'react'
import SectionHeading from './SectionHeading'

function Story({ title, illustration, children }) {
  return (
    <div className="about-story">
      <svg aria-hidden="true" viewBox="0 0 64 48" width="64" height="48">
        <circle cx="42" cy="18" r="16" fill="#ffb59e" />
        <g fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          {illustration}
        </g>
      </svg>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading number="01" title="About Me" />

        <div className="grid lg:grid-cols-3 gap-5">
          <Story title="What I build" illustration={
            <path d="M9 36V12q0-3 3-3h35q3 0 3 3v24M3 36h53l-4 6H7zM23 17l-6 5 6 5m13-10 6 5-6 5m-4-12-5 14" />
          }>
            At Zip, I own the audit trail platform and lead the design of the data
            model that defines how we represent users. At PayPal, I built high-traffic
            identity services that handled billions of requests per day.
          </Story>

          <Story title="Where I learned" illustration={
            <path d="M3 19 30 7l27 12-27 12zM13 24v11q17 12 34 0V24M30 19l23 5v10m0 0-2 6h4z" />
          }>
            I graduated from UC Davis with honors in Computer Science and Engineering
            in 2024. I received the College of Engineering’s{' '}
            <a href="https://cs.ucdavis.edu/news/outstanding-senior-spotlight-adityaa-ravi">Outstanding Senior Award</a>{' '}
            and the CS department’s Outstanding Performance Award.
          </Story>

          <Story title="How I give back" illustration={
            <>
              <circle cx="30" cy="20" r="8" />
              <path d="M16 43a14 14 0 0 1 28 0zM17 12a7 7 0 1 0 0 12M4 38a13 13 0 0 1 14-13M43 12a7 7 0 1 1 0 12m13 14a13 13 0 0 0-14-13" />
            </>
          }>
            I want more students to find their place in computer science. At UC Davis,
            I helped lead <a href="https://sachacks.io">SacHacks</a>, the{' '}
            <a href="https://www.instagram.com/gdscucd/">Google Developer Group on Campus</a>,
            and the <a href="https://www.cstutoringatdavis.com">CS Tutoring Club</a>.
            I regularly judge at student hackathons like <a href="https://sachacks.io">HackRx</a>{' '}
            to help cultivate the next generation of builders.
          </Story>
        </div>
      </div>
    </section>
  )
}
