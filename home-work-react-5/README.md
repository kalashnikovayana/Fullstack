# Imaji Coffee — роутинг у React

Сайт кав'ярні на React + Vite за макетом Imaji Coffee UI Kit: головна сторінка, меню з фільтрами й кошиком, новини, події та сторінки окремих товарів і новин.

Проєкт продовжує попередні домашні роботи. У цій версії додано **роутинг (React Router)** і нову **структуру папок**.

## Що зроблено в цій домашній роботі

### Роутинг (React Router)

- `BrowserRouter` у `main.jsx`, усі роути в `App.jsx` через `Routes` / `Route`.
- **Спільний Layout** з `<Outlet />`: шапка й футер «Our Location» однакові на всіх сторінках.
- **NavLink** у шапці: активна сторінка підсвічується.
- **Link** для переходів між сторінками (картки товарів і новин, кнопки «Back to menu» тощо).
- **Динамічні роути з `useParams`**: `/menu/:id` і `/news/:id`.
- Сторінка **404** для неіснуючих адрес.

| Адреса | Сторінка |
|---|---|
| `/` | Головна |
| `/story` | Історія кав'ярні |
| `/menu` | Меню з пошуком, фільтрами, сортуванням і Load More |
| `/menu/:id` | Сторінка товару + «You May Also Like» |
| `/space` | Простори для роботи |
| `/community` | Події: майбутні та завершені |
| `/news` | Список новин |
| `/news/:id` | Сторінка новини + «Other News» |
| `/cart` | Кошик з оформленням замовлення |
| `*` | 404 |

### Структура компонентів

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
- `index.css` — глобальні стилі та CSS-змінні (кольори, шрифт).

### Завантаження даних і життєвий цикл

- Дані (`products.json`, `news.json`) завантажуються через `fetch` у `useEffect` з async/await, зі станами завантаження («Loading...»), успіху та помилки.
- `useEffect` з `[]` — при монтуванні, з `[cart]` / `[id]` — при оновленні, функція очищення — при розмонтуванні (модальне вікно, таймер).

## Що було в проєкті раніше

- Контрольовані та неконтрольовані форми.
- Хуки React 19: `use()` + `Suspense`, `useActionState`, `useFormStatus`, `useOptimistic`.
- Кошик зі збереженням у `localStorage` та оформленням замовлення.


## Технології

- React 19
- React Router
- Vite
- CSS
