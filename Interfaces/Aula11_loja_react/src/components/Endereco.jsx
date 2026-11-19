export default function Endereco() {
  return (
    <section className="mapa" id="endereco">
      <iframe
        title="Mapa da loja"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d228.63272327947203!2d-46.69185963408605!3d-23.528057489870367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef8775663b04f%3A0x923835e9005f8309!2sSenac%20Lapa%20Tito!5e0!3m2!1spt-BR!2sbr!4v1788104349028!5m2!1spt-BR!2sbr"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />

      <div className="texto_mapa">
        <h2>Nossa Loja - Instrumentos Musicais</h2>
        <p>
          Está situada na Rua Tito, 54 - Pompéia, próximo ao teatro Cacilda
          Becker, em uma construção do século XIX, numa área de 500m2, com uma
          variada gama de instrumentos, em um ambiente agradável para toda a
          família!
        </p>
      </div>
    </section>
  )
}
