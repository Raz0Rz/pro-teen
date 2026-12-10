import {useState} from 'react';
import Button from '../components/button.jsx'
import Line from '../components/line.jsx'
import {main_text_top, main_text_bot, znachki} from '../data/data.jsx'
import ball from '../assets/mini_bro.svg'
import main_photo from '../assets/main_photo.png'
import yellow_list from '../assets/yellow_list.svg'
import green_list from '../assets/green_list.svg'
import list_dark2 from '../assets/list_dark2.svg'
import Window from '../components/window.jsx'
import Overlay from '../components/overlay.jsx';
import './style_section/about.scss'


function About(){
    const [activeWindow, setactiveWindow] = useState(0);
    const Close = () =>{
        setactiveWindow(0);
    }

    return(
        <section className='about_box' id='about'>
            {activeWindow === 2 && <Overlay onClick={Close} />}
            {activeWindow === 2 &&
            (<Window 
                className='active'
                hrefvk='https://vk.ru/emotion_sev'
                onClose = {Close}
            />
            )}
            <section className='top_about_box'>
                <div className='top_left_about_box'>
                    <div className='txt_about_box'>
                        <h2>{main_text_top.h2}</h2>
                        <h1>{main_text_top.h1}</h1>
                        <p>{main_text_top.text}</p>
                    </div>
                    <div className='btn-box'>
                        <Button
                            text='Подобрать программу'
                            href='#programs'
                        />
                        <Button 
                            text='Познакомиться с центром'
                            href='swap'
                            className='uniq'
                            target='_blank'
                            onClick={() => {setactiveWindow(2)}}
                        />
                    </div>
                    <Line
                    className='lite'
                    width='815px'
                     />
                    <div className='text_under_btn_about'>
                        <p className='cust_text'>
                            Поддержка подростков и родителей
                        </p>
                        <img src={ball} alt="" />
                        <p className='cust_text'>
                            Севастополь и онлайн
                        </p>
                    </div>
                </div>
                <div className='top_right_about_box'>
                    <img className='mainphoto' src={main_photo} alt="" />
                    <div className='ylist'>
                        <img src={yellow_list} alt="" />
                    </div>
                    <div className='glist'>
                        <img src={green_list} alt="" />
                    </div>
                </div>
            </section>
            <section className='bot_about_box'>
                <div className='bot_left_about_box'>
                    <div className='txt_h1_about'>
                        <h1>{main_text_bot.h1}</h1>
                    </div>
                    <div className='txt_p_about'>
                        <p>{main_text_bot.text}</p>
                    </div>
                    <div className='list_about_green'>
                        <img src={list_dark2} alt="" />
                    </div>
                </div>
                <div className='bot_right_about_box'>
                    <Line 
                    className='vert'
                    />
                    {znachki.map((item) => (
                        <div className='znachki' key = {item.id}>
                            <div className='box_img_znach'>
                                <img src={item.photo} alt="" />
                            </div>
                            <div className='box_txt_znach'>
                                <p className='text_znachki'>{item.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </section>
    )
}

export default About;