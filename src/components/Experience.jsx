export default function Experience() {
  return (
    <section id="experience" className="py-20 max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-8">Experience</h2>

      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-semibold">Vectone Solutions</h3>
          <p className="text-gray-400">Software Engineer | 2022 - Present</p>
          <ul className="list-disc ml-6 mt-2 text-gray-400">
            <li>Improved application performance by 30%</li>
            <li>Built AI chatbots with payment integrations</li>
            <li>Increased user engagement by 20%</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold">Adloggs</h3>
          <p className="text-gray-400">Node.js Developer | 2021 - 2022</p>
          <ul className="list-disc ml-6 mt-2 text-gray-400">
            <li>Designed scalable REST APIs</li>
            <li>Email marketing automation platform</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
