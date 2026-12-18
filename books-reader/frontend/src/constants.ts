import type { Book } from './types'

export const categories = [
  { value: 'fiction', label: 'Художня' },
  { value: 'nonfiction', label: 'Нон-фікшн' },
  { value: 'programming', label: 'Програмування' },
  { value: 'poetry', label: 'Поезія' },
]

export const books: Book[] = [
  {
    "id": "misto",
    "title": "Місто",
    "authors": [
      "Валер'ян Підмогильний"
    ],
    "year": 1928,
    "genre": "fiction",
    "subjects": [
      "Українська класика",
      "Модернізм",
      "Київ 1920-х"
    ],
    "description": "Степан Радченко приїжджає з села до Києва 1920-х і крок за кроком підкорює місто, поступово втрачаючи себе.",
    "cover": {
      "bg": "#26343F",
      "fg": "#F3E9D2"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "internat",
    "title": "Інтернат",
    "authors": [
      "Сергій Жадан"
    ],
    "year": 2017,
    "genre": "fiction",
    "subjects": [
      "Сучасна українська проза",
      "Війна"
    ],
    "description": "Учитель Паша вирушає через охоплене війною місто на Донбасі, щоб забрати племінника з інтернату.",
    "cover": {
      "bg": "#2E4A62",
      "fg": "#FFFFFF"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "voroshylovhrad",
    "title": "Ворошиловград",
    "authors": [
      "Сергій Жадан"
    ],
    "year": 2010,
    "genre": "fiction",
    "subjects": [
      "Сучасна українська проза"
    ],
    "description": "Герман повертається в рідне містечко на сході, щоб розібратися з бензоколонкою зниклого брата.",
    "cover": {
      "bg": "#8C3B2E",
      "fg": "#FFFFFF"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "mesopotamia",
    "title": "Месопотамія",
    "authors": [
      "Сергій Жадан"
    ],
    "year": 2014,
    "genre": "fiction",
    "subjects": [
      "Сучасна українська проза",
      "Харків"
    ],
    "description": "Дев'ять історій і тридцять віршів про мешканців Харкова, їхнє кохання, дружбу і втрати.",
    "cover": {
      "bg": "#3F5E3A",
      "fg": "#FFFFFF"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "depesh-mod",
    "title": "Депеш Мод",
    "authors": [
      "Сергій Жадан"
    ],
    "year": 2004,
    "genre": "fiction",
    "subjects": [
      "Сучасна українська проза",
      "90-ті"
    ],
    "description": "Троє друзів у Харкові 1993 року вирушають на пошуки товариша, щоб повідомити йому сумну новину.",
    "cover": {
      "bg": "#E3B448",
      "fg": "#1B1F24"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "anarchy-in-the-ukr",
    "title": "Anarchy in the UKR",
    "authors": [
      "Сергій Жадан"
    ],
    "year": 2005,
    "genre": "fiction",
    "subjects": [
      "Сучасна українська проза",
      "Есеїстика"
    ],
    "description": "Подорож сходом України слідами Нестора Махна, змішана зі спогадами про дитинство і 90-ті.",
    "cover": {
      "bg": "#1E1E24",
      "fg": "#FFFFFF"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "himn-demokratychnoi-molodi",
    "title": "Гімн демократичної молоді",
    "authors": [
      "Сергій Жадан"
    ],
    "year": 2006,
    "genre": "fiction",
    "subjects": [
      "Сучасна українська проза",
      "Гумор"
    ],
    "description": "Іронічні історії про молодих харків'ян, які намагаються вписатися в новий світ капіталізму.",
    "cover": {
      "bg": "#5B4A7A",
      "fg": "#FFFFFF"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "felix-austria",
    "title": "Felix Austria",
    "authors": [
      "Софія Андрухович"
    ],
    "year": 2014,
    "genre": "fiction",
    "subjects": [
      "Сучасна українська проза",
      "Історичний роман"
    ],
    "description": "Станиславів початку XX століття: служниця Стефа і її господиня Аделя, пов'язані надто міцно.",
    "cover": {
      "bg": "#7A2E3B",
      "fg": "#FFFFFF"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "tyhrolovy",
    "title": "Тигролови",
    "authors": [
      "Іван Багряний"
    ],
    "year": 1944,
    "genre": "fiction",
    "subjects": [
      "Українська класика",
      "Пригоди"
    ],
    "description": "Втікач із радянського ешелону Григорій Многогрішний знаходить прихисток у тайзі на Далекому Сході.",
    "cover": {
      "bg": "#3F5E3A",
      "fg": "#FFFFFF"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "solodka-darusia",
    "title": "Солодка Даруся",
    "authors": [
      "Марія Матіос"
    ],
    "year": 2004,
    "genre": "fiction",
    "subjects": [
      "Сучасна українська проза",
      "Буковина"
    ],
    "description": "Драма буковинського села, де пам'ять про страшні події минулого живе в мовчанні Дарусі.",
    "cover": {
      "bg": "#A8442E",
      "fg": "#FFFFFF"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "dune",
    "title": "Дюна",
    "authors": [
      "Френк Герберт"
    ],
    "year": 1965,
    "genre": "fiction",
    "subjects": [
      "Фантастика",
      "Класика"
    ],
    "description": "Пол Атрід опиняється на пустельній планеті Арракіс, від якої залежить доля всієї імперії.",
    "cover": {
      "bg": "#E3B448",
      "fg": "#1B1F24"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "1984",
    "title": "1984",
    "authors": [
      "Джордж Орвелл"
    ],
    "year": 1949,
    "genre": "fiction",
    "subjects": [
      "Антиутопія",
      "Класика"
    ],
    "description": "Вінстон Сміт живе в державі тотального контролю, де Старший Брат стежить за кожним.",
    "cover": {
      "bg": "#5B4A7A",
      "fg": "#FFFFFF"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "clean-code",
    "title": "Чистий код",
    "authors": [
      "Роберт Мартін"
    ],
    "year": 2008,
    "genre": "programming",
    "subjects": [
      "Програмування",
      "Якість коду"
    ],
    "description": "Практичний посібник про те, як писати зрозумілий код, який легко читати й змінювати.",
    "cover": {
      "bg": "#2E4A62",
      "fg": "#FFFFFF"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  },
  {
    "id": "pragmatic-programmer",
    "title": "Прагматичний програміст",
    "authors": [
      "Девід Томас",
      "Ендрю Гант"
    ],
    "year": 1999,
    "genre": "programming",
    "subjects": [
      "Програмування",
      "Кар'єра"
    ],
    "description": "Поради і принципи, які допомагають програмістам працювати ефективніше і рости професійно.",
    "cover": {
      "bg": "#1E1E24",
      "fg": "#FFFFFF"
    },
    "openLibraryKey": null,
    "createdAt": "2025-03-01T10:00:00Z"
  }
]
