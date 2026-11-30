import Topo from './components/Topo'
import Temas from './components/Temas'
import Destaque from './components/Destaque'
import Fechamento from './components/Fechamento'

export default function App() {
  return (
    <>
      <Topo />
      <main>
        <Temas />
        <Destaque />
        <Fechamento />
      </main>
    </>
  )
}
