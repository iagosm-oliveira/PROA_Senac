import { temas } from '../dados'

export default function Temas() {
  return (
    <section id="temas" className="secao">
      <div className="cabecalho-secao">
        <span className="etiqueta">Os quatro temas</span>
        <h2>Muda o alvo, mas a lógica é a mesma.</h2>
      </div>

      <div className="grade-temas">
        {temas.map((tema) => (
          <article key={tema.id} className="item-tema">
            <span className="indice">{tema.numero}</span>
            <h3>{tema.nome}</h3>
            <p className="resumo">{tema.resumo}</p>
            <p className="detalhe"><strong>No dia a dia:</strong> {tema.exemplos}</p>
            <p className="detalhe"><strong>Na lei:</strong> {tema.lei}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
