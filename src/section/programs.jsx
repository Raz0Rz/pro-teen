import { useState, useRef, useEffect } from 'react';

import list_dlini from '../assets/list_dlini.svg';
import list_korotki from '../assets/list_korotki.svg';
import list_dark3 from '../assets/list_dark3.svg';
import arrow from '../assets/arrow.svg';

import { programs } from '../data/data.jsx';

import Button from '../components/button.jsx';
import Window from '../components/window.jsx';
import Overlay from '../components/overlay.jsx';

import './style_section/style_programs.css';

function Programs() {
    // Окно для кнопки в нижней части
    const [activeWindow, setActiveWindow] = useState(0);

    // Выбранная программа для модального окна
    const [selectedProgram, setSelectedProgram] = useState(null);

    // Индекс первой карточки (для работы стрелок)
    const [startIndex, setStartIndex] = useState(0);

    // Ссылка на контейнер карточек
    const listRef = useRef(null);

    // Настройки карусели
    const [itemsPerPage, setItemsPerPage] = useState(3);

    // Пересчет количества карточек при изменении ширины окна
    useEffect(() => {
        const updateCarousel = () => {
            const screenWidth = window.innerWidth;
            let count = 3;

            if (screenWidth <= 600) {
                count = 1;
            } else if (screenWidth <= 1000) {
                count = 2;
            }

            setItemsPerPage(count);
        };

        window.addEventListener('resize', updateCarousel);
        updateCarousel();

        return () => window.removeEventListener('resize', updateCarousel);
    }, []);

    // Блокировка прокрутки страницы при открытом модальном окне
    useEffect(() => {
        document.body.style.overflow = selectedProgram ? 'hidden' : '';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setSelectedProgram(null);
            }
        };

        if (selectedProgram) {
            document.addEventListener('keydown', handleKeyDown);
        }

        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedProgram]);

    // Закрытие нижнего окна
    const handleClose = () => {
        setActiveWindow(0);
    };

    // --- ЛОГИКА КАРУСЕЛИ ---

    // Функция плавной прокрутки к определенной карточке
    const scrollToCard = (index) => {
        if (!listRef.current) return;
        
        const card = listRef.current.children[index];
        if (card) {
            card.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'start'
            });
        }
    };

    // Обработчик стрелки "Вперед"
    const handleNext = () => {
        setStartIndex((prev) => {
            const nextIndex = Math.min(prev + 1, programs.length - itemsPerPage);
            scrollToCard(nextIndex);
            return nextIndex;
        });
    };

    // Обработчик стрелки "Назад"
    const handlePrev = () => {
        setStartIndex((prev) => {
            const nextIndex = Math.max(prev - 1, 0);
            scrollToCard(nextIndex);
            return nextIndex;
        });
    };

    // Следим за ручным свайпом (скроллом), чтобы обновлять стрелки
    const handleScroll = () => {
        if (!listRef.current) return;
        
        const { scrollLeft, scrollWidth, clientWidth } = listRef.current;
        const cardWidth = scrollWidth / programs.length;
        
        // Вычисляем, какая карточка сейчас первая
        const newIndex = Math.round(scrollLeft / cardWidth);
        
        // Ограничиваем, чтобы не выйти за пределы
        const maxIndex = programs.length - itemsPerPage;
        if (newIndex !== startIndex && newIndex <= maxIndex) {
            setStartIndex(newIndex);
        }
    };

    // Открытие карточки программы
    const handleCardClick = (program) => {
        setSelectedProgram(program);
    };

    // Закрытие модального окна
    const closeProgramModal = () => {
        setSelectedProgram(null);
    };

    return (
        <section id="programs" className="programs_box">

            {/* Окно для нижней кнопки */}
            {activeWindow === 4 && <Overlay onClick={handleClose} />}
            {activeWindow === 4 && (
                <Window
                    className="active"
                    hrefvk="https://vk.ru/im/convo/67399823?tab=all"
                    onClose={handleClose}
                />
            )}

            {/* МОДАЛЬНОЕ ОКНО ПРОГРАММЫ */}
            {selectedProgram && (
                <div
                    className="program_modal_overlay"
                    onClick={closeProgramModal}
                >
                    <div
                        className="program_modal_content"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="program_modal_close"
                            onClick={closeProgramModal}
                            aria-label="Закрыть окно"
                        >
                            ✕
                        </button>

                        <h2 className="program_modal_title">
                            {selectedProgram.text}
                        </h2>

                        <div className="program_modal_body">
                            <div className='program_modal_img_box'>
                                <img
                                    src={selectedProgram.img}
                                    alt={selectedProgram.text}
                                    className="program_modal_img"
                                />
                            </div>

                            <div className="program_modal_text">
                                <div className="program_modal_decoration">
                                    <img src={list_dlini} alt="" />
                                </div>
                                <p>
                                    {selectedProgram.description ||
                                        'Подробности программы можно уточнить у нашего центра.'}
                                </p>

                                <h3 className="program_modal_price">
                                    {selectedProgram.price} ₽
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ДЕКОРАТИВНЫЙ ЭЛЕМЕНТ СВЕРХУ */}
            <div className="programs_box_list_korot">
                <img src={list_korotki} alt="" />
            </div>

            {/* ЗАГОЛОВОК */}
            <div className="programs_heading">
                <h1>Наши программы</h1>
            </div>

            {/* КАРУСЕЛЬ */}
            <div className="programs_plush_box">
                {/* Стрелка влево */}
                <button
                    className="box_arrow_left"
                    onClick={handlePrev}
                    aria-label="Предыдущие программы"
                    type="button"
                >
                    <img src={arrow} alt="" />
                </button>

                {/* Область просмотра карточек */}
                <div className="programs_viewport">
                    <div
                        ref={listRef}
                        className="programs_list_wrapper"
                        onScroll={handleScroll}
                    >
                        {programs.map((item) => (
                            <div
                                key={item.id}
                                className="programs_plush"
                                onClick={() => handleCardClick(item)}
                            >
                                <div className="programs_plush_top">
                                    <img src={item.img} alt={item.text} />
                                    <h2>{item.text}</h2>
                                </div>
                                <div className="programs_plush_bot">
                                    <h2>{item.price} ₽</h2>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Стрелка вправо */}
                <button
                    className="box_arrow_right"
                    onClick={handleNext}
                    aria-label="Следующие программы"
                    type="button"
                >
                    <img src={arrow} alt="" />
                </button>

                {/* Декоративная ветка снизу */}
                <div className="programs_box_list_dlin">
                    <img src={list_dlini} alt="" />
                </div>
            </div>

            {/* НИЖНИЙ БЛОК */}
            <section className="under_programs">
                <div className="top_dark_list_programs">
                    <img src={list_dark3} alt="" />
                </div>

                <div className="under_programs_content">
                    <h1>Здесь не учат быть идеальными родителями</h1>
                    <p>
                        Здесь помогают услышать друг друга. Можно прийти
                        с вопросами, сомнениями и сложностями — начнём
                        с разговора.
                    </p>
                </div>

                <div className="under_programs_button">
                    <Button
                        text="Обсудить, что подойдёт нашей семье"
                        href="swap"
                        target="_blank"
                        onClick={() => setActiveWindow(4)}
                    />
                </div>

                <div className="bot_dark_list_programs">
                    <img src={list_dark3} alt="" />
                </div>
            </section>

        </section>
    );
}

export default Programs;