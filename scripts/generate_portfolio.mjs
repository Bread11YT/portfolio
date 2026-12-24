import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const THEME = {
  bg: '#0d1117',
  cardBg: '#11181f',
  tabInactiveBg: '#121921',
  tabActiveBg: '#132a1e',
  border: '#1f3a2b',
  green: '#3ddc84',
  text: '#c9d1d9',
  muted: '#7d8f86',
  font: "'Segoe UI', -apple-system, BlinkMacSystemFont, Arial, sans-serif",
};

const CATEGORIES = [
  {
    id: 'all',
    anchor: 'portfolio',
    emoji: '📋',
    label: 'Все',
    title: 'Все проекты',
    subtitle: 'Полный каталог открытых репозиториев Bread11YT',
    width: 112,
    file: '../README.md#portfolio',
    rootHref: '#portfolio',
  },
  {
    id: 'games',
    anchor: 'games',
    emoji: '🎮',
    label: 'Игры',
    title: 'Игры (Браузер, ПК, Android)',
    subtitle: 'Tower Defense, рогалики, стратегии и мобильные сборки',
    width: 118,
    file: 'games.md',
    rootHref: 'portfolio/games.md',
  },
  {
    id: 'telegram',
    anchor: 'telegram',
    emoji: '📱',
    label: 'Telegram',
    title: 'Telegram Mini Apps',
    subtitle: 'Игры и мини-приложения для Telegram',
    width: 136,
    file: 'telegram.md',
    rootHref: 'portfolio/telegram.md',
  },
  {
    id: 'mods',
    anchor: 'mods',
    emoji: '🧩',
    label: 'Моды',
    title: 'Моды для игр',
    subtitle: 'Brotato (Godot ModLoader) и Roblox Studio',
    width: 116,
    file: 'mods.md',
    rootHref: 'portfolio/mods.md',
  },
  {
    id: 'tools',
    anchor: 'tools',
    emoji: '🛠️',
    label: 'Утилиты',
    title: 'Приложения и утилиты',
    subtitle: 'Учёт для бизнеса, тир-листы, генераторы бейджей и инструменты',
    width: 132,
    file: 'tools.md',
    rootHref: 'portfolio/tools.md',
  },
  {
    id: 'web-study',
    anchor: 'web-study',
    emoji: '🌐',
    label: 'Сайты и Учёба',
    title: 'Сайты и учёба',
    subtitle: 'Веб-проекты, лендинги и институтские работы (ML/БД)',
    width: 176,
    file: 'web-study.md',
    rootHref: 'portfolio/web-study.md',
  },
  {
    id: 'lab',
    anchor: 'lab',
    emoji: '🧪',
    label: 'Лаборатория',
    title: 'Лаборатория и архив',
    subtitle: 'Прототипы, ранние сборки, ассеты, профиль и проекты вне основных разделов',
    width: 162,
    file: 'lab.md',
    rootHref: 'portfolio/lab.md',
  },
];

