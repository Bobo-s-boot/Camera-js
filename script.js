const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const snapBtn = document.getElementById("snapBtn");
const ctx = canvas.getContext("2d");

// 1. Отримання доступу до камери
async function startCamera() {
  try {
    // Запитуємо потік (stream) з відео
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        width: { ideal: 1280 },
        height: { ideal: 720 },
        facingMode: "user",
      },
      audio: false,
    });

    // Передаємо потік у відео елемент
    video.srcObject = stream;
  } catch (err) {
    console.error("Помилка доступу до камери:", err);
    alert("Не вдалося отримати доступ до камери. Перевірте дозволи браузера.");
  }
}

// 2. Функція знімка та збереження
function takeSnapshot() {
  if (!video.srcObject) return;

  // Встановлюємо розмір canvas таким же
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  // Малюємо поточний кадр з відео на canvas
  ctx.drawImage(video, -1, 1, canvas.width, canvas.height);

  // 3. Конвертація в зображення (PNG) та збереження
  const imageURL = canvas.toDataURL("image/png");

  // Створення тимчасового посилання для завантаження
  const link = document.createElement("a");
  link.href = imageURL;
  link.download = `photo_${new Date().getTime()}.png`; //  унікальне ім'я файлу
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Запуск при завантаженні сторінки
startCamera();

snapBtn.addEventListener("click", takeSnapshot);
