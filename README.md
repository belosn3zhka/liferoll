# LIFEROLL: как получить .exe

## Способ 1. Без установки программ (через GitHub, рекомендую)
GitHub сам соберёт `.exe` на своих серверах, тебе ничего ставить не нужно.
1. Зарегистрируйся на github.com (бесплатно).
2. Создай новый репозиторий: кнопка New, имя `liferoll`, тип Public или Private.
3. Распакуй архив `liferoll-app.zip`. Загрузи ВСЁ содержимое в репозиторий: Add file > Upload files, перетащи файлы и папки `www` и `.github`. Если папка `.github` не загрузилась, создай файл вручную: Add file > Create new file, имя `.github/workflows/build.yml`, вставь туда содержимое файла из архива.
4. Нажми Commit changes.
5. Открой вкладку Actions. Выбери Build LIFEROLL > Run workflow. Подожди 3–6 минут.
6. Открой завершённый запуск. Внизу, в разделе Artifacts, скачай `LIFEROLL-windows`. Внутри лежат `LIFEROLL.exe` (запускается сразу) и установщик `Setup.exe`.
7. Там же появится `LIFEROLL-android-apk`: тестовый APK для Android (ставится на телефон вручную). Эта сборка не проверена, может потребовать правок.

## Способ 2. На своём компьютере
1. Установи Node.js LTS (nodejs.org).
2. В терминале: `cd liferoll-app`, затем `npm install`.
3. Проверка: `npm start`. Сборка .exe: `npm run build:win`, готовые файлы в папке `dist`.

## Android и iPhone для магазинов
- Android: Android Studio, `npx cap add android`, `npx cap sync`, `npx cap open android`, Build > Generate Signed Bundle (.aab), загрузка в Google Play Console ($25 разово).
- iPhone: нужен Mac с Xcode и аккаунт Apple Developer ($99 в год). `npx cap add ios`, `npx cap sync`, `npx cap open ios`, Product > Archive.
- Для магазинов нужны иконка 1024×1024, скриншоты, политика конфиденциальности и возрастной рейтинг (в игре болезни, смерть, инвалидность, курение).

## Где что менять
Всё в `www/index.html`: страны и города (`CO`), болезни (`DZ`), события (`EV`), профессии (`JOB`), функция рождения (`born0`). После правок для мобильных версий запусти `npx cap sync`.