const PROJECTS = [
  // 🎮 Игры (7)
  {
    name: 'AetherKin',
    title: 'AetherKin: Осколки Жизни',
    category: 'games',
    language: 'TypeScript',
    stars: 5,
    featured: true,
    status: 'Активный',
    description:
      'Гибридная 2.5D веб-игра про парящий архипелаг: изометрическая база, вольеры, скрещивание существ, инкубатор и Центр Эволюции.',
    highlights: ['2.5D изометрическая сетка', 'Синтез и инкубатор', '6 генов существ'],
    url: 'https://github.com/Bread11YT/AetherKin',
    links: [],
  },
  {
    name: 'Endless',
    title: 'Бесконечный тракт — Tower Defense',
    category: 'games',
    language: 'HTML',
    stars: 6,
    featured: true,
    status: 'Готов к игре',
    description:
      'Бесконечная браузерная tower defense с гача-дропом башен и редактором карты. Вся графика (Canvas + SVG) и логика в одном HTML-файле.',
    highlights: ['Один HTML-файл', 'Гача-дроп башен', 'Редактор карты и TMA'],
    url: 'https://github.com/Bread11YT/Endless',
    links: [],
  },
  {
    name: 'A-powerful-army',
    title: 'Оплот',
    category: 'games',
    language: 'HTML',
    stars: 4,
    featured: true,
    status: 'Демо в TG',
    description:
      'Средневековый градостроительный симулятор с обороной от волн орков и рейдами на чужие поселения. Работает в браузере и Telegram.',
    highlights: ['Градостроительство + TD', 'Штурм чужих городов', 'Один index.html'],
    url: 'https://github.com/Bread11YT/A-powerful-army',
    links: [{ label: 'Демо в Telegram', url: 'https://t.me/Apowerfularmybot' }],
  },
  {
    name: 'roglike-svet',
    title: 'Светлячок (v0.5)',
    category: 'games',
    language: 'HTML',
    stars: 5,
    featured: false,
    status: 'Сборка v0.5',
    description: 'Играбельная рогалик-сборка «Светлячок» целиком в одном автономном HTML-файле.',
    highlights: ['Roguelike', 'Однофайловый билд'],
    url: 'https://github.com/Bread11YT/roglike-svet',
    links: [],
  },
  {
    name: 'BIOTOWERAPP',
    title: 'Нервы и органы (Godot 4)',
    category: 'games',
    language: 'GDScript',
    stars: 5,
    featured: false,
    status: 'Движок Godot',
    description:
      'Полноценный проект игры «Нервы и органы» на Godot 4 (GL Compatibility): сцены, скрипты автозагрузки GameData и SoundFX.',
    highlights: ['Godot 4.7', 'Собственный звук и данные'],
    url: 'https://github.com/Bread11YT/BIOTOWERAPP',
    links: [{ label: 'Web-версия', url: 'https://github.com/Bread11YT/biotower' }],
  },
  {
    name: 'Sluice-Zero',
    title: 'Глубина: Влажный Нуар (Sluice-Zero)',
    category: 'games',
    language: 'JavaScript',
    stars: 3,
    featured: false,
    status: 'Прототип',
    description:
      'Изометрическая нуар-игра про исследование затопленного сектора: динамический луч фонарика, дождь, процедурный звук, зацепки и монологи.',
    highlights: ['2.5D изометрия', 'Динамический свет', 'Canvas + WebAudio'],
    url: 'https://github.com/Bread11YT/Sluice-Zero',
    links: [],
  },
  {
    name: 'RNG-Tower-Defense',
    title: 'Цитадель Судьбы — RNG Tower Defense',
    category: 'games',
    language: 'HTML',
    stars: 2,
    featured: false,
    status: 'Играбельно',
    description:
      'Средневековая браузерная RNG Tower Defense в одном HTML-файле: призыв башен через гачу с пити-системой, эликсиры, реликвии, печати билдов, вознесение и квесты.',
    highlights: ['Один index.html', 'Гача + пити-система', 'Реликвии и вознесение'],
    url: 'https://github.com/Bread11YT/RNG-Tower-Defense',
    links: [],
  },

  // 📱 Telegram Mini Apps (1)
  {
    name: 'genome-arena-forTG',
    title: 'Геномная арена',
    category: 'telegram',
    language: 'JavaScript',
    stars: 8,
    featured: true,
    status: 'Запущено',
    description:
      'Тактическая карточная арена мутантов для Telegram Mini App и браузера: 5 генов, 25 видов существ, кампания, дуэли, рейд «Стая» и бэкенд на Cloudflare Workers + D1.',
    highlights: ['Telegram Mini App', 'Cloudflare Workers + D1', '25 видов и рейд «Стая»'],
    url: 'https://github.com/Bread11YT/genome-arena-forTG',
    links: [{ label: 'Играть в Telegram', url: 'https://t.me/genomebreadbot/arena' }],
  },

  // 🧩 Моды (3)
  {
    name: 'Mods-for-Brotato',
    title: 'Mods for Brotato',
    category: 'mods',
    language: 'GDScript',
    stars: 3,
    featured: true,
    status: 'Steam Workshop',
    description:
      'Коллекция модов для Brotato (BreadPack, JjkPack, SuperShotgun, OdmGear и др.): новые персонажи, предметы, оружие, переводы RU/EN и скрипты сборки под Godot ModLoader.',
    highlights: ['Godot ModLoader', 'Переводы RU/EN', 'Steam Workshop'],
    url: 'https://github.com/Bread11YT/Mods-for-Brotato',
    links: [
      {
        label: 'Steam Workshop',
        url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3855740509',
      },
    ],
  },
  {
    name: 'tower-defense-for-roblox',
    title: 'Tower Defense for Roblox',
    category: 'mods',
    language: 'Lua',
    stars: 5,
    featured: false,
    status: 'Скрипты',
    description:
      'Модульная система Tower Defense для Roblox Studio: серверная логика волн и башен, клиентский HUD, магазин/хаб и кибер-освещение.',
    highlights: ['Roblox Lua', 'Client / Server архитектура'],
    url: 'https://github.com/Bread11YT/tower-defense-for-roblox',
    links: [],
  },
  {
    name: 'mods-for-R.E.P.O',
    title: 'Mods for R.E.P.O.',
    category: 'mods',
    language: 'C#',
    stars: 3,
    featured: false,
    status: 'WIP',
    description:
      'Моды для игры R.E.P.O. на базе BepInEx 5: плагин ReaverKarambit (керамбит ближнего боя), 3D-ассет, конфиг и скрипт сборки на csc.exe.',
    highlights: ['BepInEx 5 / C#', 'ReaverKarambit', 'Сборка без VS'],
    url: 'https://github.com/Bread11YT/mods-for-R.E.P.O',
    links: [],
  },

  // 🛠️ Приложения и утилиты (8)
  {
    name: 'Roxy-dev',
    title: 'Roxy — 2D/3D-помощник для рабочего стола',
    category: 'tools',
    language: 'Python',
    stars: 4,
    featured: true,
    status: 'Десктоп-приложение',
    description:
      'Живой 2D/3D-персонаж (OpenGL) в стиле Neo Patisserie поверх окон Windows (60 FPS): выбор 2D или 3D перед стартом, слежение за курсором, интерактивные зоны, таймеры и заметки в трее.',
    highlights: ['Python + PySide6 / 3D', '60 FPS + физика', 'Таймеры и заметки'],
    url: 'https://github.com/Bread11YT/Roxy-dev',
    links: [],
  },
  {
    name: 'biznotes-start',
    title: 'Biznotes',
    category: 'tools',
    language: 'Java',
    stars: 3,
    featured: true,
    status: 'Релиз / Активный',
    description:
      'Учёт продаж, расходов, прибыли, рецептур и склада для малого бизнеса на чистой Java 21 без зависимостей: консоль, Swing GUI, встроенный веб-сайт и CSV/SQLite.',
    highlights: ['Java 21 без зависимостей', 'Консоль + Swing + Web', 'Склад и рецептуры'],
    url: 'https://github.com/Bread11YT/biznotes-start',
    links: [],
  },
  {
    name: 'Tier-List-app',
    title: 'Тир-лист (Web + Android)',
    category: 'tools',
    language: 'HTML',
    stars: 8,
    featured: true,
    status: 'Релиз + APK',
    description:
      'Конструктор тир-листов для Android и браузера: перетаскивание карточек по рядам S–D, настройка цветов и рядов, загрузка своих картинок, локальное хранение.',
    highlights: ['Drag & Drop', 'Браузер + Android APK', 'Лицензия MIT'],
    url: 'https://github.com/Bread11YT/Tier-List-app',
    links: [
      { label: 'Скачать APK', url: 'https://github.com/Bread11YT/Tier-List-app/releases' },
    ],
  },
  {
    name: 'badges',
    title: 'Бейджи для README',
    category: 'tools',
    language: 'HTML',
    stars: 6,
    featured: true,
    status: 'Онлайн-галерея',
    description:
      '287 готовых SVG-бейджей для GitHub README в едином стиле: с логотипом технологии или с монограммой из двух букв. Копирование кода в 1 клик.',
    highlights: ['287 SVG-бейджей', 'Без shields.io', 'GitHub Pages галерея'],
    url: 'https://github.com/Bread11YT/badges',
    links: [
      { label: 'Открыть галерею', url: 'https://bread11yt.github.io/badges/' },
      { label: 'EN-версия', url: 'https://bread11yt.github.io/badges-English/' },
    ],
  },
  {
    name: 'Calendari-GraV',
    title: 'Календарь с заметками',
    category: 'tools',
    language: 'HTML',
    stars: 5,
    featured: false,
    status: 'Готов',
    description: 'Лёгкий локальный календарь с заметками в одном HTML-файле без сервера.',
    highlights: ['Один index.html', 'Заметки по дням'],
    url: 'https://github.com/Bread11YT/Calendari-GraV',
    links: [],
  },
  {
    name: 'character-for-lucorik-dnd-',
    title: 'Лист персонажа D&D',
    category: 'tools',
    language: 'JavaScript',
    stars: 3,
    featured: false,
    status: 'GitHub Pages',
    description:
      'Веб-конструктор листа персонажа D&D с живым предпросмотром на пергаменте, авторасчётом характеристик и навыков, портретом и экспортом в PNG/JSON.',
    highlights: ['Авторасчёты D&D', 'Экспорт PNG/JSON', 'GitHub Pages'],
    url: 'https://github.com/Bread11YT/character-for-lucorik-dnd-',
    links: [
      { label: 'Открыть сайт', url: 'https://bread11yt.github.io/character-for-lucorik-dnd-/' },
    ],
  },
  {
    name: 'roll-for-lucorik-dnd-',
    title: 'Roll for Lucorik — 3D Кубики D&D',
    category: 'tools',
    language: 'JavaScript',
    stars: 3,
    featured: true,
    status: 'GitHub Pages',
    description:
      'Интерактивный 3D-симулятор бросков костей D&D (d2–d100) с физикой столкновений в восьмиугольном лотке, пресетами и процедурным звуком.',
    highlights: ['3D-физика d2–d100', 'Пресеты D&D', 'GitHub Pages'],
    url: 'https://github.com/Bread11YT/roll-for-lucorik-dnd-',
    links: [
      { label: 'Бросить кубики', url: 'https://bread11yt.github.io/roll-for-lucorik-dnd-/' },
    ],
  },
  {
    name: 'dnd-for-licorik',
    title: 'D&D Гекс-Стол',
    category: 'tools',
    language: 'JavaScript',
    stars: 3,
    featured: true,
    status: 'GitHub Pages',
    description:
      'Интерактивный веб-стол для партий D&D на шестиугольной сетке: загрузка и подгонка карты, гекс-токены персонажей, линейка и сохранение в IndexedDB.',
    highlights: ['Гекс-сетка + линейка', 'Токены и HP', 'IndexedDB / JSON'],
    url: 'https://github.com/Bread11YT/dnd-for-licorik',
    links: [{ label: 'Открыть стол', url: 'https://bread11yt.github.io/dnd-for-licorik/' }],
  },

  // 🌐 Сайты и учёба (3)
  {
    name: 'gym-site',
    title: 'DEMO — Сайт тренажёрного зала',
    category: 'web-study',
    language: 'JavaScript',
    stars: 3,
    featured: true,
    status: 'GitHub Pages',
    description:
      'Адаптивный сайт атлетического клуба в эстетике Obsidian Industrial Luxury: расписание тренировок, калькулятор 1ПМ/КБЖУ, корзина с промокодами и bento-галерея.',
    highlights: ['Vanilla JS + CSS', 'Калькулятор 1ПМ/КБЖУ', 'GitHub Pages'],
    url: 'https://github.com/Bread11YT/gym-site',
    links: [{ label: 'Открыть сайт', url: 'https://bread11yt.github.io/gym-site/' }],
  },
  {
    name: 'Institute',
    title: 'Учебные материалы (3 семестр)',
    category: 'web-study',
    language: 'Jupyter Notebook',
    stars: 5,
    featured: false,
    status: 'Учёба',
    description:
      'Лабораторные и курсовые работы: Анализ данных, АИП, Базы данных (.dbml), Основы технологий ИИ (pandas, регрессия, ансамбли, SHAP/LIME, нейросети), ТСиСА.',
    highlights: ['Jupyter + ML', 'SQL / DBML', 'Анализ данных'],
    url: 'https://github.com/Bread11YT/Institute',
    links: [],
  },
  {
    name: 'ya_nastya16',
    title: 'Сайт фотографа (Чебоксары)',
    category: 'web-study',
    language: 'HTML',
    stars: 5,
    featured: false,
    status: 'Продакшн',
    description:
      'Сайт-портфолио фотографа («Анастасия — фотограф в Чебоксарах») с тематическими фотогалереями и Python-скриптами оптимизации изображений.',
    highlights: ['Фотогалереи', 'optimize.py + make_list.py'],
    url: 'https://github.com/Bread11YT/ya_nastya16',
    links: [],
  },

  // 🧪 Лаборатория и архив (14)
  {
    name: 'ogonek',
    title: 'Огонёк',
    category: 'lab',
    language: 'HTML',
    stars: 5,
    featured: false,
    status: 'GitHub Pages',
    description:
      'Минималистичное веб-приложение с ASCII-анимацией пламени и коллекцией из 15 цветных анимированных SVG-огоньков для README.',
    highlights: ['ASCII-пламя', '15 SVG-огоньков', 'GitHub Pages'],
    url: 'https://github.com/Bread11YT/ogonek',
    links: [{ label: 'Открыть сайт', url: 'https://bread11yt.github.io/ogonek/' }],
  },
  {
    name: 'BREAD11YT',
    title: 'GitHub-профиль и авто-статистика',
    category: 'lab',
    language: 'Python',
    stars: 5,
    featured: false,
    status: 'Автообновление',
    description:
      'Профильный репозиторий: кастомный баннер, SVG-заголовки, Python-генератор статистики через GitHub GraphQL API и GitHub Actions.',
    highlights: ['Python + GraphQL', 'GitHub Actions', 'SVG-карточки'],
    url: 'https://github.com/Bread11YT/BREAD11YT',
    links: [],
  },
  {
    name: 'portfolio',
    title: 'Портфолио проектов (этот репозиторий)',
    category: 'lab',
    language: 'JavaScript',
    stars: 3,
    featured: false,
    status: 'Актуально',
    description:
      'Отдельный репозиторий-навигатор по всем проектам Bread11YT: SVG-вкладки в README, отдельные страницы категорий, автогенератор на Node.js и веб-версия docs/.',
    highlights: ['SVG-вкладки', 'Автогенератор Node.js', 'Веб-версия docs/'],
    url: 'https://github.com/Bread11YT/portfolio',
    links: [],
  },
  {
    name: 'biotower',
    title: 'Нервы и органы (Web)',
    category: 'lab',
    language: 'HTML',
    stars: 5,
    featured: false,
    status: 'Веб-билд',
    description: 'Браузерная версия игры «Нервы и органы» в одном файле index.html.',
    highlights: ['Один index.html', 'Био-тематика'],
    url: 'https://github.com/Bread11YT/biotower',
    links: [],
  },
  {
    name: 'bastion-game',
    title: 'Bastion (Android)',
    category: 'lab',
    language: 'Android APK',
    stars: 4,
    featured: false,
    status: 'APK-билд',
    description: 'Мобильная игра Bastion для Android с готовым установочным пакетом Bastion.apk в репозитории.',
    highlights: ['Android', 'Готовый Bastion.apk'],
    url: 'https://github.com/Bread11YT/bastion-game',
    links: [],
  },
  {
    name: 'cell-defense-android',
    title: 'Cell Defense (Android)',
    category: 'lab',
    language: 'Android APK',
    stars: 4,
    featured: false,
    status: 'APK v0.1',
    description: 'Мобильная игра в жанре defense для Android (в репозитории сборка cell-defense-androidv0.1.apk).',
    highlights: ['Android', 'Tower / Cell Defense'],
    url: 'https://github.com/Bread11YT/cell-defense-android',
    links: [],
  },
  {
    name: 'towers-and-artifacts.tg',
    title: 'Spire: башни и артефакты',
    category: 'lab',
    language: 'HTML',
    stars: 4,
    featured: false,
    status: 'Прототип',
    description:
      'Telegram Mini App игра «Spire: башни и артефакты» — совместный прототип в одном index.html.',
    highlights: ['Telegram Mini App', 'Соавторство'],
    url: 'https://github.com/Bread11YT/towers-and-artifacts.tg',
    links: [],
  },
  {
    name: 'Zavod.tg',
    title: 'Бесконечный завод',
    category: 'lab',
    language: 'HTML',
    stars: 5,
    featured: false,
    status: 'Прототип',
    description: 'Telegram Mini App прототип «Бесконечный завод» в одном HTML-файле.',
    highlights: ['Telegram Mini App', 'Тайкун / Кликер'],
    url: 'https://github.com/Bread11YT/Zavod.tg',
    links: [],
  },
  {
    name: 'casino-gifs',
    title: 'Casino GIFs',
    category: 'lab',
    language: 'GIF / Assets',
    stars: 5,
    featured: false,
    status: 'Ассеты',
    description:
      'Набор GIF-анимаций рулетки (spin.gif, red.gif, black.gif, green.gif) для Telegram-ботов и игровых интерфейсов.',
    highlights: ['4 GIF-анимации', 'Готово для ботов'],
    url: 'https://github.com/Bread11YT/casino-gifs',
    links: [],
  },
  {
    name: 'my-mods-for-minecraft',
    title: 'My Mods for Minecraft',
    category: 'lab',
    language: 'Minecraft Mod',
    stars: 4,
    featured: false,
    status: 'Моды',
    description: 'Репозиторий с собственными модификациями для Minecraft (включая towerdefensemod).',
    highlights: ['Minecraft', 'towerdefensemod'],
    url: 'https://github.com/Bread11YT/my-mods-for-minecraft',
    links: [],
  },
  {
    name: 'badges-English',
    title: 'README Badges (EN)',
    category: 'lab',
    language: 'HTML',
    stars: 5,
    featured: false,
    status: 'Онлайн-галерея',
    description: 'Англоязычная версия коллекции и галереи из 287 SVG-бейджей для оформления README.',
    highlights: ['English version', '287 SVG-бейджей'],
    url: 'https://github.com/Bread11YT/badges-English',
    links: [{ label: 'Open Gallery', url: 'https://bread11yt.github.io/badges-English/' }],
  },
  {
    name: 'ya_nastya16dev',
    title: 'Сайт фотографа (Dev-ветка)',
    category: 'lab',
    language: 'HTML',
    stars: 5,
    featured: false,
    status: 'Dev-стенд',
    description: 'Тестовый репозиторий для разработки и проверки обновлений сайта фотографа ya_nastya16.',
    highlights: ['Dev-среда'],
    url: 'https://github.com/Bread11YT/ya_nastya16dev',
    links: [],
  },
  {
    name: 'razrabotka',
    title: 'Разработка и прототипы',
    category: 'lab',
    language: 'HTML',
    stars: 5,
    featured: false,
    status: 'Песочница',
    description:
      'Рабочая песочница: папка «Мини сюжета» и ранние демки/эксперименты на HTML и Rust.',
    highlights: ['HTML + Rust прототипы'],
    url: 'https://github.com/Bread11YT/razrabotka',
    links: [],
  },
  {
    name: 'Archive',
    title: 'Archive',
    category: 'lab',
    language: 'HTML',
    stars: 5,
    featured: false,
    status: 'Архив',
    description:
      'Архив ранних разработок: демки, игры/приложения, Telegram-боты, моды для Minecraft, оформление репозиториев и сайты.',
    highlights: ['История ранних проектов'],
    url: 'https://github.com/Bread11YT/Archive',
    links: [],
  },
];

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function countByCat(catId) {
  if (catId === 'all') return PROJECTS.length;
  return PROJECTS.filter((p) => p.category === catId).length;
}

