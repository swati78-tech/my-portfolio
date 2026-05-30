import SectionHeading from "@/components/Helper/SectionHeading"
import { contactInfo, socialLinks } from "@/data"

const Contact = () => {
  return (
    <div id="contact" className="py-16 bg-gray-100 dark:bg-gray-950">
      <SectionHeading
        title1="Get In"
        title2="Touch"
        description="Let’s connect and build something impactful together."
      />
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.95fr] items-start">
          <div className="space-y-8">
            <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-xl shadow-slate-200/40 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-black/20">
              <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Let&apos;s make something great together.
              </p>
              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                If you have a project, opportunity, or collaboration in mind, I&apos;m ready to help you bring it to life. Reach out using the contact details below or connect with me on social media.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {contactInfo.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500 dark:hover:bg-slate-800"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/20">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                          {item.label}
                        </p>
                        <p className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </a>
                )
              })}
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-black/20">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300">
                connect with me
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-500 dark:hover:bg-slate-700"
                    >
                      <Icon className="h-4 w-4 text-indigo-600 dark:text-indigo-300" />
                      {social.label}
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-8 shadow-2xl shadow-slate-200/30 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 dark:shadow-black/20">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-950">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300">
                contact summary
              </p>
              <h3 className="mt-4 text-3xl font-bold text-slate-900 dark:text-slate-100">
                Let&apos;s talk about your next project.
              </h3>
              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                Open to exciting opportunities, as well as meaningful collaborations. I’m passionate about building exceptional digital experiences and always excited to connect with innovative ideas, fast-moving teams, and impactful products.
              </p>
              <div className="mt-8 space-y-4">
                <div className="rounded-3xl bg-slate-100 p-4 dark:bg-slate-800">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                    Best time to connect
                  </p>
                  <p className="mt-2 text-base font-medium text-slate-900 dark:text-slate-100">9:00 AM - 6:00 PM IST</p>
                </div>
                {/* <div className="rounded-3xl bg-slate-100 p-4 dark:bg-slate-800">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                    Response promise
                  </p>
                  <p className="mt-2 text-base font-medium text-slate-900 dark:text-slate-100">I typically reply within 24 hours.</p>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact