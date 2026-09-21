import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const pageMeta = {
  '/': {
    title: 'Nabiullah Hayat | Full-Stack Software Engineer',
    description:
      'Portfolio of Nabiullah Hayat, a full-stack software engineer building React, Node.js, mobile, IoT, and AI solutions. Open to remote opportunities.',
  },
  '/about': {
    title: 'About | Nabiullah Hayat',
    description:
      'Learn about Nabiullah Hayat’s background, software engineering skills, education, and focus on full-stack development, AI, ML, and robotics.',
  },
  '/projects': {
    title: 'Software Projects | Nabiullah Hayat',
    description:
      'Explore full-stack, mobile, IoT, and AI projects built by Nabiullah Hayat using React, Node.js, Python, MongoDB, SQLite, and ESP32.',
  },
  '/experience': {
    title: 'Experience | Nabiullah Hayat',
    description:
      'Professional software engineering experience, responsibilities, technologies, and achievements of Nabiullah Hayat.',
  },
  '/awards': {
    title: 'Awards & Honors | Nabiullah Hayat',
    description:
      'Academic, innovation, mathematics, and design awards earned by Nabiullah Hayat.',
  },
  '/certificates': {
    title: 'Certificates | Nabiullah Hayat',
    description:
      'Computer science, web development, Python, and artificial intelligence certificates earned by Nabiullah Hayat.',
  },
  '/contact': {
    title: 'Contact | Nabiullah Hayat',
    description:
      'Contact Nabiullah Hayat for remote software engineering roles, freelance projects, and AI, ML, or robotics collaboration.',
  },
}

function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = pageMeta[pathname] ?? {
      title: 'Page Not Found | Nabiullah Hayat',
      description: 'The requested page could not be found.',
    }

    document.title = meta.title

    let description = document.querySelector('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.setAttribute('name', 'description')
      document.head.appendChild(description)
    }
    description.setAttribute('content', meta.description)

    const ogTitle = document.querySelector('meta[property="og:title"]')
    const ogDescription = document.querySelector(
      'meta[property="og:description"]',
    )
    ogTitle?.setAttribute('content', meta.title)
    ogDescription?.setAttribute('content', meta.description)
  }, [pathname])

  return null
}

export default PageMeta