function tabIconSvg(catId, color) {
  const icons = {
    all: `<rect x="13" y="12" width="5" height="5" rx="1" fill="${color}"/><rect x="20" y="12" width="5" height="5" rx="1" fill="${color}" opacity=".75"/><rect x="13" y="19" width="5" height="5" rx="1" fill="${color}" opacity=".75"/><rect x="20" y="19" width="5" height="5" rx="1" fill="${color}"/>`,
    games: `<rect x="12" y="13" width="14" height="10" rx="3.5" fill="none" stroke="${color}" stroke-width="1.6"/><path d="M16 16v4M14 18h4" stroke="${color}" stroke-width="1.5" stroke-linecap="round"/><circle cx="22.5" cy="17" r="1" fill="${color}"/><circle cx="24" cy="19" r="1" fill="${color}"/>`,
    telegram: `<path d="M25.5 12.5L12 17.8l4.2 1.6 1.6 4.4 2.6-2.5 3.6 2.6 1.5-11.4z" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/>`,
    mods: `<path d="M13 14h4a1.8 1.8 0 0 1 3.6 0H24v4a1.8 1.8 0 0 1 0 3.6V25H13v-3.4a1.8 1.8 0 0 0 0-3.6V14z" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/>`,
    tools: `<path d="M22.5 12.8a4 4 0 0 0-5.1 4.9l-4.6 4.6a1.4 1.4 0 0 0 2 2l4.6-4.6a4 4 0 0 0 4.9-5.1l-2.3 2.3-1.8-1.8 2.3-2.3z" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/>`,
    'web-study': `<circle cx="19" cy="18.5" r="6.5" fill="none" stroke="${color}" stroke-width="1.5"/><ellipse cx="19" cy="18.5" rx="3" ry="6.5" fill="none" stroke="${color}" stroke-width="1.2"/><line x1="12.5" y1="18.5" x2="25.5" y2="18.5" stroke="${color}" stroke-width="1.2"/>`,
    lab: `<path d="M16.5 12.5h5M17.5 12.5v3.6l-3.8 6.4a1.2 1.2 0 0 0 1 1.8h8.6a1.2 1.2 0 0 0 1-1.8l-3.8-6.4v-3.6" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="15.2" y1="20.5" x2="22.8" y2="20.5" stroke="${color}" stroke-width="1.2" opacity=".75"/>`,
  };
  return icons[catId] || '';
}

