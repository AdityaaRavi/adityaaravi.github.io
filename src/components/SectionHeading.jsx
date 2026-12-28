import React from 'react'

export default function SectionHeading({ number, title, children }) {
  return (
    <div className="section-heading">
      <h2>
        <span aria-hidden="true">{number}</span>
        {title}
      </h2>
      {children && <p className="text-text-secondary text-lg max-w-2xl">{children}</p>}
    </div>
  )
}
