export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-800 p-6 rounded">
            <h3 className="text-xl font-semibold">E-Commerce Chatbot</h3>
            <p className="text-gray-400 mt-2">
              Chatbot with Stripe, Razorpay, real-time messaging.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded">
            <h3 className="text-xl font-semibold">Email Marketing Platform</h3>
            <p className="text-gray-400 mt-2">
              Campaign automation with analytics dashboard.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
