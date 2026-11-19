import lojaImg from '../assets/img/loja.jpeg'

export default function QuemSomos() {
  return (
    <section className="fundo_vermelho" id="quem-somos">
      <div className="div_texto">
        <h3>Nossa Loja - Instrumentos Musicais</h3>
        <p>
          Se você é um amante da música, está em busca de um novo instrumento
          musical e não abre mão da qualidade, chegou ao lugar certo! Aqui em
          nossa loja você encontra os melhores itens, como: teclado, piano
          (digital e acústico), contrabaixo, bateria, guitarra, violão, sopro e
          muito mais! Nossos instrumentos possuem o selo de qualidade das
          melhores marcas do mercado! Escolha os seus favoritos e os receba em
          casa com toda a comodidade que você precisa. Confira nossas opções
          disponíveis e tenha em mãos instrumentos de ponta!
        </p>
      </div>

      <div className="div_img">
        <img src={lojaImg} alt="Interior da loja de instrumentos musicais" />
      </div>
    </section>
  )
}