function generateTabSvg(cat, isActive) {
  const count = countByCat(cat.id);
  const w = cat.width;
  const h = 38;
  const bg = isActive ? THEME.tabActiveBg : THEME.tabInactiveBg;
  const border = isActive ? THEME.green : THEME.border;
  const textFill = isActive ? THEME.green : THEME.text;
  const badgeBg = isActive ? THEME.green : '#1b2822';
  const badgeText = isActive ? THEME.bg : THEME.green;
  const iconColor = isActive ? THEME.green : THEME.muted;
  const badgeW = count >= 10 ? 26 : 20;
  const badgeX = w - badgeW - 10;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(cat.label)} (${count})">
  <rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="9" fill="${bg}" stroke="${border}" stroke-width="${isActive ? '1.5' : '1'}"/>
  ${isActive ? `<rect x="10" y="${h - 3}" width="${w - 20}" height="3" rx="1.5" fill="${THEME.green}"/>` : ''}
  ${tabIconSvg(cat.id, iconColor)}
  <text x="32" y="23" font-family="${THEME.font}" font-size="13" font-weight="${isActive ? '700' : '600'}" fill="${textFill}">${esc(cat.label)}</text>
  <rect x="${badgeX}" y="10" width="${badgeW}" height="18" rx="9" fill="${badgeBg}"/>
  <text x="${badgeX + badgeW / 2}" y="22.5" text-anchor="middle" font-family="${THEME.font}" font-size="11" font-weight="700" fill="${badgeText}">${count}</text>
