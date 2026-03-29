import { Routes, Route } from 'react-router-dom'
import { ModalProvider } from './context/ModalContext'
import { AuthProvider } from './context/AuthContext'

// Layout
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Modal  from './components/Modal'

// Pages
import Home          from './pages/Home'
import HowItWorks    from './pages/HowItWorks'
import FindCreators  from './pages/FindCreators'
import AboutUs       from './pages/AboutUs'
import Contact       from './pages/Contact'
import NotFound      from './pages/NotFound'

export default function App() {
  return (
    <AuthProvider>
      <ModalProvider>
        <Navbar />
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/how-it-works"   element={<HowItWorks />} />
          <Route path="/find-creators"  element={<FindCreators />} />
          <Route path="/about"          element={<AboutUs />} />
          <Route path="/contact"        element={<Contact />} />
          <Route path="*"               element={<NotFound />} />
        </Routes>
        <Footer />
        <Modal />
      </ModalProvider>
    </AuthProvider>
  )
}
