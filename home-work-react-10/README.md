# Imaji Coffee: реєстрація на React Hook Form + Zod

Сайт кав'ярні на React + Vite за макетом Imaji Coffee UI Kit: головна сторінка, меню з фільтрами й кошиком, новини, події, сторінки окремих товарів і новин.

Проєкт продовжує попередні домашні роботи. У цій версії (**ДЗ 47.1**) додано сторінку **`/join`** з формою реєстрації в клуб кав'ярні. Форма зроблена на **React Hook Form** з валідацією через **Zod**.

## Що зроблено в цій домашній роботі

### Сторінка `/join`

- `pages/JoinPage`: зліва переваги клубу, справа форма.
- На сторінці Community є кнопка «Join the club», яка веде на `/join`.

### Форма `components/RegisterForm`

Поля форми та правила перевірки:

| Поле | Перевірка |
| --- | --- |
| Name | мінімум 2 символи |
| Email | правильний email (`z.email`) |
| Age | число від 16 до 100 (`register('age', { valueAsNumber: true })`) |
| Favorite drink | `<select>`, треба вибрати напій |
| Password | мінімум 8 символів, хоча б одна велика літера й одна цифра (`.regex`) |
| Repeat password | має збігатися з паролем |
| Community rules | чекбокс має бути відмічений |

**Як це працює:**

- `useForm({ defaultValues, resolver: zodResolver(registerSchema), mode: 'onTouched' })`: помилка з'являється, коли користувач виходить з поля, а далі оновлюється під час введення. У режимі `onBlur` `isValid` перераховується тільки при втраті фокусу, тому кнопка могла лишатися вимкненою після вибору останнього поля.
- `register('name')` підключає поле до форми. Інпути рендерить уже знайомий компонент `FormInput` (label + input + текст помилки).
- Перевірка, що паролі однакові, порівнює два поля, тому вона стоїть на всьому об'єкті через `.refine`. `path: ['confirmPassword']` каже, біля якого поля показати помилку:

```js
.refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})
```

- Чекбокс правил перевіряється так: `z.boolean().refine((value) => value === true, ...)`.
- «Show password» — звичайний `useState`, який перемикає `type` інпутів між `password` і `text`.
- Кнопка «Join the club» вимкнена, поки форма невалідна (`!isValid`) або відправляється (`isSubmitting`). Під час відправки на ній написано «Sending...».
- Після успішної відправки (імітація запиту `delay(1500)`) дані без пароля зберігаються в `localStorage` (`coffee-member`), з'являється привітання з ім'ям, а `reset()` очищує форму. Кнопка «Clear» теж викликає `reset()`.

## Що було в проєкті раніше

- Redux Toolkit: store, слайси `cart`, `products`, `news`, асинхронні дії `createAsyncThunk`, `useSelector` / `useDispatch`.
- CSS Modules + SCSS, темна тема (CSS custom properties + ThemeContext).
- Форма оформлення замовлення на react-hook-form + Zod (`CheckoutForm`).
- Роутинг (React Router): `Layout` з `Outlet`, `NavLink`, динамічні роути `/menu/:id` і `/news/:id` з `useParams`, сторінка 404.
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
│   ├── RegisterForm/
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
│   ├── JoinPage/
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
