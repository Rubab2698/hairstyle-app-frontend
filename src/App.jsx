import { Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "./context/AuthContext"
import Layout from "./layout/layout"

// Public pages
import Home from "./pages/public/Home"
import About from "./pages/public/About"
import Services from "./pages/public/Services"
import Contact from "./pages/public/Contact"
import Login from "./pages/public/Login"
import SignUp from "./pages/public/Sign-Up"  

// Private pages
import Dashboard from "./pages/private/Dashboard"
import Workshops from "./pages/private/Workshops"
import PremiumPics from "./pages/private/PremiumPics"
import Tutorials from "./pages/private/Tutorials"
import Community from "./pages/private/Community"
import AskStylist from "./pages/private/AskStylist"
import Profile from "./pages/private/Profile"

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/login" />
}

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/about"
        element={
          <Layout>
            <About />
          </Layout>
        }
      />
      <Route
        path="/services"
        element={
          <Layout>
            <Services />
          </Layout>
        }
      />
      <Route
        path="/contact"
        element={
          <Layout>
            <Contact />
          </Layout>
        }
      />
      <Route
        path="/login"
        element={
          <Layout>
            <Login />
          </Layout>
        }
      />
      <Route
        path="/sign-up"   // ✅ yeh add karna zaroori tha
        element={
          <Layout>
            <SignUp />
          </Layout>
        }
      />

      {/* Private routes */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/workshops"
        element={
          <PrivateRoute>
            <Layout>
              <Workshops />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/premium-pics"
        element={
          <PrivateRoute>
            <Layout>
              <PremiumPics />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/tutorials"
        element={
          <PrivateRoute>
            <Layout>
              <Tutorials />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/community"
        element={
          <PrivateRoute>
            <Layout>
              <Community />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/ask-stylist-ai"
        element={
          <PrivateRoute>
            <Layout>
              <AskStylist />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Layout>
              <Profile />
            </Layout>
          </PrivateRoute>
        }
      />
    </Routes>
  )
}

export default App
