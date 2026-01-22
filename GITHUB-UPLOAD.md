# Как загрузить проект в GitHub - Пошаговая инструкция

## Что нужно загрузить в GitHub?

**Все файлы проекта**, кроме тех, что указаны в `.gitignore` (node_modules, логи и т.д.)

## Основные файлы для загрузки:

✅ **standalone.html** - главный файл сайта (ОБЯЗАТЕЛЬНО!)
✅ **package.json** - зависимости проекта
✅ **railway.json** - конфигурация для Railway
✅ **Procfile** - команда запуска
✅ **nixpacks.toml** - настройки сборки
✅ Все файлы конфигурации (.gitignore, tailwind.config.js, vite.config.js и т.д.)
✅ Папка **src/** - исходный код React (если используется)
✅ Файлы документации (README.md, RAILWAY-DEPLOY.md и т.д.)

❌ **НЕ загружайте:**
- node_modules/ (папка с зависимостями - создастся автоматически)
- .env файлы (если есть)
- Логи и временные файлы

---

## Пошаговая инструкция:

### Шаг 1: Создайте репозиторий на GitHub

1. Зайдите на [github.com](https://github.com)
2. Войдите в свой аккаунт (или создайте новый)
3. Нажмите кнопку **"+"** в правом верхнем углу
4. Выберите **"New repository"**
5. Введите название: `headcorn-ramadan-landing` (или любое другое)
6. Выберите **Public** или **Private**
7. **НЕ** ставьте галочки на "Add README", "Add .gitignore" и т.д.
8. Нажмите **"Create repository"**

### Шаг 2: Скопируйте URL репозитория

После создания репозитория GitHub покажет вам URL вида:
```
https://github.com/ваш-username/headcorn-ramadan-landing.git
```
Скопируйте этот URL - он понадобится дальше.

### Шаг 3: Откройте терминал в папке проекта

1. Откройте папку проекта: `c:\Users\User\Documents\Landing-project`
2. Нажмите правой кнопкой мыши в папке
3. Выберите **"Open in Terminal"** или **"Git Bash Here"** (если установлен Git)

### Шаг 4: Выполните команды Git

Выполните эти команды по порядку в терминале:

```bash
# Инициализация Git репозитория
git init

# Добавить все файлы (кроме тех, что в .gitignore)
git add .

# Создать первый коммит
git commit -m "Initial commit - Headcorn Ramadan Landing"

# Переименовать ветку в main (если нужно)
git branch -M main

# Добавить удаленный репозиторий (замените URL на ваш!)
git remote add origin https://github.com/ваш-username/headcorn-ramadan-landing.git

# Загрузить код на GitHub
git push -u origin main
```

### Шаг 5: Проверьте результат

1. Обновите страницу вашего репозитория на GitHub
2. Вы должны увидеть все файлы проекта
3. Особенно важно, чтобы был файл **standalone.html**

---

## Альтернативный способ: Через GitHub Desktop

Если командная строка кажется сложной:

1. Скачайте [GitHub Desktop](https://desktop.github.com/)
2. Установите и войдите в свой аккаунт GitHub
3. В GitHub Desktop:
   - File → Add Local Repository
   - Выберите папку `c:\Users\User\Documents\Landing-project`
   - Нажмите "Publish repository"
   - Введите название и нажмите "Publish"

---

## Что будет загружено:

После выполнения команд, в GitHub будут загружены:

```
Landing-project/
├── standalone.html          ← ГЛАВНЫЙ ФАЙЛ САЙТА
├── package.json
├── railway.json
├── Procfile
├── nixpacks.toml
├── .gitignore
├── tailwind.config.js
├── vite.config.js
├── postcss.config.js
├── README.md
├── RAILWAY-DEPLOY.md
├── src/                     ← Папка с React кодом
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── components/
│   └── pages/
└── другие файлы...
```

---

## Важно!

✅ **Главный файл** - это `standalone.html` - он содержит весь сайт
✅ Railway будет искать этот файл и запускать его через сервер
✅ Все остальные файлы нужны для правильной работы

---

## Если что-то пошло не так:

### Ошибка: "git is not recognized"
- Установите Git: https://git-scm.com/download/win
- Перезапустите терминал

### Ошибка: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/ваш-username/название-репозитория.git
```

### Ошибка при push: "authentication failed"
- Используйте Personal Access Token вместо пароля
- Или используйте GitHub Desktop

---

**После загрузки на GitHub** - переходите к деплою на Railway по инструкции в RAILWAY-DEPLOY.md
