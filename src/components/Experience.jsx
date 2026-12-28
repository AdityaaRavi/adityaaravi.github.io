import SectionHeading from './SectionHeading'
import React from 'react'
import { ChevronDown, ExternalLink } from 'lucide-react'

function RoleDetails({ role }) {
  return (
    <>
      <p>{role.description}</p>
      <ul>{role.technologies.map(skill => <li key={skill}>{skill}</li>)}</ul>
    </>
  )
}

const Experience = () => {
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'Zip',
      logo: '/images/companies/zip.svg',
      location: 'San Francisco, CA',
      period: 'Jun 2026 – Present',
      description: 'Software engineer in the Identity and Security platforms team at Zip, owning Zip’s Audit trail platform and User primitives modeling, revamping them to keep up with Zip’s continued growth.',
      technologies: ['Audit Trails', 'Identity', 'Data Modeling', 'React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Graph databases'],
      link: 'https://ziphq.com'
    },
    {
      title: 'Software Engineer, Identity',
      company: 'PayPal',
      logo: '/images/companies/paypal-wordmark.svg',
      location: 'Austin, TX',
      period: 'Jul 2024 – May 2026',
      description: 'Developed scalable systems that enable secure, reliable access to user and account data for 420M+ PayPal users. Collaborated with 10+ cross-functional teams across Product, Risk, Compliance, and Customer Service to integrate identity solutions. Led migration of 20+ microservices from Jenkins to Harness CI/CD. Mentored new engineers and interns to accelerate onboarding and productivity.',
      technologies: ['Spring Boot', 'Oracle SQL', 'C/C++', 'MCP', 'Jenkins', 'Harness CI/CD', 'DataDog'],
      link: 'https://www.paypal.com',
      internships: [
        {
          title: 'Software Engineering Intern',
          location: 'Austin, TX',
          period: 'Jun 2023 – Sep 2023',
          description: 'Built a full-stack internal tool to automate stakeholder property management, reducing Identity Platform workload by 10%. Enabled UK regulatory compliance by enhancing backend support for dynamic customer vulnerability tracking, cutting a weeks-long manual process to hours.',
          technologies: ['Node.js', 'Kraken.js', 'Oracle SQL', 'React.js', 'Spring Boot']
        },
        {
          title: 'Software Engineering Intern',
          location: 'San Jose, CA',
          period: 'Jun 2022 – Sep 2022',
          description: 'Built a full-stack internal tool to automate bulk user data corrections across millions of records, reducing Identity Platform workload by 15% and improving engineering efficiency.',
          technologies: ['Node.js', 'Kraken.js', 'Oracle SQL', 'React.js', 'Spring Boot']
        }
      ]
    }
  ]

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading number="03" title="Professional Experience">
          Roles focused on identity platforms, scalable systems, and measurable impact
        </SectionHeading>

        {experiences.map(job => (
          <article key={job.period}>
            <a className="company-link" href={job.link} target="_blank" rel="noreferrer">
              <img src={job.logo} alt={job.company} />
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <div>
              <h3>{job.title}</h3>
              <p className="role-meta">{job.period} · {job.location}</p>
              <RoleDetails role={job} />
              {job.internships?.map(internship => (
                <details className="internship" key={internship.period}>
                  <summary>
                    <span>
                      <strong>{internship.title}</strong>
                      {internship.period} · {internship.location}
                    </span>
                    <span className="internship-action" aria-hidden="true">
                      <span className="show-details">View details</span>
                      <span className="hide-details">Hide details</span>
                      <ChevronDown size={18} />
                    </span>
                  </summary>
                  <RoleDetails role={internship} />
                </details>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience
