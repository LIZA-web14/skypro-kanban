# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

/// первый урок 
rc/components/
  ├── Header/           <-- шапка
  │     └── Header.jsx
  ├── Calendar/         <-- календарь
  │     └── Calendar.jsx
  └── Popups/           <-- коробка со всеми окнами
        ├── PopUser/
        │     └── PopUser.jsx
        ├── PopNewCard/
        │     └── PopNewCard.jsx
        └── PopBrowse/
              └── PopBrowse.jsx

????????????????????????????
              import   Header   from   './components/Header/Header';
               │        │       │                  │
             Принеси    что?    откуда?        по какому адресу?

????????????????????????????
Main (доска целиком)
└── Column (одна колонка «Нужно сделать»)
    └── Card (одна карточка)


    Вот 3 самые частые метки:

feat: (feature — «фича, новая функция») — добавила что-то новое (например, стилизовала Header, сделала карточки).
fix: («исправление») — починила ошибку или исправила замечания наставника (как сейчас с цветами карточек и кнопками).
chore: («рутина / технические дела») — служебные штуки вроде установки библиотеки styled-components.