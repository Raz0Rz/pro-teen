# PROподростков — сайт центра психологической поддержки

Учебно-коммерческий проект: сайт-визитка центра психологической помощи подросткам и родителям.  
Сделан на **React + Vite**, собирается в статику и задеплоен на **Yandex Object Storage**.

## 🔗 Демо

**https://www.pro-teen.ru**

---

## 🛠 Мой стек

* **React** — функциональные компоненты, хуки (`useState`, `useRef`, `useEffect`)
* **Vite** — сборка, dev-сервер, `base` для деплоя
* **SCSS / CSS** — стили, адаптив, медиазапросы
* **JavaScript (ES6+)** — модули, деструктуризация, работа с DOM через refs
* **Git / GitHub** — версионирование, деплой-ветка
* **Yandex Object Storage** — статический хостинг
* **Yandex Certificate Manager** — HTTPS (Let's Encrypt)
* **Reg.ru** — домен и DNS (CNAME)

---

## 📁 Структура проекта

pro-teen/
├── public/                  # статика без хешей
├── src/
│   ├── assets/              # svg, png, шрифты
│   ├── components/          # кнопки, окна, оверлеи
│   ├── data/                # тексты, программы
│   ├── section/             # секции страницы
│   ├── style_section/       # стили секций
│   ├── App.jsx
│   ├── App.scss
│   ├── index.css
│   ├── main.jsx
│   └── responsive.scss
├── index.html
├── package.json
├── vite.config.js
└── README.md

---

## 🚀 Запуск локально

npm install
npm run dev

Откроется `http://localhost:5173/`

---

## 📦 Сборка

npm run build

Результат — папка `dist/`:

dist/
├── assets/
├── icons.svg
├── index.html
└── logo_pro.svg

В `vite.config.js`:

export default defineConfig({
  plugins: [react()],
  base: './',
})

---

## 🧩 Что реализовано

* Лендинг с секциями: о центре, программы, отзывы/контакты
* Модальные окна с деталями программ
* Карусель программ с переключением стрелками и свайпом
* Адаптивная вёрстка (мобильные, планшеты, десктоп)
* Кастомные компоненты: кнопки, окна, оверлеи
* Работа с ассетами: SVG-логотипы, PNG-иллюстрации
* Деплой статики на облачный хостинг
* Настройка домена, DNS-записи CNAME, HTTPS-сертификата

---

## ⚠️ Ограничения

* **SPA-роутинг**: хостинг не поддерживает `try_files`. При обновлении внутреннего маршрута (`/programs`) будет 404. Навигация работает внутри приложения.
* **HTTPS только на `www`**: корневой домен без `www` по HTTPS не откроется.
* **Публичный доступ** к объектам обязателен для хостинга.
* **DNS-распространение**: после смены NS/CNAME — до 24–48 часов.

---

## 🧪 Проверка

nslookup -type=CNAME www.pro-teen.ru 8.8.8.8
curl -I https://www.pro-teen.ru

---

## 📌 Итог

* Основной адрес: **https://www.pro-teen.ru**
* Корень: редирект по HTTP на `www`
* Хостинг: Yandex Object Storage
* Сертификат: Let's Encrypt (Certificate Manager)
* Деплой: `npm run build` → загрузить `dist/` в бакет

---

## 👤 Автор

**Raz0Rz**  
GitHub: https://github.com/Raz0Rz