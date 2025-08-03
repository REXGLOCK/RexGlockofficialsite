// script.js

/*
 * Gallery script
 *
 * Images can be added to the `images` array below. Each entry should be the
 * relative path to an image in the same directory as this script (for example,
 * 'myImage.png'). When images are added to the array, they will appear in
 * the gallery automatically.
 */

const images = [
  // Example: 'trexglock.png',
  // Add image filenames here when available.
];

const gallery = document.getElementById('gallery');

// Populate the gallery with images listed in the array.
if (gallery && images.length > 0) {
  images.forEach((src) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Uploaded image';
    gallery.appendChild(img);
  });
} else {
  // If no images are specified, display a friendly message.
  const message = document.createElement('p');
  message.textContent = 'No images uploaded yet.';
  message.style.textAlign = 'center';
  message.style.color = '#777';
  message.style.fontSize = '1.2rem';
  gallery?.appendChild(message);
}

/*
 * Countdown timer
 *
 * This timer counts down to 6:00 AM Pacific Time, which corresponds to
 * 9:00 AM Eastern Time. If the target time for today has already passed,
 * it will roll over to the next day.
 */

function updateCountdown() {
  const countdownEl = document.getElementById('countdown');
  if (!countdownEl) return;

  const now = new Date();
  // Create a new date object representing the target time (6:00 AM local time)
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 6, 0, 0, 0);
  // If the target time has already passed for today, set it to tomorrow
  if (now >= target) {
    target.setDate(target.getDate() + 1);
  }
  // Compute the difference in milliseconds
  const diff = target - now;
  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  // Format hours, minutes, seconds with leading zeros
  const format = (num) => String(num).padStart(2, '0');
  const countdownStr = `${format(hours)}h ${format(minutes)}m ${format(seconds)}s`;
  countdownEl.textContent = `Time until 6:00 AM Pacific / 9:00 AM Eastern: ${countdownStr}`;
}

// Call updateCountdown initially and then every second
updateCountdown();
setInterval(updateCountdown, 1000);