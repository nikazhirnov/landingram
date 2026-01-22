# Быстрый старт - Загрузка в GitHub

## Самый простой способ:

### 1. Создайте репозиторий на GitHub.com
   - Нажмите "+" → "New repository"
   - Название: `headcorn-ramadan-landing`
   - Нажмите "Create repository"

### 2. Используйте GitHub Desktop (если установлен)

1. Откройте GitHub Desktop
2. File → Add Local Repository
3. Выберите папку: `c:\Users\User\Documents\Landing-project`
4. Нажмите "Publish repository"
5. Готово!

### 3. Или через терминал (если Git установлен)

Откройте терминал в папке проекта и выполните:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ВАШ-USERNAME/headcorn-ramadan-landing.git
git push -u origin main
```

**Замените `ВАШ-USERNAME` на ваш GitHub username!**

---

## Что загружается?

**Все файлы из папки проекта**, включая:
- ✅ `standalone.html` - главный файл сайта
- ✅ `package.json` - настройки проекта
- ✅ Все конфигурационные файлы
- ✅ Папка `src/` с кодом

**НЕ загружается:**
- ❌ `node_modules/` (создастся автоматически на Railway)

---

## После загрузки:

1. Проверьте на GitHub, что файл `standalone.html` есть в репозитории
2. Переходите к деплою на Railway (см. RAILWAY-DEPLOY.md)