</svg>
`;
}

function generateOverviewSvg() {
  const w = 800;
  const h = 132;
  const totalStars = PROJECTS.reduce((acc, p) => acc + p.stars, 0);
  const cols = [
    { num: PROJECTS.length, label: 'Проектов', sub: 'открытые репозитории' },
    { num: totalStars, label: 'Всего звёзд', sub: 'на GitHub' },
    { num: CATEGORIES.length - 1, label: 'Направлений', sub: 'игры · TG · моды · утилиты · веб · лаб' },
    { num: 'HTML / JS / Py', label: 'Основной фокус', sub: 'Godot · Java · TS · Lua · C#' },
  ];

  const xs = [100, 290, 480, 680];
  let inner = '';
  cols.forEach((c, i) => {
    const x = xs[i];
    const numSize = typeof c.num === 'string' ? 20 : 30;
    const numY = typeof c.num === 'string' ? 62 : 66;
    inner += `<text x="${x}" y="${numY}" text-anchor="middle" font-family="${THEME.font}" font-size="${numSize}" font-weight="700" fill="${THEME.green}">${esc(c.num)}</text>
  <text x="${x}" y="92" text-anchor="middle" font-family="${THEME.font}" font-size="13" font-weight="600" fill="${THEME.text}">${esc(c.label)}</text>
  <text x="${x}" y="110" text-anchor="middle" font-family="${THEME.font}" font-size="11" fill="${THEME.muted}">${esc(c.sub)}</text>`;
    if (i < cols.length - 1) {
      const lx = x + (xs[i + 1] - x) / 2;
      inner += `\n  <line x1="${lx}" y1="36" x2="${lx}" y2="112" stroke="${THEME.border}"/>`;
    }
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Сводка портфолио Bread11YT">
  <rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="10" fill="${THEME.bg}" stroke="${THEME.border}"/>
  <text x="20" y="28" font-family="${THEME.font}" font-size="15" font-weight="700" fill="${THEME.green}">🗂️ Навигатор портфолио — Bread11YT</text>
  <text x="${w - 20}" y="28" text-anchor="end" font-family="${THEME.font}" font-size="12" fill="${THEME.muted}">Нажми на любую вкладку ниже для перехода</text>
  ${inner}
</svg>
`;
}

function generateBannerPortfolioSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="150" viewBox="0 0 800 150" role="img" aria-label="Bread11YT — Портфолио проектов">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d1117"/>
      <stop offset="100%" stop-color="#102118"/>
    </linearGradient>
    <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3ddc84" stop-opacity="0"/>
      <stop offset="20%" stop-color="#3ddc84"/>
      <stop offset="80%" stop-color="#3ddc84"/>
      <stop offset="100%" stop-color="#3ddc84" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x=".5" y=".5" width="799" height="149" rx="14" fill="url(#bgGrad)" stroke="${THEME.border}"/>
  <circle cx="725" cy="40" r="95" fill="${THEME.green}" fill-opacity="0.05"/>
  <circle cx="755" cy="115" r="55" fill="${THEME.green}" fill-opacity="0.06"/>
  <rect x="28" y="26" width="128" height="24" rx="12" fill="#132a1e" stroke="${THEME.border}"/>
  <text x="92" y="42" text-anchor="middle" font-family="${THEME.font}" font-size="11" font-weight="700" fill="${THEME.green}">@Bread11YT</text>
  <text x="28" y="88" font-family="${THEME.font}" font-size="32" font-weight="800" fill="#ffffff">Портфолио проектов</text>
  <text x="28" y="116" font-family="${THEME.font}" font-size="14" fill="${THEME.muted}">Игры · Telegram Mini Apps · Моды · Приложения и утилиты · Учёба · Лаборатория и архив</text>
  <rect x="28" y="136" width="744" height="2.5" rx="1.25" fill="url(#lineGrad)"/>
