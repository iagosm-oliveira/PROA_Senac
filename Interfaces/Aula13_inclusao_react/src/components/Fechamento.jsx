import { atitudes, canais, destaque } from '../dados'

export default function Fechamento() {
  return (
    <>
      <section className="secao">
        <div className="cabecalho-secao">
          <span className="etiqueta">No dia a dia</span>
          <h2>O que dá pra fazer agora.</h2>
        </div>

        <ol className="grade-atitudes">
          {atitudes.map((item, i) => (
            <li key={item.titulo}>
              <span className="indice">0{i + 1}</span>
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="denunciar" className="secao secao-denuncia">
        <div className="cabecalho-secao">
          <span className="etiqueta">Canais gratuitos</span>
          <h2>Viu ou passou por isso? Denuncie.</h2>
        </div>

        <div className="grade-canais">
          {canais.map((canal) => (
            <div key={canal.numero} className="item-canal">
              <span className="numero-canal">{canal.numero}</span>
              <h3>{canal.nome}</h3>
              <p>{canal.detalhe}</p>
            </div>
          ))}
        </div>

        <p className="nota-bo">
          Você também pode registrar boletim de ocorrência em qualquer delegacia ou pela delegacia eletrônica do seu estado.
        </p>
      </section>

      <footer className="rodape">
        <p><strong>Não é piada</strong> · Atividade 13 de Interfaces (PROA / Senac) · Iago Oliveira</p>
        <p className="credito">Foto: {destaque.credito}</p>
      </footer>
    </>
  )
}
