# Imaji Coffee — CSS Modules, SCSS і темна тема

Сайт кав'ярні на React + Vite за макетом Imaji Coffee UI Kit: головна сторінка, меню з фільтрами й кошиком, новини, події та сторінки окремих товарів і новин.

Проєкт продовжує попередні домашні роботи. У цій версії стилі переведені на **CSS Modules + SCSS** і додано **темну тему**.

## Що зроблено в цій домашній роботі

### CSS Modules

Кожен компонент і сторінка тепер мають файл `*.module.scss` замість звичайного `.css`:

```jsx
import styles from './Button.module.scss'

<button className={styles.button}>...</button>
```

- Vite перетворює назву класу на унікальну (`.button` → `._button_1fjs4_1`), тому однакові назви в різних компонентах більше не конфліктують. Через це класи стали короткими: `.title`, `.image`, `.price` замість `card__title`, `card__image`, `card__price`.
- Кілька класів з'єднуються шаблонним рядком: `` className={`${styles.badge} ${styles.badgeDark}`} ``.
- Модульні класи можна поєднувати з глобальними: `` className={`container ${styles.article}`} ``.
- Сторінки раніше ставили клас `button` на `<Link>`. З модулями клас компонента не можна взяти ззовні, тому `Button` тепер сам рендерить `<Link>`, якщо йому передати `to`: `<Button to="/menu" text="Go to menu" />`.

### SCSS

- **`styles/_variables.scss`**: SCSS-змінні (`$container-width`, `$white`, `$coffee-dark`) і міксини `container`, `reset-list`, `small-caps($size)`, `badge`.
- Кожен модуль підключає їх через `@use '../../styles/variables' as *;` і викликає міксини через `@include`.
- **Вкладеність:** `&:hover`, `&:disabled`, `&:hover .title`, вкладені селектори (`.gallery div`, `.form button`).
- **`styles/index.scss`**: глобальні стилі (`container`, `page-title`, `section-title`, `text`, `info`, `meta`, `image-placeholder`, `toast`).

### Темна тема (CSS custom properties + Context)

- Кольори задані CSS-змінними в `:root`, а в `[data-theme='dark']` вони перевизначаються: `--color-bg`, `--color-text`, `--color-light` тощо.
- `ThemeContext` (`context/ThemeContext.jsx`) зберігає тему в `useState`. `useEffect` ставить атрибут `data-theme` на `<html>` і запам'ятовує вибір у `localStorage`.
- Кнопка «🌙 Dark / ☀️ Light» у шапці викликає `toggleTheme` з контексту.

## Що було в проєкті раніше

- Форма оформлення на react-hook-form + Zod (`CheckoutForm`, `FormInput`).
- Кошик через React Context (`CartContext`, `CartProvider`, `useContext`).
- Роутинг (React Router): `Layout` з `Outlet`, `NavLink`, динамічні роути `/menu/:id` і `/news/:id` з `useParams`, сторінка 404.
- Контрольовані та неконтрольовані форми.
- Хуки React 19: `use()` + `Suspense`, `useActionState`, `useFormStatus`, `useOptimistic`.
- Завантаження даних через `fetch` у `useEffect`, оформлення замовлення.

## Структура проєкту

Кожен компонент і кожна сторінка лежать в окремій папці разом зі своїми стилями:

```
src/
├── components/
│   ├── Button/
│   │   ├── Button.jsx
│   │   └── Button.module.scss
│   ├── Header/
│   ├── Footer/
│   ├── Layout/
│   ├── ProductCard/
│   ├── NewsCard/
│   ├── CartItem/
│   ├── ControlledFilters/
│   ├── CheckoutForm/
│   ├── FormInput/
│   ├── UncontrolledSubscribeForm/
│   ├── MessageComponent/
│   ├── Modal/
│   └── SubmitButton/
├── pages/
│   ├── HomePage/
│   ├── StoryPage/
│   ├── MenuPage/
│   ├── ProductPage/
│   ├── SpacePage/
│   ├── EventsPage/
│   ├── NewsPage/
│   ├── NewsDetailPage/
│   ├── CartPage/
│   └── NotFoundPage/
├── context/
│   ├── CartContext.jsx
│   └── ThemeContext.jsx
├── styles/
│   ├── _variables.scss
│   └── index.scss
├── api/
├── App.jsx
├── main.jsx
public/
├── products.json
└── news.json
```

- `components/` — частини, що повторюються на різних сторінках.
- `pages/` — сторінки, кожна прив'язана до свого роуту.
- `context/` — контексти зі спільним станом.
- `styles/` — SCSS-змінні, міксини, глобальні стилі та кольори тем.

## Завантаження даних і життєвий цикл

- Дані (`products.json`, `news.json`) завантажуються через `fetch` у `useEffect` з async/await, зі станами завантаження («Loading...»), успіху та помилки.
- `useEffect` з `[]` — при монтуванні, з `[cart]` / `[id]` — при оновленні, функція очищення — при розмонтуванні (модальне вікно, таймер).

## Технології

- React 19
- React Router
- react-hook-form
- Zod
- Vite
- SCSS + CSS Modules
