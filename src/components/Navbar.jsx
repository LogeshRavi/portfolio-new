export default function Navbar() {
  return (
    <nav className="fixed w-full bg-gray-900 z-50 shadow">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        <h1 className="text-xl font-bold text-primary">Logesh</h1>
        <div className="space-x-6 hidden md:block">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}
