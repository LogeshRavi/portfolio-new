const skills = [
  "React", "Next.js", "JavaScript", "TypeScript",
  "Node.js", "Express", "Fastify",
  "MongoDB", "SQL",
  "Redux", "Socket.io",
  "AWS S3", "Docker"
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map(skill => (
            <div key={skill} className="bg-gray-800 p-4 rounded text-center">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
