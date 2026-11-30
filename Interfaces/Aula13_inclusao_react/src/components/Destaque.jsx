import { useEffect, useRef, useState } from 'react'
import { destaque } from '../dados'

const limitar = (valor, min = 0, max = 1) => Math.min(max, Math.max(min, valor))
const faixa = (p, inicio, fim) => limitar((p - inicio) / (fim - inicio))

export default function Destaque() {
  const secaoRef = useRef(null)
  const [progresso, setProgresso] = useState(0)

  useEffect(() => {
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduzido) {
      setProgresso(1)
      return
    }

    let quadro = 0
    const atualizar = () => {
      quadro = 0
      const el = secaoRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      if (total <= 0) {
        setProgresso(1)
        return
      }
      setProgresso(limitar(-rect.top / total))
    }

    const aoRolar = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar)
    }

    atualizar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    window.addEventListener('resize', aoRolar)
    return () => {
      window.removeEventListener('scroll', aoRolar)
      window.removeEventListener('resize', aoRolar)
      if (quadro) cancelAnimationFrame(quadro)
    }
  }, [])

  const palavras = destaque.frase.split(' ')
  const aberturaFoto = faixa(progresso, 0, 0.4)
  const corteV = (1 - aberturaFoto) * 26
  const corteH = (1 - aberturaFoto) * 32
  const zoomFoto = 1.35 - faixa(progresso, 0, 0.6) * 0.35
  const legendaVisivel = faixa(progresso, 0.62, 0.78)
  const fimCena = faixa(progresso, 0.76, 0.96)

  return (
    <section id="destaque" ref={secaoRef} className="destaque" aria-label="Frase citada por Vinícius Júnior">
      <div className="destaque-palco">
        <div className="destaque-fundo" style={{ opacity: fimCena }} />
        <div className="destaque-conteudo">
          <figure
            className="destaque-foto"
            style={{
              clipPath: `inset(${corteV}% ${corteH}% ${corteV}% ${corteH}%)`,
              opacity: 1 - fimCena * 0.65,
            }}
          >
            <img
              src={destaque.foto}
              alt={destaque.alt}
              style={{ transform: `scale(${zoomFoto})` }}
            />
          </figure>

          <div className="destaque-texto">
            <span className="destaque-etiqueta">Frase citada</span>
            <blockquote>
              “
              {palavras.map((palavra, i) => {
                const inicio = 0.18 + (i / palavras.length) * 0.42
                const visivel = faixa(progresso, inicio, inicio + 0.12)
                return (
                  <span
                    key={i}
                    style={{
                      opacity: 0.1 + visivel * 0.9,
                      filter: `blur(${(1 - visivel) * 6}px)`,
                    }}
                  >
                    {palavra}{' '}
                  </span>
                )
              })}
              ”
            </blockquote>

            <p
              className="destaque-legenda"
              style={{
                opacity: legendaVisivel,
                transform: `translateY(${(1 - legendaVisivel) * 18}px)`,
              }}
            >
              {destaque.legenda}
            </p>

            <div className="destaque-acao">
              <a
                href="#denunciar"
                style={{
                  opacity: fimCena,
                  transform: `translateY(${(1 - fimCena) * 100}%)`,
                }}
              >
                Como agir e onde denunciar ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
