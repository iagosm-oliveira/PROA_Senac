import { useState } from 'react'
import whatsImg from '../assets/img/whats.png'
import instaImg from '../assets/img/insta.png'
import faceImg from '../assets/img/face.png'

export default function Contato() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [pedido, setPedido] = useState('')
  const [enviado, setEnviado] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setEnviado(true)
    setNome('')
    setEmail('')
    setPedido('')
  }

  return (
    <section className="contato" id="contato">
      <form onSubmit={handleSubmit}>
        <label htmlFor="nome">Entre com o seu nome:</label>
        <input
          id="nome"
          type="text"
          placeholder="Digite seu nome aqui:"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <label htmlFor="email">Entre com o seu e-mail:</label>
        <input
          id="email"
          type="email"
          placeholder="Digite seu email aqui:"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <textarea
          placeholder="Faça seu pedido por aqui:"
          rows="5"
          value={pedido}
          onChange={(e) => setPedido(e.target.value)}
          required
        />

        <button type="submit">Enviar</button>
        {enviado && <p className="msg_enviada">Pedido enviado com sucesso!</p>}
      </form>

      <div className="redes">
        <h3>Acesse também nossas redes sociais:</h3>
        <div className="redes_icones">
          <img src={whatsImg} alt="WhatsApp" />
          <img src={instaImg} alt="Instagram" />
          <img src={faceImg} alt="Facebook" />
        </div>
      </div>
    </section>
  )
}
