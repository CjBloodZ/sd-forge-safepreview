# SafePreview for SD WebUI Forge NEO

<p align="center">
  <a href="#english">English</a> • <a href="#русский">Русский</a>
</p>

![SafePreview Preview](preview.jpg)

---

## English

**SafePreview** is a lightweight privacy extension for **Stable Diffusion WebUI Forge NEO** that lets you instantly blur generated images in the UI using a true CSS Gaussian blur — both in the preview galleries **and when you click to open a generation in full view**. Ideal for screen recording, streaming, or working in shared spaces. Original image files on disk and transfers between tabs are never modified.

### ✨ Key Features

- **Quick `OFF` / `ON` Pill Toggle** — compact switch right above the `txt2img`, `img2img`, and `extras` output galleries.
- **Synced Across Tabs & Windows** — state persists in `localStorage` and stays synchronized across all output panels and open browser tabs.
- **True Gaussian Blur (0–100%)** — configurable directly in **Settings → SafePreview** (default `35%`, mapped smoothly to `0–60 px` Gaussian standard deviation; `0%` disables the filter cleanly). Changes apply immediately after clicking **Apply settings**.
- **Preview & Full-View Blur** — blurs not only the output preview, thumbnails, Live Preview frames during generation, and video player output, **but also the fullscreen viewer (lightbox) when you click a generated image** (including tiled preview mode), while keeping UI controls sharp.
- **Non-Destructive** — purely visual CSS blur (`filter: blur(...)`). Saving images, opening the output folder, and sending images to `img2img`, `inpaint`, or `extras` always use the original unblurred image.

### 📸 Screenshots

| SafePreview `OFF` | SafePreview `ON` (`25%`) |
| :---: | :---: |
| ![SafePreview OFF](images/demo_off.jpg) | ![SafePreview ON](images/demo_on.jpg) |

> **P.S.** The colorful blurred background visible in the screenshots is part of my custom WebUI theme and is unrelated to **SafePreview**.

### ⚙️ Configuration

Go to **Settings → SafePreview**:
- **Gaussian blur strength (%)** — slider from `0` to `100` (default `35%`).
- Click **Apply settings** to update the blur radius live without reloading the page.

### 🚀 Installation

1. Open **SD WebUI Forge NEO**.
2. Go to **Extensions** → **Install from URL**.
3. Paste this repository's URL into **URL for extension's git repository**.
4. Click **Install**.
5. Go to the **Installed** tab and click **Apply and restart UI**.

---

## Русский

**SafePreview** — компактное расширение приватности для **Stable Diffusion WebUI Forge NEO**, которое позволяет мгновенно включать размытие по Гауссу для сгенерированных изображений прямо в интерфейсе — **не только в превью галерей, но и при нажатии на генерацию для полноэкранного просмотра**. Удобно для записи видео, стримов и работы при посторонних. Исходные файлы на диске и перенос изображений между вкладками при этом не изменяются.

### ✨ Основные возможности

- **Быстрый тумблер `OFF` / `ON`** — компактный переключатель прямо над галереями `txt2img`, `img2img` и `extras`.
- **Синхронизация между вкладками и окнами** — состояние сохраняется в `localStorage` и автоматически синхронизируется во всех панелях результата и открытых вкладках браузера.
- **Настоящее размытие по Гауссу (0–100%)** — настраивается в **Settings → SafePreview** (по умолчанию `35%`, шкала `0–60 px`; при `0%` фильтр снимается). Применяется сразу после нажатия **Apply settings** без перезагрузки страницы.
- **Размытие и превью, и просмотра** — размывается не только превью результата, миниатюры, Live Preview во время генерации и видеоплеер, **но и полноэкранный просмотр (lightbox), когда вы нажимаете на сгенерированное изображение** (включая режим тайлинга); кнопки интерфейса остаются чёткими.
- **Без потери исходников** — чисто визуальный CSS-блюр (`filter: blur(...)`). Сохранение файлов, открытие папки и отправка в `img2img`, `inpaint` или `extras` всегда передают оригинальное чёткое изображение.

### 📸 Скриншоты

| SafePreview `OFF` | SafePreview `ON` (`25%`) |
| :---: | :---: |
| ![SafePreview OFF](images/demo_off.jpg) | ![SafePreview ON](images/demo_on.jpg) |

> **P.S.** Размытый цветной задний фон на скриншотах — это моя кастомная тема оформления WebUI, к расширению **SafePreview** он отношения не имеет.

### ⚙️ Настройка

Откройте **Settings → SafePreview**:
- **Gaussian blur strength (%)** — ползунок от `0` до `100` (по умолчанию `35%`).
- Нажмите **Apply settings**, чтобы применить новое значение без перезагрузки страницы.

### 🚀 Установка

1. Откройте **SD WebUI Forge NEO**.
2. Перейдите во вкладку **Extensions** → **Install from URL**.
3. Вставьте URL этого репозитория в поле **URL for extension's git repository**.
4. Нажмите **Install**.
5. Перейдите во вкладку **Installed** и нажмите **Apply and restart UI**.

---
**Author:** Cj
