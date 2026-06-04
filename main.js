const images = document.querySelectorAll("[data-src]");
console.log(images);

const cb = function (entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }
    // анімація
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
    // знаходимо шндивідуальну картинку та змінюемо src на data-set
    const img = entry.target;
    img.src = img.dataset.src;
    observer.unobserve(img);
  });
};
// ставимо затримку
const options = { threshold: 0.5 };
const observer = new IntersectionObserver(cb, options);

images.forEach((img) => observer.observe(img));

// в майбутньому, можна додати можливість завантажувати зображення тільки при натисканні на кнопку або при іншій дії користувача
