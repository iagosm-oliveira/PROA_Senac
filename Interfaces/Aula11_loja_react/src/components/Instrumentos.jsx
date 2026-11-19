import violaoImg from '../assets/img/guitarrinha.jpeg'

const produtos = [
  {
    id: 1,
    nome: 'VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE',
    preco: 'R$ 989,50',
  },
  {
    id: 2,
    nome: 'VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE',
    preco: 'R$ 989,50',
  },
  {
    id: 3,
    nome: 'VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE',
    preco: 'R$ 989,50',
  },
  {
    id: 4,
    nome: 'VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE',
    preco: 'R$ 989,50',
  },
]

export default function Instrumentos() {
  return (
    <section className="violao" id="instrumentos">
      {produtos.map((item) => (
        <div className="card" key={item.id}>
          <img src={violaoImg} alt={item.nome} />
          <h3>{item.nome}</h3>
          <p>{item.preco}</p>
        </div>
      ))}
    </section>
  )
}
