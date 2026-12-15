# Imaji Coffee: інтеграція Material UI

Сайт кав'ярні на React + Vite за макетом Imaji Coffee UI Kit: головна сторінка, меню з фільтрами й кошиком, новини, події, реєстрація в клуб, сторінки окремих товарів і новин.

Проєкт продовжує попередні домашні роботи. У цій версії (**ДЗ 48.1**) у проєкт підключена бібліотека компонентів **Material UI (MUI)**.

## Встановлення

```bash
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
```

- `@mui/material` — самі компоненти.
- `@emotion/react` і `@emotion/styled` — бібліотека, через яку MUI стилізує свої компоненти (CSS-in-JS).
- `@mui/icons-material` — іконки (`DeleteIcon`, `AddIcon`...).

Компоненти імпортуються кожен окремо, як на лекції: `import Button from '@mui/material/Button'`.

## Що зроблено в цій домашній роботі

### Своя тема MUI (`context/ThemeContext.jsx`)

`createTheme` задає кольори кав'ярні: `primary` — коричневий `#a07a55`, `error` — червоний з макета. Також там прибрані заокруглення (`borderRadius: 0`), заданий шрифт сайту і кнопки без CAPS. `MuiThemeProvider` (це `ThemeProvider` з MUI, перейменований через `as`, бо наш контекст теж називається `ThemeProvider`) обгортає весь застосунок.

`palette.mode` береться з нашої теми (`'light'` або `'dark'`). Тому кнопка перемикання теми змінює і наші CSS-змінні, і всі компоненти MUI.

### Де використано компоненти MUI

| Місце | Компоненти |
| --- | --- |
| Шапка | `IconButton` з іконками місяця/сонця для теми; `Badge` з кількістю товарів на іконці кошика (`IconButton component={NavLink}`) |
| Кошик | `List`, `ListItem` з `secondaryAction`, `ListItemAvatar`, `ListItemText`, `IconButton` з `AddIcon`, `RemoveIcon`, `DeleteIcon`; кнопки `Button variant="contained"` / `"outlined"` |
| Оформлення замовлення | `Dialog` + `DialogContent` замість власного `Modal` (закриття по Esc і кліку на фон MUI робить сам) |
| Повідомлення після замовлення | `Snackbar` + `Alert`; `autoHideDuration={3000}` замінив `setTimeout` у `useEffect` |
| Завантаження | компонент `Loader` з `CircularProgress` замість тексту «Loading...» |
| Форми (Checkout і Join) | `TextField`, `TextField select` + `MenuItem`, `Checkbox` + `FormControlLabel`, `FormHelperText`, `InputAdornment` з кнопкою «показати пароль», `Alert`, `Button loading={isSubmitting}` |

### MUI + React Hook Form

`TextField` — складний компонент, а не простий `<input>`, тому підключаємо його через `Controller` з react-hook-form:

```jsx
<Controller
  name="email"
  control={control}
  render={({ field }) => (
    <TextField
      {...field}
      label="Email"
      error={Boolean(errors.email)}
      helperText={getHelperText(errors.email)}
    />
  )}
/>
```

- `field` містить `value`, `onChange`, `onBlur`, `name` і `ref`, і все це передається в `TextField`.
- `error` фарбує поле в червоний, а `helperText` показує текст помилки під полем.
- Для чекбокса значення беремо з `event.target.checked`: `onChange={(event) => field.onChange(event.target.checked)}`.
- Вік у полі — рядок, тому в схемі стоїть `z.coerce.number()`: Zod сам перетворює його на число.
- `mode: 'onTouched'`: помилка з'являється після виходу з поля, а далі оновлюється під час введення.

Власні компоненти `Modal` і `FormInput` більше не потрібні, тому їх видалено.

## Що було в проєкті раніше

- Форма реєстрації в клуб на React Hook Form + Zod (сторінка `/join`).
- Redux Toolkit: store, слайси `cart`, `products`, `news`, асинхронні дії `createAsyncThunk`, `useSelector` / `useDispatch`.
- CSS Modules + SCSS, темна тема (CSS custom properties + ThemeContext).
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
│   ├── UncontrolledSubscribeForm/
│   ├── MessageComponent/
│   ├── Loader/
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
- Material UI + Emotion
- Vite
- SCSS + CSS Modules
