# Запуск через Live Server

## Способ 1: VS Code расширение Live Server (самый простой)

1. Установите расширение "Live Server" в VS Code:
   - Откройте VS Code
   - Перейдите в Extensions (Ctrl+Shift+X)
   - Найдите "Live Server" от Ritwick Dey
   - Нажмите Install

2. Откройте файл `standalone.html` в VS Code

3. Нажмите правой кнопкой мыши на файл `standalone.html` в проводнике VS Code

4. Выберите "Open with Live Server"

   ИЛИ

   Нажмите на кнопку "Go Live" в правом нижнем углу VS Code (в статус-баре)

5. Сайт автоматически откроется в браузере на `http://localhost:5500/standalone.html`

## Способ 2: Через npm (если установлен Node.js)

1. Установите live-server глобально:
```bash
npm install -g live-server
```

2. Запустите из папки проекта:
```bash
live-server --port=3000 --open=standalone.html
```

Или используйте npm скрипт:
```bash
npm run live
```

## Способ 3: Через npx (без установки)

```bash
npx live-server --port=3000 --open=standalone.html
```

## Преимущества Live Server:

- ✅ Автоматическая перезагрузка при изменении файлов
- ✅ Hot reload - изменения видны сразу
- ✅ Работает без настройки
- ✅ Поддержка всех современных браузеров

## Порт по умолчанию:

- VS Code Live Server: `http://localhost:5500`
- npm live-server: `http://localhost:3000` (или указанный порт)

---

**Рекомендация:** Используйте VS Code расширение Live Server - это самый удобный способ!
