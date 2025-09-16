export default function Services() {
  const services = [
    {
      title: "Workshops",
      description: "Attend live or past hairstyling workshops and enhance your skills.",
    },
    {
      title: "Premium Hairstyle Pics",
      description: "Browse curated hairstyle galleries for inspiration.",
    },
    {
      title: "Video Tutorials",
      description: "Learn step-by-step with our video tutorials, from quick tips to full lessons.",
    },
    {
      title: "Community Chat",
      description: "Engage with other users, share styles, and participate in discussions.",
    },
    {
      title: "AI Hairstyle Chatbot",
      description: "Get personalized hairstyle suggestions and tips from our AI chatbot.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 px-6 py-12">
      <section className="max-w-5xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-[rgba(107,6,6,1)] mb-4">Our Services</h1>
        <p className="text-lg">
          Explore the variety of features Hairstylist App offers to improve your hairstyling experience.
        </p>
      </section>

      <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2 text-[rgba(107,6,6,1)]">{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
