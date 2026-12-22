# PROподростков — сайт центра психологической поддержки

Коммерческий проект: сайт-визитка центра психологической помощи подросткам и родителям.  
Сделан на **React + Vite**, собирается в статику и задеплоен на **Yandex Object Storage**.

## 🔗 Демо

**https://pro-teen.ru**

---

## 🛠 Мой стек

* **React** — функциональные компоненты, хуки (`useState`, `useRef`, `useEffect`)
* **Vite** — сборка, dev-сервер, `base` для деплоя
* **SCSS / CSS** — стили, адаптив, медиазапросы
* **JavaScript (ES6+)** — модули, деструктуризация, работа с DOM через refs
* **Git / GitHub** — версионирование
* **Yandex Object Storage** — статический хостинг
* **Yandex Certificate Manager** — HTTPS (Let's Encrypt)
* **Reg.ru** — домен и DNS

---

## 📁 Структура проекта

```text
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
```

---

## 🚀 Запуск локально

```bash
npm install
npm run dev
```

Откроется `http://localhost:5173/`

---

## 📦 Сборка

```bash
npm run build
```

Результат — папка `dist/`:

```text
dist/
├── assets/
├── icons.svg
├── index.html
└── logo_pro.svg
```

В `vite.config.js`:

```js
export default defineConfig({
  plugins: [react()],
  base: './',
})
```

---

## 🧩 Что реализовано

* Лендинг с секциями: о центре, программы, отзывы/контакты
* Модальные окна с деталями программ
* Карусель программ с переключением стрелками и свайпом
* Адаптивная вёрстка (мобильные, планшеты, десктоп)
* Кастомные компоненты: кнопки, окна, оверлеи
* Работа с ассетами: SVG-логотипы, PNG-иллюстрации
* Деплой статики на облачный хостинг
* Настройка домена, DNS, HTTPS-сертификата

---

## ⚠️ Ограничения

* **SPA-роутинг**: хостинг не поддерживает `try_files`. При обновлении внутреннего маршрута (`/programs`) будет 404. Навигация работает внутри приложения.
* **Публичный доступ** к объектам обязателен для хостинга.
* **DNS-распространение**: после смены NS/CNAME — до 24–48 часов.

---

## 🧪 Проверка

```bash
nslookup pro-teen.ru 8.8.8.8
curl -I https://pro-teen.ru
```

---

## 📌 Итог

* Основной адрес: **https://pro-teen.ru**
* Хостинг: Yandex Object Storage
* Сертификат: Let's Encrypt (Certificate Manager)
* Деплой: `npm run build` → загрузить `dist/` в бакет

---

## 👤 Автор

**Raz0Rz**  
GitHub: https://github.com/Raz0Rz
