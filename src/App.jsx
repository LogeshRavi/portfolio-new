export default function App() {
  const toggleDarkMode = () => {
    document.body.classList.toggle("dark");
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            Logesh
          </a>

          {/* Mobile toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#skills">
                  Skills
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#experience">
                  Experience
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">
                  Projects
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="/Logesh_Resume.pdf"
                  download
                  className="btn btn-outline-light btn-sm"
                >
                  Resume
                </a>
              </li>
              <li className="nav-item">
                <button
                  onClick={toggleDarkMode}
                  className="btn btn-outline-light btn-sm"
                >
                  🌙
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="vh-100 d-flex align-items-center bg-light fade-in">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">
            Hi, I’m <span className="text-primary">Logesh</span> 👋
          </h1>
          <p className="lead mt-3">Full Stack Developer (React & Node.js)</p>
          <p className="text-muted">
            4+ years experience building scalable web apps, chatbots & payment
            systems
          </p>

          {/* Social Icons */}
          <div className="d-flex justify-content-center gap-4 mt-4">
            <a
              href="https://github.com/LogeshRavi"
              target="_blank"
              className="text-dark fs-3"
            >
              <i className="bi bi-github"></i>
            </a>
            <a
              href="https://linkedin.com/in/logesh-ravi"
              target="_blank"
              className="text-primary fs-3"
            >
              <i className="bi bi-linkedin"></i>
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-5 fade-in">
        <div className="container">
          <h2 className="fw-bold mb-4">About Me</h2>

          <p className="text-muted">
            I am a Full Stack Developer with over{" "}
            <strong>4+ years of professional experience</strong>
            in building scalable, production-ready web applications using
            <strong> React and Node.js</strong>. I am currently working at{" "}
            <strong>Brillio</strong> on a client engagement with
            <strong> Verizon</strong>, where I contribute to enterprise-level
            internal platforms.
          </p>

          <p className="text-muted">
            In my current role, I primarily focus on{" "}
            <strong>backend development using Node.js</strong>, designing and
            developing REST APIs that power core business workflows. I work
            closely with frontend teams to integrate these APIs into React-based
            dashboards and data-driven user interfaces.
          </p>

          <p className="text-muted">
            One of the key applications I work on is a{" "}
            <strong>Landlord Portal</strong>, which helps manage landlord data,
            ownership changes, and dashboard-level insights for internal
            business users. My responsibilities include ensuring data
            consistency, API security, and maintainable system design.
          </p>

          <p className="text-muted">
            Over the course of my career, I have worked on a wide range of
            systems including AI-powered chatbots, payment-integrated
            applications, and marketing automation platforms. I place strong
            emphasis on{" "}
            <strong>
              performance optimization, clean code, and scalability
            </strong>
            , and I enjoy solving real-world problems that have measurable
            business impact.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-5 bg-light fade-in">
        <div className="container">
          <h2 className="fw-bold mb-4">Skills</h2>
          <div className="row g-3">
            {[
              "React",
              "Node.js",
              "JavaScript",
              "Next.js",
              "MongoDB",
              "SQL",
              "Redux",
              "AWS",
              "Docker",
            ].map((skill) => (
              <div key={skill} className="col-6 col-md-4 col-lg-3">
                <div className="card text-center p-3 shadow-sm">{skill}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section id="experience" className="py-5 fade-in">
        <div className="container">
          <h2 className="fw-bold mb-5 text-center">Experience</h2>

          <div className="row">
            <div className="col-md-8 offset-md-2">
              {/* BRILLIO */}
              <div className="border-start ps-4 mb-5">
                <h5 className="fw-bold">Software Engineer – Brillio</h5>
                <p className="text-muted mb-1">
                  Client: Verizon | Payroll: Atria Infotech
                </p>
                <p className="text-muted mb-2">Jan 2025 – Present</p>

                <p className="text-muted">
                  Working as a Full Stack Developer (React & Node.js) on an
                  enterprise internal application for Verizon. The project
                  focuses on managing landlord-related data and workflows
                  through a centralized portal used by internal business teams.
                </p>

                <ul className="text-muted">
                  <li>
                    Designed and developed RESTful APIs using Node.js to handle
                    core business operations such as landlord data management
                    and ownership change workflows
                  </li>
                  <li>
                    Worked closely with frontend developers to integrate APIs
                    with React-based dashboards and data visualizations
                  </li>
                  <li>
                    Ensured API security, data validation, and error handling
                    following enterprise best practices
                  </li>
                  <li>
                    Actively participated in code reviews, bug fixes, and
                    production support activities
                  </li>
                </ul>

                <p className="text-muted">
                  <strong>Tech Stack:</strong> React, Node.js, REST APIs, SQL,
                  Git
                </p>
              </div>

              {/* VECTONE */}
              <div className="border-start ps-4 mb-5">
                <h5 className="fw-bold">
                  Software Engineer – Vectone Solutions
                </h5>
                <p className="text-muted mb-2">June 2022 – Dec 2024</p>

                <p className="text-muted">
                  Worked on multiple customer-facing web applications and
                  chatbot platforms, contributing across frontend and backend
                  development. These applications were used in real production
                  environments by enterprise clients.
                </p>

                <ul className="text-muted">
                  <li>
                    Developed browser-based applications using React and
                    TypeScript, improving overall user engagement by 20%
                  </li>
                  <li>
                    Built and enhanced AI-powered chatbots for sales and
                    customer support use cases
                  </li>
                  <li>
                    Integrated multiple payment gateways including Stripe,
                    Razorpay, PayPal, and Ecommpay for secure transactions
                  </li>
                  <li>
                    Optimized frontend performance and API interactions,
                    reducing page load times by up to 30%
                  </li>
                </ul>

                <p className="text-muted">
                  <strong>Tech Stack:</strong> React, Node.js, Next.js, Redux,
                  Socket.io, REST APIs
                </p>
              </div>

              {/* ADLOGGS */}
              <div className="border-start ps-4 mb-5">
                <h5 className="fw-bold">Node.js Developer – Adloggs</h5>
                <p className="text-muted mb-2">Sep 2021 – Apr 2022</p>

                <p className="text-muted">
                  Worked as a backend-focused developer responsible for building
                  scalable APIs and automation systems for marketing and
                  analytics platforms.
                </p>

                <ul className="text-muted">
                  <li>
                    Designed and developed RESTful APIs using Node.js following
                    clean architecture principles
                  </li>
                  <li>
                    Implemented authentication and authorization using JWT,
                    OAuth, and session-based approaches
                  </li>
                  <li>
                    Built an email marketing automation platform that
                    streamlined campaign creation and delivery
                  </li>
                  <li>
                    Integrated third-party services for notifications, emails,
                    and analytics tracking
                  </li>
                </ul>

                <p className="text-muted">
                  <strong>Tech Stack:</strong> Node.js, React, REST APIs,
                  Firebase, AWS S3
                </p>
              </div>

              {/* TECHFULLY */}
              <div className="border-start ps-4">
                <h5 className="fw-bold">
                  Software Engineering Intern – Techfully
                </h5>
                <p className="text-muted mb-2">Nov 2020 – Aug 2021</p>

                <p className="text-muted">
                  Started my professional career as a backend-focused intern,
                  gaining strong fundamentals in server-side development and
                  database design.
                </p>

                <ul className="text-muted">
                  <li>
                    Developed backend services using Node.js with a focus on
                    asynchronous programming
                  </li>
                  <li>
                    Designed and optimized MongoDB schemas and indexes for
                    better performance
                  </li>
                  <li>
                    Worked in a microservices-based architecture to support
                    scalable applications
                  </li>
                  <li>
                    Assisted in debugging, testing, and maintaining production
                    code
                  </li>
                </ul>

                <p className="text-muted">
                  <strong>Tech Stack:</strong> Node.js, MongoDB, JWT, REST APIs
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-5 fade-in">
        <div className="container">
          <h2 className="fw-bold mb-5">Projects</h2>

          <div className="row g-4">
            {/* PROJECT 1 */}
            <div className="col-md-6">
              <div className="card h-100 shadow">
                <div className="card-body">
                  <h5 className="card-title fw-bold">
                    E-Commerce Chatbot with Payment Integration
                  </h5>

                  <p className="text-muted">
                    Developed a conversational chatbot to assist users with
                    product discovery, order placement, and secure payments
                    directly within the chat interface.
                  </p>

                  <ul className="text-muted">
                    <li>Integrated Stripe, Razorpay, PayPal, and Ecommpay</li>
                    <li>Real-time messaging using WebSockets</li>
                    <li>
                      Secure payment flow with validation and error handling
                    </li>
                    <li>Improved conversion rate and reduced drop-offs</li>
                  </ul>

                  <p className="text-muted">
                    <strong>Tech:</strong> React, Node.js, Socket.io, REST APIs
                  </p>
                </div>
              </div>
            </div>

            {/* PROJECT 2 */}
            <div className="col-md-6">
              <div className="card h-100 shadow">
                <div className="card-body">
                  <h5 className="card-title fw-bold">
                    Email Marketing Automation Platform
                  </h5>

                  <p className="text-muted">
                    Built a full-fledged email marketing platform to automate
                    campaign creation, scheduling, and performance tracking for
                    business users.
                  </p>

                  <ul className="text-muted">
                    <li>Drag-and-drop campaign creation</li>
                    <li>Email scheduling and delivery tracking</li>
                    <li>Analytics dashboard for open and click rates</li>
                    <li>Reduced manual campaign effort by 50%</li>
                  </ul>

                  <p className="text-muted">
                    <strong>Tech:</strong> React, Node.js, MongoDB, AWS S3
                  </p>
                </div>
              </div>
            </div>

            {/* PROJECT 3 */}
            <div className="col-md-6">
              <div className="card h-100 shadow">
                <div className="card-body">
                  <h5 className="card-title fw-bold">
                    Browser-Based Analytics Dashboard
                  </h5>

                  <p className="text-muted">
                    Designed and developed a responsive dashboard to visualize
                    application and business metrics for internal stakeholders.
                  </p>

                  <ul className="text-muted">
                    <li>Optimized API calls and state management</li>
                    <li>Handled large datasets efficiently</li>
                    <li>Improved page load time by 30%</li>
                  </ul>

                  <p className="text-muted">
                    <strong>Tech:</strong> React, Redux, Chart.js
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-5 bg-dark text-white text-center fade-in"
      >
        <div className="container">
          <h2 className="fw-bold mb-3">Contact</h2>
          <p>
            <i className="bi bi-envelope"></i> rlogeshfive@gmail.com
          </p>
          <p>
            <i className="bi bi-geo-alt"></i> Chennai, India
          </p>
        </div>
      </section>
    </>
  );
}
