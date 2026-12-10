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

    // Индекс первой карточки
    const [startIndex, setStartIndex] = useState(0);

    // Ссылка на контейнер карточек
    const listRef = useRef(null);

    // Состояния свайпа
    const startX = useRef(0);
    const startTranslate = useRef(0);
    const currentTranslate = useRef(0);
    const lastMoveX = useRef(0);
    const lastMoveTime = useRef(0);
    const velocity = useRef(0);

    const isDragging = useRef(false);
    const didSwipe = useRef(false);

    // Настройки карусели — размеры подстраиваются под экран
    const [carouselMetrics, setCarouselMetrics] = useState({
        itemsPerPage: 3,
        cardWidth: 300,
        gap: 20
    });

    const itemsPerPage = carouselMetrics.itemsPerPage;
    const cardWidth = carouselMetrics.cardWidth;
    const gap = carouselMetrics.gap;
    const itemSize = cardWidth + gap;

    const totalItems = programs.length;

    const maxStartIndex = Math.max(
        0,
        totalItems - itemsPerPage
    );

    const currentItems = programs.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    // Автоматический пересчёт при изменении ширины окна
    useEffect(() => {
        const viewport = listRef.current?.parentElement;

        if (!viewport) return;

        const updateCarousel = () => {
            const screenWidth = window.innerWidth;
            const viewportWidth = viewport.clientWidth;

            let count = 3;
            let cardGap = 20;

            if (screenWidth <= 600) {
                count = 1;
                cardGap = 12;
            } else if (screenWidth <= 1000) {
                count = 2;
                cardGap = 16;
            }

            // ZOOM-FIX: Вычитаем 2 пикселя на погрешность браузера при зуме,
            // чтобы карточки гарантированно помещались.
            const newCardWidth = Math.max(
                0,
                (viewportWidth - cardGap * (count - 1)) / count - 2
            );

            setCarouselMetrics({
                itemsPerPage: count,
                cardWidth: newCardWidth,
                gap: cardGap
            });

            setStartIndex(prev =>
                Math.min(prev, Math.max(0, totalItems - count))
            );

            currentTranslate.current = 0;
            startTranslate.current = 0;

            if (listRef.current) {
                listRef.current.style.transition = 'none';
                listRef.current.style.transform = 'translateX(0)';
            }
        };

        const observer = new ResizeObserver(updateCarousel);

        observer.observe(viewport);
        window.addEventListener('resize', updateCarousel);

        updateCarousel();

        return () => {
            observer.disconnect();
            window.removeEventListener('resize', updateCarousel);
        };
    }, [totalItems]);

    // Блокировка прокрутки страницы при открытом окне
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

    // Сброс положения карусели
    const resetTransform = () => {
        if (listRef.current) {
            listRef.current.style.transition = 'transform 0.3s ease';
            listRef.current.style.transform = 'translateX(0)';
        }

        currentTranslate.current = 0;
        startTranslate.current = 0;
    };

    // Переключение карточек
    const handlePrev = () => {
        if (isDragging.current) return;

        const newIndex =
            startIndex === 0
                ? maxStartIndex
                : startIndex - 1;

        setStartIndex(newIndex);
        resetTransform();
    };

    const handleNext = () => {
        if (isDragging.current) return;

        const newIndex =
            startIndex === maxStartIndex
                ? 0
                : startIndex + 1;

        setStartIndex(newIndex);
        resetTransform();
    };

    // Изменение положения карточек
    const applyTransform = (value, withTransition = false) => {
        if (!listRef.current) return;

        listRef.current.style.transition = withTransition
            ? 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'none';

        listRef.current.style.transform = `translateX(${value}px)`;
    };

    // Начало свайпа
    const onPointerDown = (e) => {
        if (e.pointerType !== 'touch') return;

        isDragging.current = true;
        didSwipe.current = false;

        startX.current = e.clientX;
        lastMoveX.current = e.clientX;

        startTranslate.current = currentTranslate.current;

        lastMoveTime.current = performance.now();
        velocity.current = 0;

        if (e.currentTarget.setPointerCapture) {
            e.currentTarget.setPointerCapture(e.pointerId);
        }

        applyTransform(currentTranslate.current);
    };

    // Движение пальца
    const onPointerMove = (e) => {
        if (!isDragging.current || e.pointerType !== 'touch') return;

        const now = performance.now();

        const dt = now - lastMoveTime.current;
        const dx = e.clientX - lastMoveX.current;

        if (dt > 0) {
            velocity.current =
                velocity.current * 0.7 +
                (dx / dt) * 0.3;
        }

        lastMoveTime.current = now;
        lastMoveX.current = e.clientX;

        const delta = e.clientX - startX.current;

        if (Math.abs(delta) > 8) {
            didSwipe.current = true;
        }

        let next = startTranslate.current + delta;

        const minTranslate = -(maxStartIndex * itemSize);

        // Ограничение движения вправо
        if (next > 0) {
            next = next * 0.35;
        }

        // Ограничение движения влево
        if (next < minTranslate) {
            next = minTranslate + (next - minTranslate) * 0.35;
        }

        currentTranslate.current = next;

        applyTransform(next);
    };

    // Завершение свайпа
    const onPointerUp = (e) => {
        if (!isDragging.current || e.pointerType !== 'touch') return;

        isDragging.current = false;

        if (
            e.currentTarget.releasePointerCapture &&
            e.currentTarget.hasPointerCapture?.(e.pointerId)
        ) {
            e.currentTarget.releasePointerCapture(e.pointerId);
        }

        const offset = currentTranslate.current;
        const currentVelocity = velocity.current;

        const threshold = itemSize * 0.15;
        const isFastFlick = Math.abs(currentVelocity) > 0.5;

        let cardsToMove = 0;

        if (Math.abs(offset) > threshold || isFastFlick) {
            const direction =
                offset < 0 || (offset === 0 && currentVelocity < 0)
                    ? 1
                    : -1;

            cardsToMove = direction;

            if (isFastFlick) {
                const extra = Math.min(
                    2,
                    Math.floor(Math.abs(currentVelocity) * 1.5)
                );

                cardsToMove += direction * extra;
            }
        }

        const newIndex = Math.max(
            0,
            Math.min(maxStartIndex, startIndex + cardsToMove)
        );

        setStartIndex(newIndex);

        currentTranslate.current = 0;
        startTranslate.current = 0;

        requestAnimationFrame(() => {
            applyTransform(0, true);
        });
    };

    // Открытие карточки программы
    const handleCardClick = (program) => {
        if (didSwipe.current) {
            didSwipe.current = false;
            return;
        }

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

            {/* =================================
                МОДАЛЬНОЕ ОКНО ПРОГРАММЫ
            ================================= */}

            {selectedProgram && (
                <div
                    className="program_modal_overlay"
                    onClick={closeProgramModal}
                >
                    <div
                        className="program_modal_content"
                        onClick={(e) => e.stopPropagation()}
                    >


                        {/* Кнопка закрытия */}
                        <button
                            className="program_modal_close"
                            onClick={closeProgramModal}
                            aria-label="Закрыть окно"
                        >
                            ✕
                        </button>

                        {/* Название программы */}
                        <h2 className="program_modal_title">
                            {selectedProgram.text}
                        </h2>

                        {/* Основное содержимое */}
                        <div className="program_modal_body">

                            {/* Фотография */}
                            <div className='program_modal_img_box'>
                                <img
                                src={selectedProgram.img}
                                alt={selectedProgram.text}
                                className="program_modal_img"
                                />
                            </div>

                            {/* Описание и цена */}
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

            {/* =================================
                ДЕКОРАТИВНЫЙ ЭЛЕМЕНТ СВЕРХУ
            ================================= */}

            <div className="programs_box_list_korot">
                <img src={list_korotki} alt="" />
            </div>

            {/* =================================
                ЗАГОЛОВОК
            ================================= */}

            <div className="programs_heading">
                <h1>Наши программы</h1>
            </div>

            {/* =================================
                КАРУСЕЛЬ
            ================================= */}

            <div
                className="programs_plush_box"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
            >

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
                        style={{
                            '--card-width': `${cardWidth}px`,
                            '--card-gap': `${gap}px`
                        }}
                    >

                        {currentItems.map((item) => (
                            <div
                                key={item.id}
                                className="programs_plush"
                                onClick={() => handleCardClick(item)}
                            >

                                <div className="programs_plush_top">

                                    <img
                                        src={item.img}
                                        alt={item.text}
                                    />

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
                    className="box_arrow_right"onClick={handleNext}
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

            {/* =================================
                НИЖНИЙ БЛОК
            ================================= */}

            <section className="under_programs">
                {/* Декоративные листья сверху */}
                <div className="top_dark_list_programs">
                    <img src={list_dark3} alt="" />
                </div>

                {/* Текст */}
                <div className="under_programs_content">
                    <h1>Здесь не учат быть идеальными родителями</h1>
                    <p>
                        Здесь помогают услышать друг друга. Можно прийти
                        с вопросами, сомнениями и сложностями — начнём
                        с разговора.
                    </p>
                </div>

                {/* Кнопка */}
                <div className="under_programs_button">
                    <Button
                        text="Обсудить, что подойдёт нашей семье"
                        href="swap"
                        target="_blank"
                        onClick={() => setActiveWindow(4)}
                    />
                </div>

                {/* Декоративные листья снизу */}
                <div className="bot_dark_list_programs">
                    <img src={list_dark3} alt="" />
                </div>
            </section>


        </section>
    );
}

export default Programs;