</svg>
`;
}

function renderTabBar(activeId, prefix = '') {
  const lines = CATEGORIES.map((cat) => {
    const imgFile = `${prefix}assets/portfolio/tab-${cat.id}${cat.id === activeId ? '-active' : ''}.svg`;
    const href = prefix === '' ? cat.rootHref : cat.file;
    return `<a href="${href}"><img src="${imgFile}" alt="${cat.label} (${countByCat(cat.id)})" /></a>`;
  });
  return `<div align="center">\n\n${lines.join('\n')}\n\n</div>`;
}

function formatLinks(project) {
  const parts = [`[GitHub](${project.url})`];
  for (const l of project.links) {
    parts.push(`[${l.label}](${l.url})`);
  }
  return parts.join(' · ');
}

function formatProjectTable(projects, includeCategory = false) {
  const header = includeCategory
    ? '| Проект | Категория | Стек | ⭐ | Описание | Ссылки |\n|---|---|---|:---:|---|---|'
    : '| Проект | Стек | Статус | ⭐ | Описание | Ссылки |\n|---|---|---|:---:|---|---|';

  const rows = projects.map((p) => {
    const cat = CATEGORIES.find((c) => c.id === p.category);
    const titleCell = `**[${p.title}](${p.url})**<br><sub>\`${p.name}\`</sub>`;
    const tags = p.highlights.map((h) => `\`${h}\``).join(' ');
    const descCell = `${p.description}<br><sub>${tags}</sub>`;
    if (includeCategory) {
      return `| ${titleCell} | ${cat.emoji} ${cat.label} | \`${p.language}\` | ${p.stars} | ${descCell} | ${formatLinks(p)} |`;
    }
    return `| ${titleCell} | \`${p.language}\` | ${p.status} | ${p.stars} | ${descCell} | ${formatLinks(p)} |`;
  });

  return `${header}\n${rows.join('\n')}`;
}

function renderFeaturedGrid() {
  const featured = PROJECTS.filter((p) => p.featured);
  let html = '<table>\n';
  for (let i = 0; i < featured.length; i += 2) {
    html += '  <tr>\n';
    for (let j = 0; j < 2; j++) {
      const p = featured[i + j];
      if (!p) {
        html += '    <td width="50%"></td>\n';
        continue;
      }
      const cat = CATEGORIES.find((c) => c.id === p.category);
      const extraLinks = p.links
        .map((l) => ` • <a href="${l.url}"><b>${esc(l.label)} ↗</b></a>`)
        .join('');
      html += `    <td width="50%" valign="top">
      <a href="${p.url}"><b>${cat.emoji} ${esc(p.title)}</b></a>
      &nbsp;<code>${esc(p.language)}</code> &nbsp;⭐ <b>${p.stars}</b><br/>
      <sub>${esc(p.description)}</sub><br/><br/>
      <sub>${p.highlights.map((h) => `<code>${esc(h)}</code>`).join(' ')}</sub><br/><br/>
      <a href="${p.url}"><b>Репозиторий</b></a>${extraLinks}
    </td>\n`;
    }
    html += '  </tr>\n';
  }
  html += '</table>';
  return html;
}

function renderReadme() {
  const categorySections = CATEGORIES.filter((c) => c.id !== 'all')
    .map((cat) => {
      const list = PROJECTS.filter((p) => p.category === cat.id);
      return `<a id="${cat.anchor}"></a>

<details open>
<summary><b>${cat.emoji} ${cat.title} (${list.length})</b> — <sub>${cat.subtitle}</sub></summary>

<br/>

> 📑 [Открыть отдельную вкладку «${cat.label}» →](${cat.rootHref}) &nbsp;|&nbsp; [↑ Наверх к вкладкам](#portfolio)

${formatProjectTable(list, false)}

</details>`;
    })
    .join('\n\n---\n\n');

  const quickAnchorNav = [
    '[⭐ Избранное](#featured)',
    ...CATEGORIES.filter((c) => c.id !== 'all').map(
      (c) => `[${c.emoji} ${c.label} (${countByCat(c.id)})](#${c.anchor})`
    ),
    `[📑 Все ${PROJECTS.length} списком](#all-table)`,
  ].join(' &nbsp;·&nbsp; ');

  return `<div align="center">

<a id="portfolio"></a>
<img src="assets/portfolio/banner-portfolio.svg" alt="Bread11YT — Портфолио проектов" width="800" />

<br/><br/>

<img src="assets/portfolio/overview-card.svg" alt="Сводка портфолио" width="800" />

</div>

${renderTabBar('all', '')}

<div align="center">

<sub>**Навигация:** верхние кнопки открывают отдельную вкладку категории, а ссылки ниже переходят к нужному разделу прямо в этом README 👇</sub><br/>
${quickAnchorNav}

<br/><br/>

[![GitHub Profile](https://img.shields.io/badge/GitHub-Bread11YT-3ddc84?style=for-the-badge&logo=github&logoColor=0d1117)](https://github.com/Bread11YT)
[![Genome Arena](https://raw.githubusercontent.com/Bread11YT/badges/main/badges/custom/genome-arena.svg)](https://t.me/genomebreadbot/arena?startapp=ref_1695921199)
[![Tier List](https://raw.githubusercontent.com/Bread11YT/badges/main/badges/custom/tier-list.svg)](https://github.com/Bread11YT/Tier-List-app)
[![Badges](https://raw.githubusercontent.com/Bread11YT/badges/main/badges/custom/badges.svg)](https://bread11yt.github.io/badges/)

</div>

<a id="featured"></a>

### ⭐ Ключевые проекты

${renderFeaturedGrid()}

---

${categorySections}

---

<a id="all-table"></a>

<details>
<summary><b>📑 Единая таблица всех ${PROJECTS.length} репозиториев (нажми, чтобы раскрыть)</b></summary>

<br/>

${formatProjectTable(PROJECTS, true)}

</details>

<br/>

<div align="center">

**[ ↑ Наверх к вкладкам ](#portfolio)** &nbsp;·&nbsp; **[ Профиль GitHub Bread11YT ](https://github.com/Bread11YT)**

</div>
`;
}

