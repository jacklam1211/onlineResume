import RoleRotator from '../components/RoleRotator';
import profile from '../data/profile';

function Introduction() {
  return (
    <div className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl text-center lg:text-left space-y-3">
      <p>{profile.greeting}</p>
      <p>I am {profile.name}</p>
      <RoleRotator initialRole={profile.initialRole} roles={profile.roles} />
      <div className="pt-8">
        <a
          href="#experience"
          className="inline-block text-sm sm:text-base lg:text-lg text-neutral-500 hover:text-white transition-colors duration-200"
        >
          ↓ scroll to explore
        </a>
      </div>
    </div>
  );
}

function Educations() {
  return (
    <div>
      <h2 className="text-3xl lg:text-5xl font-bold text-left mb-6">
        Education History
      </h2>
      <div className="border-l border-neutral-800 pl-5 space-y-6">
        {profile.education.map((edu) => (
          <div key={edu.degree} className="text-lg lg:text-2xl text-left">
            <p className="font-semibold text-white">{edu.degree}</p>
            <p className="text-neutral-200">{edu.institution}</p>
            <p className="text-base lg:text-xl text-neutral-400">
              {edu.period} · {edu.location}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function WorkExperience() {
  return (
    <div>
      <h2 className="text-3xl lg:text-5xl font-bold text-left mb-6">
        Work Experience
      </h2>
      <div className="border-l border-neutral-800 pl-5 space-y-8 text-left">
        {profile.experience.map((entry) =>
          entry.roles.length > 1 ? (
            <div key={entry.company}>
              <p className="text-xl lg:text-3xl font-bold text-white">
                {entry.company}
              </p>
              <p className="text-base lg:text-xl text-neutral-400">
                {entry.period} · {entry.location}
              </p>
              <div className="border-l border-neutral-800 pl-5 mt-4 space-y-6">
                {entry.roles.map((role) => (
                  <div key={`${entry.company}-${role.title}`}>
                    <p className="text-lg lg:text-2xl font-semibold text-white">
                      {role.title}
                    </p>
                    <p className="text-base lg:text-xl text-neutral-400">
                      {role.period} · {role.location}
                    </p>
                    {role.actingRoles && (
                      <ul className="mt-2 space-y-1 text-base lg:text-xl text-neutral-300">
                        {role.actingRoles.map((acting) => (
                          <li key={acting}>- {acting}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div key={entry.company} className="text-lg lg:text-2xl">
              <p className="font-semibold text-white">
                {entry.roles[0].title}, {entry.company}
              </p>
              <p className="text-base lg:text-xl text-neutral-400">
                {entry.period} · {entry.location}
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <div>
      <h2 className="text-3xl lg:text-5xl font-bold text-left mb-6">
        Projects
      </h2>
      <div className="border-l border-neutral-800 pl-5 space-y-8 text-left">
        {profile.projects.map((project) => (
          <div key={project.name}>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl lg:text-3xl font-bold text-white hover:underline underline-offset-4 transition-colors"
              >
                {project.name} <span aria-hidden="true">↗</span>
              </a>
              <span className="text-sm lg:text-base text-neutral-500">
                {project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
              </span>
            </div>
            <p className="mt-1 text-base lg:text-xl text-neutral-400">
              {project.tagline}
            </p>
            <p className="mt-3 text-base lg:text-xl text-neutral-200 leading-relaxed">
              {project.description}
            </p>
            {project.tech && project.tech.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="border border-neutral-700 px-3 py-1 text-sm lg:text-base text-neutral-300 hover:border-white transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillSet() {
  return (
    <div>
      <h2 className="text-3xl lg:text-5xl font-bold text-left mb-6">
        Skill Set
      </h2>
      <div className="space-y-5 text-left">
        {profile.skills.map((group) => (
          <div key={group.category}>
            <p className="text-lg lg:text-2xl font-semibold text-white mb-2">
              {group.category}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="border border-neutral-700 px-3 py-1 text-base lg:text-xl text-neutral-200 hover:border-white transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Language() {
  return (
    <div>
      <h2 className="text-3xl lg:text-5xl font-bold text-left mb-6">
        Language
      </h2>
      <div className="flex flex-wrap gap-2">
        {profile.languages.map((lang) => (
          <span
            key={lang}
            className="border border-neutral-700 px-3 py-1 text-base lg:text-xl text-neutral-200 hover:border-white transition-colors"
          >
            {lang}
          </span>
        ))}
      </div>
    </div>
  );
}

function Content({ opacities }) {
  return (
    <div className="w-full max-w-5xl">
      <section
        id="intro"
        style={{ opacity: opacities.intro ?? 1 }}
        className="flex min-h-screen flex-col justify-center px-6 py-20 lg:px-12 xl:px-16 lg:py-24 transition-opacity duration-150"
      >
        <Introduction />
      </section>

      <section
        id="experience"
        style={{ opacity: opacities.experience ?? 1 }}
        className="flex min-h-screen flex-col justify-center px-6 py-20 lg:px-12 xl:px-16 lg:py-24 transition-opacity duration-150"
      >
        <div className="max-w-3xl space-y-12">
          <Educations />
          <WorkExperience />
        </div>
      </section>

      <section
        id="projects"
        style={{ opacity: opacities.projects ?? 1 }}
        className="flex min-h-screen flex-col justify-center px-6 py-20 lg:px-12 xl:px-16 lg:py-24 transition-opacity duration-150"
      >
        <div className="max-w-3xl space-y-12">
          <Projects />
        </div>
      </section>

      <section
        id="skill"
        style={{ opacity: opacities.skill ?? 1 }}
        className="flex min-h-screen flex-col justify-center px-6 py-20 lg:px-12 xl:px-16 lg:py-24 transition-opacity duration-150"
      >
        <div className="max-w-3xl space-y-12">
          <SkillSet />
          <Language />
        </div>
      </section>
    </div>
  );
}

export default Content;
