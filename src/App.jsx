import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Creations from './pages/Creations'
import Comment from './pages/Comment'
import Commande from './pages/Commande'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-cream">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/creations" element={<Creations />} />
            <Route path="/comment-ca-marche" element={<Comment />} />
            <Route path="/commande" element={<Commande />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
