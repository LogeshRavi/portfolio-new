import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center px-6"
      >
        <h1 className="text-5xl font-bold mb-4">
          Hi, I’m <span className="text-primary">Logesh</span> 👋
        </h1>
        <h2 className="text-2xl mb-6">
          Full Stack Developer (React & Node.js)
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-gray-400">
          I build scalable, high-performance web applications and chatbots
          with real-world payment integrations.
        </p>
        <div className="space-x-4">
          <a href="#projects" className="bg-primary text-black px-6 py-3 rounded">
            View Projects
          </a>
          <a href="/resume.pdf" className="border px-6 py-3 rounded">
            Download Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}
