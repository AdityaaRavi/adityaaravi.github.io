import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'Zip',
      location: 'San Francisco, CA',
      period: 'Jun 2026 – Present',
      description: <>
        Software engineer in the Identity and Security platforms team at Zip.
        <br /><br />
        Owning Zip’s Audit trail platform and User primitives modeling, revamping them to keep up with Zip’s continued growth.
      </>,
      technologies: ['Audit Trails', 'Identity', 'Data Modeling', 'React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Graph databases'],
      link: 'https://ziphq.com'
    },
    {
      title: 'Software Engineer, Identity',
      company: 'PayPal',
      location: 'Austin, TX',
      period: 'Jul 2024 – May 2026',
      description: 'Developed scalable systems that enable secure, reliable access to user and account data for 420M+ PayPal users. Collaborated with 10+ cross-functional teams across Product, Risk, Compliance, and Customer Service to integrate identity solutions. Led migration of 20+ microservices from Jenkins to Harness CI/CD. Mentored new engineers and interns to accelerate onboarding and productivity.',
      technologies: ['Spring Boot', 'Oracle SQL', 'C/C++', 'MCP', 'Jenkins', 'Harness CI/CD', 'DataDog'],
      link: 'https://www.paypal.com'
    },
    {
      title: 'Software Engineering Intern',
      company: 'PayPal',
      location: 'Austin, TX',
      period: 'Jun 2023 – Sep 2023',
      description: 'Built a full-stack internal tool to automate stakeholder property management, reducing Identity Platform workload by 10%. Enabled UK regulatory compliance by enhancing backend support for dynamic customer vulnerability tracking, cutting a weeks-long manual process to hours.',
      technologies: ['Node.js', 'Kraken.js', 'Oracle SQL', 'React.js', 'Spring Boot'],
      link: 'https://www.paypal.com'
    },
    {
      title: 'Software Engineering Intern',
      company: 'PayPal',
      location: 'San Jose, CA',
      period: 'Jun 2022 – Sep 2022',
      description: 'Built a full-stack internal tool to automate bulk user data corrections across millions of records, reducing Identity Platform workload by 15% and improving engineering efficiency.',
      technologies: ['Node.js', 'Kraken.js', 'Oracle SQL', 'React.js', 'Spring Boot'],
      link: 'https://www.paypal.com'
    }
  ]

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Roles focused on identity platforms, scalable systems, and measurable impact
          </p>
        </motion.div>

        {experiences.map(job => (
          <article key={job.period}>
            <div>
              <a href={job.link} target="_blank" rel="noreferrer">{job.company} <ExternalLink size={16}/></a>
              <p>{job.period}</p>
              <p>{job.location}</p>
            </div>
            <div>
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <ul>{job.technologies.map(skill => <li key={skill}>{skill}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience
