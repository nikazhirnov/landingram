# Запуск сайта на локальном хосте

Есть несколько способов запустить сайт на localhost:

## Способ 1: Использование Node.js (рекомендуется)

1. Установите Node.js, если еще не установлен: https://nodejs.org/

2. Запустите сервер:
```bash
npm start
```
или
```bash
node server-simple.js
```

3. Откройте в браузере: **http://localhost:3000/standalone.html**

**Примечание:** Зависимости не требуются для простого сервера!

## Способ 2: Использование Python

1. Убедитесь, что Python установлен (обычно уже есть в системе)

2. Запустите в терминале из папки проекта:
```bash
python -m http.server 8000
```
или для Python 3:
```bash
python3 -m http.server 8000
```

3. Откройте в браузере: **http://localhost:8000/standalone.html**

## Способ 3: Использование PHP

1. Убедитесь, что PHP установлен

2. Запустите в терминале из папки проекта:
```bash
php -S localhost:8000
```

3. Откройте в браузере: **http://localhost:8000/standalone.html**

## Способ 4: Использование Vite (для разработки)

1. Установите зависимости:
```bash
npm install
```

2. Запустите dev-сервер:
```bash
npm run dev
```

3. Откройте в браузере адрес, который покажет Vite (обычно http://localhost:5173)

## Способ 5: Использование готовых скриптов

### Windows:
Дважды кликните на `start-server.bat` и выберите тип сервера

### Linux/Mac:
```bash
chmod +x start-server.sh
./start-server.sh
```

## Быстрый старт

Самый простой способ - использовать встроенный Node.js сервер:

```bash
npm start
```

Затем откройте: **http://localhost:3000/standalone.html**

---

**Примечание:** Если у вас нет Node.js, Python или PHP, самый простой способ - установить Node.js с https://nodejs.org/