function renderCategoryPage(cat) {
  const list = PROJECTS.filter((p) => p.category === cat.id);
  const stars = list.reduce((s, p) => s + p.stars, 0);
  const langs = [...new Set(list.map((p) => p.language))].join(' · ');

  return `<div align="center">

<img src="../assets/portfolio/banner-portfolio.svg" alt="Bread11YT — Портфолио проектов" width="800" />

<br/>

**[ ← Назад ко всем проектам ](../README.md#portfolio)**

</div>

${renderTabBar(cat.id, '../')}

---

## ${cat.emoji} ${cat.title}

> **${cat.subtitle}**  
> 📦 Проектов во вкладке: **${list.length}** &nbsp;|&nbsp; ⭐ Звёзд: **${stars}** &nbsp;|&nbsp; 💻 Стек: \`${langs}\`

<br/>

${formatProjectTable(list, false)}

<br/>

<div align="center">

**[ ← Вернуться ко всем ${PROJECTS.length} проектам ](../README.md#portfolio)** &nbsp;·&nbsp; **[ Профиль GitHub ](https://github.com/Bread11YT)**

</div>
`;
}

function renderDocsHtml() {
  const json = JSON.stringify({ categories: CATEGORIES, projects: PROJECTS }, null, 2);
  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bread11YT — Портфолио проектов</title>
  <style>
    :root {
      --bg: #0d1117;
      --surface: #121921;
      --surface-hover: #17222c;
      --border: #1f3a2b;
      --green: #3ddc84;
      --green-dim: rgba(61, 220, 132, 0.14);
      --text: #e6edf3;
      --muted: #8b949e;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Arial, sans-serif;
      background: radial-gradient(circle at top, #102018 0%, var(--bg) 42%);
      color: var(--text);
      min-height: 100vh;
      line-height: 1.5;
    }
    .container { max-width: 1120px; margin: 0 auto; padding: 32px 20px 64px; }
    .hero {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
      gap: 20px; padding: 24px 28px; border-radius: 16px;
      background: var(--surface); border: 1px solid var(--border); margin-bottom: 24px;
    }
    .hero-left { display: flex; align-items: center; gap: 18px; }
    .avatar {
      width: 68px; height: 68px; border-radius: 50%;
      border: 2px solid var(--green); background: #0b1410;
    }
    .hero h1 { font-size: 1.7rem; color: var(--green); }
    .hero p { color: var(--muted); font-size: 0.95rem; margin-top: 4px; }
    .stats-row { display: flex; gap: 14px; flex-wrap: wrap; }
    .stat-pill {
      padding: 10px 16px; border-radius: 12px; background: var(--bg);
      border: 1px solid var(--border); text-align: center; min-width: 96px;
    }
    .stat-pill strong { display: block; font-size: 1.25rem; color: var(--green); }
    .stat-pill span { font-size: 0.78rem; color: var(--muted); }
    .controls {
      display: flex; flex-wrap: wrap; gap: 14px; align-items: center;
      justify-content: space-between; margin-bottom: 20px;
    }
    .tabs { display: flex; flex-wrap: wrap; gap: 8px; }
    .tab-btn {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 9px 14px; border-radius: 10px; border: 1px solid var(--border);
      background: var(--surface); color: var(--text); cursor: pointer;
      font-size: 0.9rem; font-weight: 600; transition: all .15s ease;
    }
    .tab-btn:hover { border-color: var(--green); background: var(--surface-hover); }
    .tab-btn.active {
      background: var(--green-dim); border-color: var(--green); color: var(--green);
      box-shadow: inset 0 -2px 0 var(--green);
    }
    .tab-count {
      font-size: 0.75rem; padding: 1px 7px; border-radius: 99px;
      background: #1a2821; color: var(--green);
    }
    .tab-btn.active .tab-count { background: var(--green); color: var(--bg); }
    .search-box {
      padding: 10px 14px; border-radius: 10px; border: 1px solid var(--border);
      background: var(--surface); color: var(--text); min-width: 240px; font-size: 0.9rem;
    }
    .search-box:focus { outline: none; border-color: var(--green); }
    .lang-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px; }
    .lang-chip {
      padding: 4px 10px; border-radius: 99px; border: 1px solid var(--border);
      background: transparent; color: var(--muted); font-size: 0.8rem; cursor: pointer;
    }
    .lang-chip.active { border-color: var(--green); color: var(--green); background: var(--green-dim); }
    .grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 16px;
    }
    .card {
      display: flex; flex-direction: column; justify-content: space-between;
      padding: 18px; border-radius: 14px; background: var(--surface);
      border: 1px solid var(--border); transition: transform .15s ease, border-color .15s ease;
    }
    .card:hover { transform: translateY(-2px); border-color: var(--green); }
    .card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
    .card-title { font-size: 1.05rem; font-weight: 700; color: var(--text); text-decoration: none; }
    .card-title:hover { color: var(--green); }
    .repo-slug { font-size: 0.78rem; color: var(--muted); font-family: monospace; margin-top: 2px; }
    .star-badge {
      font-size: 0.82rem; font-weight: 700; color: var(--green);
      background: var(--green-dim); padding: 3px 9px; border-radius: 99px; white-space: nowrap;
    }
    .card-desc { color: #b7c2cc; font-size: 0.88rem; margin: 12px 0; }
    .tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
    .tag {
      font-size: 0.75rem; padding: 2px 8px; border-radius: 6px;
      background: var(--bg); border: 1px solid #223029; color: var(--muted);
    }
    .tag.lang { color: var(--green); border-color: var(--border); }
    .card-footer {
      display: flex; justify-content: space-between; align-items: center;
      padding-top: 10px; border-top: 1px solid #1a2520; font-size: 0.84rem;
    }
    .links { display: flex; gap: 12px; flex-wrap: wrap; }
    .links a { color: var(--green); text-decoration: none; font-weight: 600; }
    .links a:hover { text-decoration: underline; }
    .empty { text-align: center; padding: 48px; color: var(--muted); grid-column: 1 / -1; }
  </style>
</head>
<body>
  <div class="container">
    <header class="hero">
      <div class="hero-left">
        <img class="avatar" src="https://avatars.githubusercontent.com/u/342219416?v=4" alt="Bread11YT" />
        <div>
          <h1>Bread11YT — Портфолио</h1>
          <p>Учусь, пробую, ломаю и чиню 🕹️ · Все ${PROJECTS.length} открытых проектов с навигацией и вкладками</p>
        </div>
      </div>
      <div class="stats-row">
        <div class="stat-pill"><strong id="stat-repos">${PROJECTS.length}</strong><span>Проектов</span></div>
        <div class="stat-pill"><strong id="stat-stars">${PROJECTS.reduce((s, p) => s + p.stars, 0)}</strong><span>Звёзд</span></div>
        <div class="stat-pill"><strong>${CATEGORIES.length - 1}</strong><span>Категорий</span></div>
      </div>
    </header>

    <div class="controls">
      <div class="tabs" id="tabs"></div>
      <input class="search-box" id="search" type="search" placeholder="Поиск по названию, стеку, описанию..." />
    </div>

    <div class="lang-bar" id="lang-bar"></div>
    <main class="grid" id="grid"></main>
  </div>

  <script>
    const DATA = ${json};
    let activeTab = 'all';
    let activeLang = 'Все';
    let query = '';

    const tabsEl = document.getElementById('tabs');
    const langBarEl = document.getElementById('lang-bar');
    const gridEl = document.getElementById('grid');
    const searchEl = document.getElementById('search');

    const totalStars = DATA.projects.reduce((s, p) => s + p.stars, 0);
    document.getElementById('stat-repos').textContent = DATA.projects.length;
    document.getElementById('stat-stars').textContent = totalStars;

    function renderTabs() {
      tabsEl.innerHTML = DATA.categories.map((cat) => {
        const count = cat.id === 'all'
          ? DATA.projects.length
          : DATA.projects.filter((p) => p.category === cat.id).length;
        return '<button class="tab-btn ' + (activeTab === cat.id ? 'active' : '') + '" data-tab="' + cat.id + '">' +
          '<span>' + cat.emoji + ' ' + cat.label + '</span>' +
          '<span class="tab-count">' + count + '</span></button>';
      }).join('');
      tabsEl.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.onclick = () => { activeTab = btn.dataset.tab; renderAll(); };
      });
    }

    function renderLangs() {
      const langs = ['Все', ...new Set(DATA.projects.map((p) => p.language))];
      langBarEl.innerHTML = langs.map((l) =>
        '<button class="lang-chip ' + (activeLang === l ? 'active' : '') + '" data-lang="' + l + '">' + l + '</button>'
      ).join('');
      langBarEl.querySelectorAll('.lang-chip').forEach((chip) => {
        chip.onclick = () => { activeLang = chip.dataset.lang; renderAll(); };
      });
    }

    function renderGrid() {
      const q = query.trim().toLowerCase();
      const filtered = DATA.projects.filter((p) => {
        if (activeTab !== 'all' && p.category !== activeTab) return false;
        if (activeLang !== 'Все' && p.language !== activeLang) return false;
        if (q) {
          const hay = (p.title + ' ' + p.name + ' ' + p.description + ' ' + p.language + ' ' + p.highlights.join(' ')).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (!filtered.length) {
        gridEl.innerHTML = '<div class="empty">Ничего не найдено. Попробуй сбросить фильтр или изменить запрос.</div>';
        return;
      }

      gridEl.innerHTML = filtered.map((p) => {
        const cat = DATA.categories.find((c) => c.id === p.category);
        const extra = p.links.map((l) => '<a href="' + l.url + '" target="_blank" rel="noreferrer">' + l.label + ' ↗</a>').join('');
        return '<article class="card">' +
          '<div>' +
            '<div class="card-top">' +
              '<div><a class="card-title" href="' + p.url + '" target="_blank" rel="noreferrer">' + cat.emoji + ' ' + p.title + '</a>' +
              '<div class="repo-slug">' + p.name + ' · ' + p.status + '</div></div>' +
              '<span class="star-badge">⭐ ' + p.stars + '</span>' +
            '</div>' +
            '<p class="card-desc">' + p.description + '</p>' +
          '</div>' +
          '<div>' +
            '<div class="tags"><span class="tag lang">' + p.language + '</span>' +
              p.highlights.map((h) => '<span class="tag">' + h + '</span>').join('') +
            '</div>' +
            '<div class="card-footer"><span style="color:var(--muted);font-size:0.78rem">' + cat.label + '</span>' +
              '<div class="links"><a href="' + p.url + '" target="_blank" rel="noreferrer">GitHub ↗</a>' + extra + '</div>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join('');
    }

    function renderAll() { renderTabs(); renderLangs(); renderGrid(); }
    searchEl.oninput = (e) => { query = e.target.value; renderGrid(); };
    renderAll();
  </script>
</body>
</html>
`;
}

// Write all files
const portfolioAssetsDir = path.join(ROOT, 'assets', 'portfolio');
const portfolioPagesDir = path.join(ROOT, 'portfolio');
const docsDir = path.join(ROOT, 'docs');
fs.mkdirSync(portfolioAssetsDir, { recursive: true });
fs.mkdirSync(portfolioPagesDir, { recursive: true });
fs.mkdirSync(docsDir, { recursive: true });

for (const cat of CATEGORIES) {
  fs.writeFileSync(path.join(portfolioAssetsDir, `tab-${cat.id}.svg`), generateTabSvg(cat, false), 'utf8');
  fs.writeFileSync(path.join(portfolioAssetsDir, `tab-${cat.id}-active.svg`), generateTabSvg(cat, true), 'utf8');
}

fs.writeFileSync(path.join(portfolioAssetsDir, 'overview-card.svg'), generateOverviewSvg(), 'utf8');
fs.writeFileSync(path.join(portfolioAssetsDir, 'banner-portfolio.svg'), generateBannerPortfolioSvg(), 'utf8');
fs.writeFileSync(path.join(ROOT, 'README.md'), renderReadme(), 'utf8');

for (const cat of CATEGORIES.filter((c) => c.id !== 'all')) {
  fs.writeFileSync(path.join(portfolioPagesDir, cat.file), renderCategoryPage(cat), 'utf8');
}

fs.writeFileSync(path.join(docsDir, 'index.html'), renderDocsHtml(), 'utf8');

console.log(`Generated portfolio for ${PROJECTS.length} projects across ${CATEGORIES.length - 1} categories.`);
