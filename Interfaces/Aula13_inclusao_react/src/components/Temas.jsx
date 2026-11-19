import { useState } from 'react'

const temas = [
  {
    id: 'racismo',
    titulo: 'Racismo',
    cor: '#b45309',
    resumo:
      'Discriminação ou preconceito baseado na raça, cor ou origem étnica, que limita oportunidades e fere a dignidade humana.',
    comoCombater:
      'No Brasil, racismo e injúria racial são crimes inafiançáveis (Lei nº 7.716/1989). Reconhecer privilégios, valorizar a história negra e indígena e denunciar atos discriminatórios é papel de todos.',
  },
  {
    id: 'misoginia',
    titulo: 'Misoginia',
    cor: '#be185d',
    resumo:
      'Ódio, desprezo ou preconceito direcionado às mulheres, muitas vezes naturalizado em piadas, desigualdade salarial e violência.',
    comoCombater:
      'Promover igualdade de oportunidades, respeitar a autonomia das mulheres e não se calar diante de assédio ou violência doméstica (Lei Maria da Penha - Lei nº 11.340/2006).',
  },
  {
    id: 'homofobia',
    titulo: 'Homofobia',
    cor: '#4338ca',
    resumo:
      'Aversão, discriminação ou violência contra pessoas gays, lésbicas e bissexuais por conta de sua orientação sexual.',
    comoCombater:
      'Desde 2019, o STF equiparou a homofobia ao crime de racismo. O combate passa por respeito no ambiente escolar, profissional e familiar, garantindo segurança e direitos iguais.',
  },
  {
    id: 'transfobia',
    titulo: 'Transfobia',
    cor: '#0f766e',
    resumo:
      'Preconceito, exclusão social e violência contra pessoas transgênero e travestis, que afeta acesso a emprego, saúde e educação.',
    comoCombater:
      'Respeitar o nome social e os pronomes de cada pessoa, combater a exclusão no mercado de trabalho e denunciar qualquer violência (também tipificada como crime pelo STF).',
  },
]

export default function Temas() {
  const [selecionado, setSelecionado] = useState('todos')

  const lista =
    selecionado === 'todos'
      ? temas
      : temas.filter((item) => item.id === selecionado)

  return (
    <section className="temas_section" id="temas">
      <div className="container">
        <h2>Entenda e Combata</h2>
        <p className="subtitulo">
          Filtre por tema para saber o que caracteriza cada forma de preconceito
          e como agir.
        </p>

        <div className="filtros">
          <button
            className={selecionado === 'todos' ? 'ativo' : ''}
            onClick={() => setSelecionado('todos')}
          >
            Todos
          </button>
          {temas.map((t) => (
            <button
              key={t.id}
              className={selecionado === t.id ? 'ativo' : ''}
              onClick={() => setSelecionado(t.id)}
            >
              {t.titulo}
            </button>
          ))}
        </div>

        <div className="cards_grid">
          {lista.map((tema) => (
            <article
              key={tema.id}
              className="tema_card"
              style={{ borderTop: `5px solid ${tema.cor}` }}
            >
              <h3 style={{ color: tema.cor }}>{tema.titulo}</h3>
              <p>{tema.resumo}</p>
              <div className="combate_box">
                <strong>Como combater:</strong>
                <p>{tema.comoCombater}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
