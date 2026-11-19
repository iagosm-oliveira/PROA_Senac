import Header from './components/Header'
import QuemSomos from './components/QuemSomos'
import Instrumentos from './components/Instrumentos'
import Endereco from './components/Endereco'
import Contato from './components/Contato'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="foto_fundo">
      <main>
        <Header />
        <QuemSomos />
        <Instrumentos />
        <Endereco />
        <Contato />
        <Footer />
      </main>
    </div>
  )
}
