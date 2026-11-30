export default function Topo() {
  return (
    <>
      <header className="barra">
        <a href="#inicio" className="logo">Não é piada</a>
        <nav>
          <a href="#temas">Temas</a>
          <a href="#destaque">Reflexão</a>
          <a href="#denunciar">Denunciar</a>
        </nav>
      </header>

      <section id="inicio" className="abertura">
        <div className="abertura-grid">
          <h1>Preconceito quase nunca começa com agressão.</h1>
          <div className="abertura-texto">
            <p>
              Começa no comentário que todo mundo deixa passar, na piada no grupo e
              no preconceito tratado como coisa normal. Esta página reúne o essencial
              sobre racismo, misoginia, homofobia e transfobia: como aparecem no dia
              a dia, o que a lei diz e onde denunciar.
            </p>
            <div className="abertura-links">
              <a href="#temas" className="link-forte">Ler sobre os 4 temas ↓</a>
              <a href="#denunciar" className="link-suave">Ir direto para denúncia</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
