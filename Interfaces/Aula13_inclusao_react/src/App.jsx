import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Temas from './components/Temas'
import Denuncia from './components/Denuncia'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Temas />
        <Denuncia />
      </main>
      <Footer />
    </div>
  )
}
