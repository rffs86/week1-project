import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <section className="text-center py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to My Week 1 Project
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto mb-8">
          A clean Next.js 16 app built with TypeScript, Tailwind CSS, and React
          Testing Library — part of my first week internship assignment.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/about"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Learn About Me
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          {
            title: "Modern Stack",
            body: "Built with Next.js 16 App Router, React 19, and TypeScript for type-safe, server-first development.",
          },
          {
            title: "Tested",
            body: "Contact form is covered by Jest and React Testing Library unit tests to ensure reliability.",
          },
          {
            title: "Clean Code",
            body: "ESLint and Prettier enforced throughout, keeping the codebase consistent and readable.",
          },
        ].map(({ title, body }) => (
          <div
            key={title}
            className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              {title}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
