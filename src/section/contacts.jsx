import {useState} from 'react';
import { createPortal } from 'react-dom';
import green_vet from '../assets/green_vet.svg'
import list_light2 from '../assets/list_light2.svg'
import avt from '../assets/avt.svg'
import vkicon from '../assets/vkicon.svg'
import tel from '../assets/tel.svg'
import Line from '../components/line.jsx'
import Window from '../components/window.jsx'
import spot from '../assets/spot.svg'
import Button from '../components/button.jsx'
import Overlay from '../components/overlay.jsx';
import './style_section/contacts.scss'

function Contacts(){
    const [activeWindow, setactiveWindow] = useState(0);
    const Close = () =>{
        setactiveWindow(0);
    }

    return(
        <section className='contacts_box' id='contacts'>
            {activeWindow === 3 && createPortal(
                <>
                    <Overlay onClick={Close} />
                    <Window
                        className='active'
                        hrefvk='https://vk.ru/im/convo/67399823?tab=all'
                        onClose={Close}
                    />
                </>,
                document.body
            )}
            <div className='left_contact_box'>
                <div className='box_txt_contact'>
                    <h1>Давайте начнем с разговора</h1>
                    <p>Расскажите, что вас волнует. 
                        Психолог поможет сориентироваться и 
                        подобрать подходящий формат.
                    </p>
                </div>
                <div className='all_info'>
                    <div className='contact_info_ekat'>
                        <div>
                            <img className='photo_contact' src={avt} alt="" />
                        </div>
                        <div className='info_ek'>
                            <h3>Екатерина Колпакова</h3>
                            <p className='p_contact'>Подростковый и семейный психолог</p>
                        </div>
                    </div>
                    <Line className='vert'/>
                    <div className='contact_info_telvk'>
                        <div className='tel'>
                            <img className='photo_contact' src={tel} alt="Номер телефона:" />
                            <p>+7(978)111-63-30</p>
                        </div>
                        <div className='vk'>
                            <img className='photo_contact' src={vkicon} alt="Вконтакте:" />
                            <a target='_blank' href="https://vk.ru/emotion_sev">vk.ru/emotion_sev</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className='right_contact_box'>
                <div className='fly_list_contact'>
                    <img src={list_light2} alt="" />
                </div>

                
            <div className='mandarin_box'>
                <img className='mandarin_img' src={spot} alt="" />

                <div className='mandarin_group'>
                    <img className='mandarin_leaf' src={green_vet} alt="" />
                    <Button
                        text='Написать психологу'
                        href='swap'
                        onClick={() => {setactiveWindow(3)}}
                    />
                </div>
            </div>
            </div>

        </section>
    )
}

export default Contacts