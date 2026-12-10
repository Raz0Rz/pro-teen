import { useState } from 'react';
import logo from '../assets/logo_pro.svg';
import { createPortal } from 'react-dom';
import { navigation_info } from '../data/data.jsx';
import Button from '../components/button.jsx';
import Window from '../components/window.jsx';
import Overlay from '../components/overlay.jsx';
import './style_section/header.scss';

function Header() {
    const [activeWindow, setActiveWindow] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);

    const Close = () => {
        setActiveWindow(0);
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <header>
            {activeWindow === 1 && createPortal(
                <>
                    <Overlay onClick={Close} />
                    <Window
                        className="active"
                        hrefvk="https://vk.ru/im/convo/67399823?tab=all"
                        onClose={Close}
                    />
                </>,
                document.body
            )}

            <div className="box_logo">
                <a href="#about" onClick={closeMenu}>
                    <img src={logo} alt="ProПодростков" />
                </a>
            </div>

            <button
                className={`mobile_menu_toggle ${menuOpen ? 'is-open' : ''}`}
                type="button"
                aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <nav className={`box_navigation ${menuOpen ? 'is-open' : ''}`}>
                {navigation_info.map((item) => (
                    <div className="box_linknav" key={item.id}>
                        <a
                            target={item.id === 3 ? '_blank' : '_self'}
                            rel={item.id === 3 ? 'noreferrer' : undefined}
                            className="linknav"
                            href={item.href}
                            onClick={closeMenu}
                        >
                            {item.title}
                        </a>
                    </div>
                ))}
                <Button
                    text="Написать нам"
                    href="swap"
                    onClick={() => {
                        closeMenu();
                        setActiveWindow(1);
                    }}
                    className="alt"
                />
            </nav>
        </header>
    );
}

export default Header;