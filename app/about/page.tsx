export default function About() {
  return (
    <div className="flex flex-col gap-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">About Me</h1>
        <p className="text-gray-600 leading-relaxed">
          Hi! I&apos;m an intern developer passionate about building clean,
          well-tested web applications. This project is my Week 1 assignment,
          showcasing my ability to work with modern frontend tooling.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Skills</h2>
        <ul className="flex flex-wrap gap-2">
          {[
            "TypeScript",
            "React",
            "Next.js",
            "Tailwind CSS",
            "Jest",
            "Git",
            "REST APIs",
          ].map((skill) => (
            <li
              key={skill}
              className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full border border-blue-100"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          This Project
        </h2>
        <dl className="flex flex-col gap-3 text-sm">
          {[
            ["Framework", "Next.js 16 with App Router"],
            ["Language", "TypeScript (strict mode)"],
            ["Styling", "Tailwind CSS v4"],
            ["Testing", "Jest + React Testing Library"],
            ["Linting", "ESLint + Prettier"],
          ].map(([term, desc]) => (
            <div key={term} className="flex gap-2">
              <dt className="font-medium text-gray-700 w-28 shrink-0">
                {term}
              </dt>
              <dd className="text-gray-600">{desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
