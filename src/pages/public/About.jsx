export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 px-6 py-12">
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-[rgba(107,6,6,1)] mb-6">
          About Hairstylist App
        </h1>
        <p className="text-lg md:text-xl mb-8">
          Hairstylist App is your personal hairstyling companion! From workshops, tutorials, and community chat, to AI hairstyle suggestions and premium inspiration galleries, we provide all tools to enhance your hair styling journey.
        </p>
      </section>

      <section className="max-w-5xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h3 className="text-xl font-semibold mb-2">Workshops</h3>
          <p>Join live and past workshops to learn new skills and techniques from professionals.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h3 className="text-xl font-semibold mb-2">Premium Pics & Tutorials</h3>
          <p>Get inspired by hairstyle galleries and watch video tutorials at your convenience.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h3 className="text-xl font-semibold mb-2">Community & AI Chat</h3>
          <p>Engage with fellow users, share styles, and get AI-powered hairstyle suggestions.</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto mt-16 text-center">
        <h2 className="text-3xl font-bold text-[rgba(107,6,6,1)] mb-4">Our Mission</h2>
        <p>
          We aim to make hairstyling accessible, fun, and professional for everyone. Our app bridges the gap between learning, inspiration, and community support.
        </p>
      </section>
    </div>
  );
}
