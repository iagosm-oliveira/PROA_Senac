import whatsImg from '../assets/img/whats.png'
import instaImg from '../assets/img/insta.png'
import faceImg from '../assets/img/face.png'

export default function Footer() {
  return (
    <footer>
      <h4>Nossa Loja - Instrumentos Musicais</h4>
      <p>Rua Tito, 54 - Lapa</p>
      <p>São Paulo - Brasil</p>
      <div className="footer_redes">
        <img src={whatsImg} alt="WhatsApp" />
        <img src={instaImg} alt="Instagram" />
        <img src={faceImg} alt="Facebook" />
      </div>
    </footer>
  )
}
