import Line from "../components/line"
import logo_pro from '../assets/logo_pro.svg'
import vkicon from '../assets/vkicon.svg'
import tel from '../assets/tel.svg'
import { navigation_info } from "../data/data.jsx"
import './style_section/footer.scss'

function Footer(){

    return (
        <section className="Footer_box" id="footer">
            <div className="footer_left">
                <a href='#about'>
                    <img src={logo_pro} alt="ProПодростков" />
                </a>
                <Line className="vert_u" />
                <p className="txt_footer">Центр правильного взросления</p>
            </div>
            <div className="footer_mid">
                {navigation_info.map((item) => (
                    <div className="footer_nav" key={item.id}>
                        <a target={item.id === 3 ? '_blank' : '_self'} className='linknav' href={item.href}>{item.title}</a>
                    </div>
                ))}
            </div>
            <div className="footer_right">
                <div className="footer_icon">
                    <img className="tel_icon_foot" src={tel} alt="Номер телефона:" />
                    <p>+7(978)111-63-30</p>
                </div>
                <div className="footer_icon">
                    <img className="vk_icon_foot" src={vkicon} alt="Вконтакте:" />
                    <a target="_blank" href="https://vk.ru/emotion_sev">vk.ru/emotion_sev</a>
                </div>
            </div>
        </section>
    )
}

export default Footer;