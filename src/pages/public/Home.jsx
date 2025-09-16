import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">

      {/* Logo + Navbar already separate component */}
     <div className="flex items-center inline-block justify-center w-full">
  <div className="relative w-96 h-64">
    {/* <!-- Background Image with transparency --> */}
    <img src="/src/assets/logo3.png" alt="Background" class="absolute inset-0 w-full h-full object-cover opacity-10 rounded-lg"/>
    
    {/* <!-- Text on top of image --> */}
    <p class="relative z-10 text-brand text-6xl font-custom[0] flex items-center justify-center h-full text-center">
      Hair Salon
    </p>
  </div>
</div>

      {/* Banner Section */}
      <section className="bg-beige text-darkBrown py-20 px-6 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to Hairstylist</h1>
        <p className="text-lg md:text-xl max-w-2xl mb-6">
          Discover the best hairstyles, expert tutorials, and premium services tailored for you.
        </p>
        <Link
          to="/services"
          className="bg-white text-[rgba(107,6,6,1)] font-semibold px-6 py-3 rounded-md hover:bg-gray-100 transition"
        >
          Explore Services
        </Link>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-12 text-[rgba(107,6,6,1)]">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="font-semibold text-xl mb-2">Haircuts</h3>
            <p>Professional haircuts by experienced stylists for men and women.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="font-semibold text-xl mb-2">Coloring</h3>
            <p>Hair coloring services with high-quality products for vibrant results.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="font-semibold text-xl mb-2">Styling</h3>
            <p>Special occasion styling, braiding, and professional hair treatments.</p>
          </div>
        </div>
      </section>

      {/* Premium Plan Section */}
      <section className="py-20 px-6 bg-[rgba(107,6,6,0.05)] text-center">
        <h2 className="text-3xl font-bold mb-6 text-[rgba(107,6,6,1)]">Premium Plan</h2>
        <p className="max-w-2xl mx-auto mb-8">
          Join our premium plan for exclusive access to tutorials, workshops, and premium content.
        </p>
        <Link
          to="/sign-up"
          className="bg-[rgba(107,6,6,1)] text-white font-semibold px-6 py-3 rounded-md hover:bg-[rgba(107,6,6,0.8)] transition"
        >
          Get Premium
        </Link>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-12 text-[rgba(107,6,6,1)]">What Our Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="mb-4">“Amazing experience! My hair has never looked better.”</p>
            <h4 className="font-semibold">– Sarah K.</h4>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="mb-4">“Professional and friendly stylists. Highly recommend!”</p>
            <h4 className="font-semibold">– James T.</h4>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="mb-4">“Great tutorials and premium content for styling at home.”</p>
            <h4 className="font-semibold">– Emily R.</h4>
          </div>
        </div>
      </section>

    </div>
  )
}
