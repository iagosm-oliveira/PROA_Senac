export default function Denuncia() {
  return (
    <section className="denuncia_section" id="denuncia">
      <div className="container">
        <h2>Canais de Apoio e Denúncia</h2>
        <p className="subtitulo">
          Presenciou ou sofreu algum tipo de discriminação ou violência? Procure
          ajuda gratuitamente e de forma sigilosa.
        </p>

        <div className="canais_grid">
          <div className="canal_card">
            <h3>Disque 100</h3>
            <p>
              Canal nacional de Direitos Humanos para denunciar racismo,
              homofobia, transfobia e violações de direitos. Funciona 24h por
              dia.
            </p>
          </div>

          <div className="canal_card">
            <h3>Ligue 180</h3>
            <p>
              Central de Atendimento à Mulher. Recebe denúncias de violência,
              assédio e misoginia, além de orientar sobre direitos e proteção.
            </p>
          </div>

          <div className="canal_card">
            <h3>Polícia Militar — 190</h3>
            <p>
              Em situações de risco imediato ou flagrante de agressão física ou
              ameaça, acione a emergência imediatamente.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
