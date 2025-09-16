import TrialBanner from "../pages/trialBanner"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Banner */}
      <TrialBanner />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 flex items-center scroll-auto justify-center p-6">
        {children}
      </main>

      {/* Footer */}
     
     <Footer/>
      
    </div>
  )
}
