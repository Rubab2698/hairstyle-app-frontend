import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // For MVP, we'll just simulate submission
    setSuccess(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 px-6 py-12">
      <section className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-[rgba(107,6,6,1)] mb-4">Contact Us</h1>
        <p className="text-lg">
          Have questions or suggestions? Reach out to us using the form below. We’d love to hear from you!
        </p>
      </section>

      <section className="max-w-3xl mx-auto">
        {success && (
          <p className="text-green-600 text-center mb-4">Your message has been sent!</p>
        )}
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-4">
          <div>
            <label className="block font-medium mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(107,6,6,1)]"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(107,6,6,1)]"
              placeholder="Your Email"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(107,6,6,1)]"
              placeholder="Your Message"
              rows="5"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[rgba(107,6,6,1)] text-white font-semibold py-2 rounded-md hover:bg-[rgba(107,6,6,0.8)] transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
