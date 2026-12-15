# Imaji Coffee: Redux Toolkit та асинхронні дії

Сайт кав'ярні на React + Vite за макетом Imaji Coffee UI Kit: головна сторінка, меню з фільтрами й кошиком, новини, події, сторінки окремих товарів і новин.

Проєкт продовжує попередні домашні роботи. У цій версії (**ДЗ 46.1**) спільний стан переїхав з React Context у **Redux Toolkit**, а завантаження даних виконують **асинхронні дії** (`createAsyncThunk`).

## Що зроблено в цій домашній роботі

### Store

`src/app/store.js` створює store через `configureStore` і підключає три редюсери:

```js
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    news: newsReducer,
  },
})
```

У `main.jsx` застосунок обгорнутий у `<Provider store={store}>` з `react-redux`. Тепер будь-який компонент може читати store і надсилати в нього дії.

### Слайси (`src/app/slices/`)

- **`cartSlice.js`**: кошик. Звичайні редюсери `increaseQuantity`, `decreaseQuantity`, `removeFromCart` і `clearCart` змінюють `state` «напряму»: Redux Toolkit (Immer) сам робить з цього новий об'єкт. Початковий стан береться з `localStorage`.
- **`productsSlice.js`**: меню з `products.json`.
- **`newsSlice.js`**: новини з `news.json`.

### Асинхронні дії (`createAsyncThunk`)

`fetchProducts` і `fetchNews` завантажують дані через `fetch`. Якщо `response.ok` дорівнює false, вони кидають помилку.

```js
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await fetch('/products.json')
    if (!response.ok) {
      throw new Error('Could not load the menu')
    }
    return await response.json()
  }
)
```

Thunk сам надсилає три дії, і слайс обробляє їх у `extraReducers`:

| Дія | Що відбувається в state |
| --- | --- |
| `fetchProducts.pending` | `isLoading = true`, `error = null` |
| `fetchProducts.fulfilled` | `items = action.payload`, `isLoading = false` |
| `fetchProducts.rejected` | `error = action.error.message`, `isLoading = false` |

`App.jsx` запускає обидва завантаження один раз при монтуванні: `dispatch(fetchProducts())` і `dispatch(fetchNews())`. Раніше головна, сторінка новин і сторінка однієї новини завантажували `news.json` кожна окремо. Тепер новини завантажуються один раз і лежать у store.

Додавання в кошик теж асинхронне: thunk `addToCartWithDelay` чекає 800 мс (імітація запиту на сервер). Товар з'являється в кошику в `extraReducers` на `addToCartWithDelay.fulfilled`. Поки дія виконується, `useFormStatus` показує на кнопці «Adding...».

### Компоненти

- `useSelector((state) => state.cart.items)` читає дані зі store (Header, CartPage, MenuPage, HomePage, ProductPage, NewsPage, NewsDetailPage).
- `useDispatch()` надсилає дії: `dispatch(removeFromCart(item.id))`, `dispatch(clearCart())`, `dispatch(addToCartWithDelay(product))`.
- Сторінки більше не отримують `products` і `isLoading` через пропси, а самі беруть їх зі store.
- `useEffect` у `App` з залежністю `[cart]` зберігає кошик у `localStorage`.
- `CartContext` видалено. `ThemeContext` залишився: тема стосується лише вигляду, тому її можна тримати в контексті.
- У Chrome можна поставити розширення **Redux DevTools** і дивитися всі дії та стан store.

## Що було в проєкті раніше

- CSS Modules + SCSS, темна тема (CSS custom properties + ThemeContext).
- Форма оформлення на react-hook-form + Zod (`CheckoutForm`, `FormInput`).
- Роутинг (React Router): `Layout` з `Outlet`, `NavLink`, динамічні роути `/menu/:id` і `/news/:id` з `useParams`, сторінка 404.
- Контрольовані та неконтрольовані форми.
- Хуки React 19: `use()` + `Suspense`, `useActionState`, `useFormStatus`.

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
├── app/
│   ├── store.js
│   └── slices/
│       ├── cartSlice.js
│       ├── productsSlice.js
│       └── newsSlice.js
├── context/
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
- `app/` — Redux store і слайси.
- `context/` — контекст теми.
- `styles/` — SCSS-змінні, міксини, глобальні стилі та кольори тем.

## Завантаження даних і життєвий цикл

- Дані (`products.json`, `news.json`) завантажуються асинхронними діями `createAsyncThunk`. Стани завантаження («Loading...»), успіху та помилки лежать у слайсах.
- `useEffect` з `[]` — при монтуванні, з `[cart]` / `[id]` — при оновленні, функція очищення — при розмонтуванні (модальне вікно, таймер).

## Технології

- React 19
- React Router
- react-hook-form
- Zod
- Redux Toolkit + react-redux
- Vite
- SCSS + CSS Modules
