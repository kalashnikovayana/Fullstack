# Imaji Coffee — форми з react-hook-form і Zod

Сайт кав'ярні на React + Vite за макетом Imaji Coffee UI Kit: головна сторінка, меню з фільтрами й кошиком, новини, події та сторінки окремих товарів і новин.

Проєкт продовжує попередні домашні роботи. У цій версії форма оформлення замовлення переписана на **react-hook-form** з валідацією через **Zod**.

## Що зроблено в цій домашній роботі

### Форма оформлення замовлення на react-hook-form + Zod

Раніше форма оформлення (`ControlledCheckoutForm`) зберігала кожне поле в окремому `useState`, а перевірка була лише через HTML-атрибути `required` і `pattern`. Тепер це `CheckoutForm`:

- **`useForm`** з `react-hook-form` керує всіма полями одразу: `register`, `handleSubmit`, `formState`.
- **`defaultValues`** задає початкові значення полів.
- **Схема Zod** (`z.object`) описує правила для кожного поля: ім'я від 2 символів, коректний email, телефон 10–20 цифр, адреса від 5 символів. Кожне правило має своє повідомлення про помилку.
- **`zodResolver(checkoutSchema)`** підключає схему до форми.
- **`mode: 'onBlur'`**: поле перевіряється, коли користувач з нього виходить.
- **`errors`** показуються червоним текстом під полем, а саме поле отримує червону рамку.
- **`isValid`** і **`isSubmitting`**: кнопка «Confirm order» неактивна, поки форма невалідна або відправляється, і показує «Sending order...».

### Компонент FormInput

Повторюваний компонент поля (`components/FormInput`): підпис, `input` і текст помилки. Результат `register('name')` передається в нього через spread `{...register('name')}`.

## Що було в проєкті раніше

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
│   │   └── Button.css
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
- react-hook-form
- Zod
- Vite
- CSS
