# Imaji Coffee — хуки React 19: use, useActionState, useFormStatus, useOptimistic

Інтернет-магазин кав'ярні на React + Vite: меню з фільтрами, кошик і оформлення замовлення.

Проєкт продовжує попередню домашню роботу (контрольовані та неконтрольовані компоненти, `useEffect`). У цій версії додано нові хуки React 19.


## Що нового в цій домашній роботі

### 1. Хук `use()` + `Suspense` — головне завдання

Над меню показується «пропозиція дня», яка нібито приходить із сервера.

- `src/api/fetchMessage.js` — функція повертає **Promise із затримкою** 1,5 с. З імовірністю 30 % Promise завершується помилкою, щоб можна було перевірити її обробку.
- `src/components/MessageComponent.jsx` — компонент отримує Promise **через props** і дістає з нього текст хуком `use()`.
- `src/App.jsx` — компонент обгорнуто в `<Suspense>`. Поки Promise виконується, показується fallback «Loading today's special...».
- **Обробка помилок** — через `.catch` на Promise (без `try/catch` навколо `use()`). Якщо сталася помилка, показується запасний текст.

```jsx
const messagePromise = fetchMessage().catch(() => {
  return 'No special offer today. Come back tomorrow!'
})

<Suspense fallback={<p>Loading today's special...</p>}>
  <MessageComponent messagePromise={messagePromise} />
</Suspense>
```

Promise створюється **поза компонентом** `App`, щоб запит не повторювався при кожному рендері.

### 2. `useActionState` — форма підписки

`UncontrolledSubscribeForm.jsx` — форма «Get 20% Off». Функція `subscribe(previousState, formData)` перевіряє email, імітує запит і повертає `{ success, message }`. Під час відправки кнопка показує «Sending...» (`isPending`).

### 3. `useFormStatus` — кнопка відправки

`SubmitButton.jsx` сама визначає, чи відправляється форма, в якій вона знаходиться (`pending`). Використовується:

- у картці товару — «Add to cart» → «Adding...»;
- у формі замовлення — «Confirm order» → «Sending order...».

### 4. `useOptimistic` — лічильник кошика

Після натискання «Add to cart» лічильник у шапці збільшується **одразу**, а справжній кошик оновлюється після імітації відповіді сервера (0,8 с).

## Що було в проєкті раніше

- **Контрольовані компоненти** (`useState`): `ControlledFilters` (пошук, категорія, сортування, «Only sale») та `ControlledCheckoutForm` (ім'я, телефон, адреса).
- **Неконтрольований компонент**: `UncontrolledSubscribeForm` (значення поля не зберігається у стані).
- **`useEffect`**: завантаження меню з `public/products.json` (стани завантаження / помилки), збереження кошика в `localStorage`, таймер повідомлення, закриття модалки клавішею Escape (з функцією очищення).
- **`children`**: компонент `Modal`.
- Кошик: зміна кількості, видалення, очищення, оформлення замовлення.

## Структура

```
src/
├── api/
│   ├── delay.js              # імітація затримки сервера
│   └── fetchMessage.js       # Promise для use()
├── components/
│   ├── MessageComponent.jsx  # use()
│   ├── SubmitButton.jsx      # useFormStatus
│   ├── UncontrolledSubscribeForm.jsx  # useActionState
│   ├── ControlledCheckoutForm.jsx
│   ├── ControlledFilters.jsx
│   ├── Menu.jsx
│   ├── ProductCard.jsx
│   ├── CartPage.jsx
│   ├── CartItem.jsx
│   ├── Header.jsx
│   ├── Modal.jsx
│   └── Button.jsx
├── App.jsx                   # useOptimistic, Suspense, useEffect
├── main.jsx
└── index.css                 # спільні кольори та шрифт (CSS-змінні)
public/
└── products.json             # дані меню
```

Кожен компонент має власний `.css`-файл.

## Технології

- React 19
- Vite
- CSS (без бібліотек)
