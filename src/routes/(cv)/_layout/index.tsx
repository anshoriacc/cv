import { createFileRoute } from '@tanstack/react-router'
import {
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  GlobeSimpleIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  type Icon,
} from '@phosphor-icons/react'

import { RESUME_DATA } from '@/data/resume'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/(cv)/_layout/')({
  component: ResumePage,
})

// Print reads lists as prose: "A and B", "A, B, and C".
const listFormat = new Intl.ListFormat('en', { type: 'conjunction' })

const SOCIAL_ICONS: Record<string, Icon> = {
  LinkedIn: LinkedinLogoIcon,
  GitHub: GithubLogoIcon,
}

function ResumePage() {
  const resumeData = RESUME_DATA

  return (
    <main
      className={cn(
        'text-muted-foreground flex flex-col gap-4 text-sm *:text-pretty md:gap-8 print:gap-3 print:leading-snug',
        '[&_section]:flex [&_section]:flex-col [&_section]:gap-2',
        '[&_h1]:text-foreground [&_h1]:text-xl [&_h1]:font-bold sm:[&_h1]:text-2xl',
        '[&_h2]:text-foreground [&_h2]:break-after-avoid [&_h2]:text-lg [&_h2]:font-bold',
      )}
    >
      {/* about */}
      <section>
        <div>
          <h1>{resumeData.name}</h1>
          <p className="text-foreground font-medium">{resumeData.title}</p>
        </div>

        <p className="text-sm">{resumeData.description}</p>

        <div className="text-foreground flex flex-wrap gap-x-4 gap-y-2">
          <div className="flex w-fit items-center gap-1">
            <MapPinIcon
              weight="duotone"
              aria-hidden="true"
              className="size-4"
            />
            <p>{resumeData.location}</p>
          </div>

          <a
            href={`mailto:${resumeData.email}`}
            className="flex w-fit items-center gap-1 underline-offset-4 hover:underline"
          >
            <EnvelopeSimpleIcon
              weight="duotone"
              aria-hidden="true"
              className="size-4"
            />
            <span>{resumeData.email}</span>
          </a>

          <a
            href={resumeData.website.url}
            target="_blank"
            rel="me noopener noreferrer"
            className="flex w-fit items-center gap-1 underline-offset-4 hover:underline"
          >
            <GlobeSimpleIcon
              weight="duotone"
              aria-hidden="true"
              className="size-4"
            />
            <span>{resumeData.website.name}</span>
          </a>

          {resumeData.social.map((social) => {
            const SocialIcon = SOCIAL_ICONS[social.name] ?? GlobeSimpleIcon
            return (
              <a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="me noopener noreferrer"
                className="flex w-fit items-center gap-1 underline-offset-4 hover:underline"
              >
                <SocialIcon
                  weight="duotone"
                  aria-hidden="true"
                  className="size-4"
                />
                {/* Full address, not the network name: paper can't be clicked. */}
                <span>{social.link.replace(/^https:\/\/(www\.)?/, '')}</span>
              </a>
            )
          })}
        </div>
      </section>

      {/* skills */}
      <section>
        <h2>Skills</h2>

        <div className="flex flex-wrap gap-2 print:hidden">
          {resumeData.skills.map((skill) => (
            <span
              key={skill}
              className="text-foreground bg-secondary rounded-md px-2 py-1 text-xs"
            >
              {skill}
            </span>
          ))}
        </div>

        <p className="text-foreground hidden print:block">
          {listFormat.format(resumeData.skills)}.
        </p>
      </section>

      {/* work experience */}
      <section>
        <h2>Work Experience</h2>

        <ul className="flex flex-col gap-3 print:gap-2">
          {resumeData.experiences.map((experience) => {
            const responsibilities = experience.roles.flatMap((role) =>
              role.responsibilities ? role.responsibilities : [],
            )
            return (
              <li
                key={experience.company}
                className="flex break-inside-avoid flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  {experience.companyUrl ? (
                    <a
                      href={experience.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <h3 className="text-foreground text-base font-semibold underline-offset-4 hover:underline">
                        {experience.company}
                      </h3>
                    </a>
                  ) : (
                    <h3 className="text-foreground text-base font-semibold">
                      {experience.company}
                    </h3>
                  )}

                  <span className="flex-1 border-t border-dashed" />

                  <span className="text-foreground text-xs">
                    {experience.roles.at(-1)?.startDate} –{' '}
                    <span
                      className={cn(
                        experience.roles[0].endDate == 'Now' &&
                          'shimmer print:shimmer-none',
                      )}
                    >
                      {experience.roles[0].endDate}
                    </span>
                  </span>
                </div>

                <ul className="space-y-0.5">
                  {experience.roles.map((role) => (
                    <li key={role.position} className="flex items-center gap-4">
                      <span>
                        <span className="text-foreground font-medium">
                          {role.position}
                        </span>
                        {/* Explains roles that overlap a full-time job. */}
                        {role.type !== 'Full-time' && (
                          <span> · {role.type}</span>
                        )}
                        {experience.roles.length > 1 && (
                          <span className="text-xs italic">
                            , {role.startDate} – {role.endDate}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <p>{experience.description}</p>

                <ul className="space-y-0.5">
                  {responsibilities?.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="before:text-foreground flex before:mr-1 before:content-['↪'] print:before:content-['•']"
                    >
                      {responsibility}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </section>

      {/* education */}
      <section>
        <h2>Education</h2>

        <ul className="flex flex-col gap-2">
          {resumeData.education.map((edu, index) => (
            <li key={index}>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-foreground text-base font-semibold">
                  {edu.university}
                </h3>
              </div>

              <p>{edu.title}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* projects */}
      <section>
        <h2>Projects</h2>

        <div className="grid grid-cols-2 gap-2 print:grid-cols-1">
          {resumeData.projects.map((project, index) => (
            <div
              key={index}
              className={cn(
                'ring-foreground/10 flex break-inside-avoid flex-col justify-between gap-2 rounded-md p-3 ring-1',
                'print:gap-0 print:p-0 print:ring-0',
              )}
            >
              <div className="flex flex-col gap-1">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h3 className="text-foreground font-semibold underline-offset-4 hover:underline">
                      {project.name}
                    </h3>
                  </a>
                ) : (
                  <h3 className="text-foreground font-semibold">
                    {project.name}
                  </h3>
                )}

                <p className="text-xs print:text-sm">
                  {project.description}
                  {/* Same line as the description on paper, to save a line. */}
                  {project.tags.length > 0 && (
                    <span className="hidden print:inline">
                      {' '}
                      Stack:{' '}
                      <span className="text-foreground">
                        {listFormat.format(project.tags)}.
                      </span>
                    </span>
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 print:hidden">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-foreground bg-secondary h-fit rounded-md px-2 py-1 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
