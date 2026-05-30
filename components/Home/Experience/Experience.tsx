import SectionHeading from '@/components/Helper/SectionHeading'
import { experiences } from '@/data'
import { Briefcase, GraduationCap } from 'lucide-react'

const Experience = () => {
  return (
    <div id="experience" className="py-16 bg-gray-100 dark:bg-gray-950">
      <SectionHeading
        title1="Experience &"
        title2="Education"
        description="My professional journey and academic background"
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="absolute left-8 md:left-1/2 top-8 bottom-8 w-px bg-slate-300 dark:bg-slate-700 hidden md:block" />

        <div className="space-y-12">
          {experiences.map((item, index) => {
            const isEven = index % 2 === 0
            const Icon = item.type === 'work' ? Briefcase : GraduationCap
            const rowClass = isEven ? 'md:flex-row-reverse' : 'md:flex-row'
            const iconAlignment = isEven ? 'md:justify-start md:pl-10' : 'md:justify-end md:pr-10'

            return (
              <div key={index} className={`relative flex flex-col gap-6 md:items-stretch ${rowClass}`}>
                <div className="md:w-2/5 md:px-6 md:py-4">
                  <div className={`relative flex items-start ${iconAlignment}`}>
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg ring-4 ring-white dark:ring-slate-950">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </div>
                <div className="md:w-3/5 md:px-6 md:py-4">
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/40 transition-all duration-300 hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300">
                          {item.type === 'work' ? 'Work Experience' : 'Education'}
                        </p>
                        <h3 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-xl font-medium text-slate-500 dark:text-slate-400">
                          {item.company}
                        </p>
                      </div>
                      <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Experience