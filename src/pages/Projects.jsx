import { useMemo, useState } from 'react'
import { PROJECTS_CONTENT } from '../constants/projects'
import { ROUTES } from '../constants/routes'
import Container from '../components/ui/Container'
import AnimatedSection from '../components/ui/AnimatedSection'
import AnimatedCounter from '../components/ui/AnimatedCounter'
import TextReveal from '../components/ui/TextReveal'
import Button from '../components/ui/Button'
import ProjectCard from '../components/shared/ProjectCard'
import { ArrowRight } from '../components/ui/Icons'

const categories = ['All', 'Full-Stack', 'Mobile', 'AI', 'Frontend']

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS_CONTENT.projects
    return PROJECTS_CONTENT.projects.filter(
      (project) => project.category === activeCategory,
    )
  }, [activeCategory])

  const featuredCount = PROJECTS_CONTENT.projects.filter((p) => p.featured).length
  const completedCount = PROJECTS_CONTENT.projects.filter(
    (p) => p.status === 'Completed',
  ).length

  return (
    <div className="pb-16 sm:pb-20 lg:pb-24">
      <Container>
        <AnimatedSection className="mb-12 sm:mb-16">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
              Top of the list
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              My <span className="gradient-text">Projects</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              <TextReveal text={PROJECTS_CONTENT.intro} />
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-10 sm:mb-12">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 sm:p-5">
              <p className="text-2xl font-bold text-white sm:text-3xl">
                <AnimatedCounter value="10+" duration={1.2} />
              </p>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Real-World Projects
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-4 sm:p-5">
              <p className="text-2xl font-bold text-cyan-300 sm:text-3xl">
                <AnimatedCounter value={featuredCount} duration={1.2} />
              </p>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Featured Here
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4 sm:p-5">
              <p className="text-2xl font-bold text-emerald-300 sm:text-3xl">
                <AnimatedCounter value={completedCount} duration={1.2} />
              </p>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Shown Completed
              </p>
            </div>
            <div className="rounded-2xl border border-violet-400/20 bg-violet-400/5 p-4 sm:p-5">
              <p className="text-2xl font-bold text-violet-300 sm:text-3xl">
                <AnimatedCounter value={1} duration={1.2} />
              </p>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                In Progress
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-8 sm:mb-10">
          <div className="mb-8 rounded-3xl border border-white/8 bg-white/[0.02] p-6 text-center sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wider text-cyan-400">
              Beyond this page
            </p>
            <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              10+ completed projects in real life
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              These cards are the top of my project list. I have also built
              systems for gyms, hotels, developer websites, and many other
              business and academic use cases.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {PROJECTS_CONTENT.moreWork.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300'
                    : 'border-white/10 bg-white/[0.04] text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-8 sm:mb-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="py-12 text-center text-slate-500">
              No projects in this category.
            </p>
          )}
        </AnimatedSection>

        <AnimatedSection className="mt-12 sm:mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-br from-cyan-500/10 via-violet-500/10 to-emerald-500/5 p-8 text-center sm:p-10">
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              <TextReveal text="Have a project in mind?" delay={0.05} />
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-base text-slate-400">
              I build full-stack web apps, mobile/IoT systems, and AI tools.
              Let&apos;s talk about what you want to create next.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button to={ROUTES.CONTACT} size="md">
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to={ROUTES.EXPERIENCE} variant="secondary" size="md">
                View Experience
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </div>
  )
}

export default Projects
