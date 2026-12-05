# Imaji Coffee — React Context

Сайт кав'ярні на React + Vite за макетом Imaji Coffee UI Kit: головна сторінка, меню з фільтрами й кошиком, новини, події та сторінки окремих товарів і новин.

Проєкт продовжує попередні домашні роботи. У цій версії кошик перенесено в **React Context**.

## Що зроблено в цій домашній роботі

### Кошик через Context

Раніше весь стан кошика жив в `App.jsx` і передавався пропсами через кілька рівнів (prop drilling):

- `cartCount`: App → Layout → Header (Layout сам його не використовував);
- `onAddToCart`: App → MenuPage / HomePage / ProductPage → ProductCard;
- `cart`, `onRemove`, `onChangeQuantity`: App → CartPage → CartItem.

Тепер усе, що стосується кошика, лежить у `src/context/CartContext.jsx`:

- `CartContext = createContext(null)`;
- `CartProvider` зберігає `cart` у `useState`, синхронізує його з `localStorage` і віддає через `value`: `cart`, `cartCount`, `total`, `addToCart`, `changeQuantity`, `removeFromCart`, `clearCart`;
- у `main.jsx` застосунок обгорнуто в `<CartProvider>`;
- компоненти беруть потрібне через `useContext(CartContext)`: Header (лічильник), ProductCard і ProductPage (додавання), CartPage і CartItem (кількість, видалення, сума).

## Що було в проєкті раніше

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
│   │   └── Button.css
│   ├── Header/
│   ├── Footer/
│   ├── Layout/
│   ├── ProductCard/
│   ├── NewsCard/
│   ├── CartItem/
│   ├── ControlledFilters/
│   ├── ControlledCheckoutForm/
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
│   └── CartContext.jsx
├── api/
├── App.jsx
├── main.jsx
└── index.css
public/
├── products.json
└── news.json
```

- `components/` — частини, що повторюються на різних сторінках.
- `pages/` — сторінки, кожна прив'язана до свого роуту.
- `context/` — контексти зі спільним станом.
- `index.css` — глобальні стилі та CSS-змінні (кольори, шрифт).

## Завантаження даних і життєвий цикл

- Дані (`products.json`, `news.json`) завантажуються через `fetch` у `useEffect` з async/await, зі станами завантаження («Loading...»), успіху та помилки.
- `useEffect` з `[]` — при монтуванні, з `[cart]` / `[id]` — при оновленні, функція очищення — при розмонтуванні (модальне вікно, таймер).

## Технології

- React 19
- React Router
- Vite
- CSS
