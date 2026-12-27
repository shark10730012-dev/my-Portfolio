/* JS:NAV-START */
const navWrap = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.querySelector("[data-nav-links]");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "關閉導覽選單" : "開啟導覽選單");
  document.body.classList.toggle("menu-open", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "開啟導覽選單");
    document.body.classList.remove("menu-open");
  });
});
/* JS:NAV-END */

/* JS:HERO-START */
document.querySelectorAll("[data-smooth-scroll]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});
/* JS:HERO-END */

/* JS:SCROLL-START */
const backToTop = document.querySelector("[data-back-to-top]");

window.addEventListener("scroll", () => {
  navWrap.classList.toggle("is-scrolled", window.scrollY > 24);
  backToTop.classList.toggle("is-visible", window.scrollY > 600);
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
/* JS:SCROLL-END */

/* JS:PAW-CURSOR-START */
const finePointer = window.matchMedia("(pointer: fine)").matches;

if (finePointer) {
  let lastTrailTime = 0;
  let previousX = 0;
  let previousY = 0;
  let trailCount = 0;

  window.addEventListener("mousemove", (event) => {
    const now = Date.now();
    const distance = Math.hypot(event.clientX - previousX, event.clientY - previousY);

    if (now - lastTrailTime < 140 || distance < 42) {
      return;
    }

    lastTrailTime = now;
    previousX = event.clientX;
    previousY = event.clientY;

    if (trailCount >= 10) {
      return;
    }

    const paw = document.createElement("span");
    paw.className = "paw-trail";
    paw.style.left = `${event.clientX}px`;
    paw.style.top = `${event.clientY}px`;
    paw.style.setProperty("--paw-angle", `${event.movementX >= 0 ? 12 : -12}deg`);
    document.body.append(paw);
    trailCount += 1;

    paw.addEventListener("animationend", () => {
      paw.remove();
      trailCount -= 1;
    });
  }, { passive: true });
}
/* JS:PAW-CURSOR-END */

/* JS:PROJECTS-START */
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-category]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    projectCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
/* JS:PROJECTS-END */

/* JS:FORM-START */
const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");

const validateField = (field) => {
  const error = document.querySelector(`[data-error-for="${field.name}"]`);
  let message = "";

  if (field.validity.valueMissing) {
    message = "此欄位為必填";
  } else if (field.type === "email" && field.validity.typeMismatch) {
    message = "請輸入有效的 Email 格式";
  }

  field.classList.toggle("is-invalid", Boolean(message));
  field.setAttribute("aria-invalid", String(Boolean(message)));
  if (error) {
    error.textContent = message;
  }
  return !message;
};

contactForm.querySelectorAll("input[required], select[required], textarea[required]").forEach((field) => {
  field.addEventListener("blur", () => validateField(field));
  field.addEventListener("input", () => {
    if (field.classList.contains("is-invalid")) {
      validateField(field);
    }
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const requiredFields = contactForm.querySelectorAll("input[required], select[required], textarea[required]");
  const isValid = Array.from(requiredFields).map(validateField).every(Boolean);

  if (!isValid) {
    formStatus.textContent = "請確認紅色提示欄位後再送出。";
    return;
  }

  const formData = new FormData(contactForm);
  const emailBody = [
    `姓名：${formData.get("name")}`,
    `Email：${formData.get("email")}`,
    `需求類型：${formData.get("type")}`,
    `預算範圍：${formData.get("budget")}`,
    `專案說明：${formData.get("message")}`,
    `希望開始時間：${formData.get("start") || "未填寫"}`
  ].join("\n");
  const mailto = `mailto:shark10730012@gmail.com?subject=${encodeURIComponent("SHARKTT 作品集合作需求")}&body=${encodeURIComponent(emailBody)}`;
  const mailLink = document.createElement("a");

  formStatus.textContent = "表單驗證完成，請點擊開啟郵件草稿，並在郵件程式中確認寄送：";
  mailLink.href = mailto;
  mailLink.className = "footer-link";
  mailLink.textContent = "開啟郵件草稿";
  formStatus.append(" ", mailLink);
  contactForm.reset();
});
/* JS:FORM-END */

/* JS:FOOTER-START */
document.querySelector("[data-year]").textContent = new Date().getFullYear();
/* JS:FOOTER-END */
/* ==============================
   首頁圓形貼紙切換圖片
============================== */

(() => {

  // 圖片清單（在這裡修改圖片名稱）
  const images = [
    "./images/flower.webp",
    "./images/flower.webp-02.jpg",
    "./images/flower.webp-03.jpg",
    "./images/flower.webp-04.jpg",
    "./images/flower.webp-05.jpg",
    "./images/flower.webp-06.jpg",
    "./images/flower.webp-07.jpg",
    "./images/flower.webp-08.jpg",
  ];

  // 取得圖片和按鈕
  const image = document.getElementById("heroImage");
  const button = document.getElementById("changeImageBtn");

  if (!image || !button) return;

  // 目前圖片位置
  let index = 0;

  // 防止重複點擊
  let isChanging = false;

  // 點擊圓形貼紙
  button.addEventListener("click", () => {

    if (isChanging) return;

    isChanging = true;

    // 切換到下一張，最後一張則回到第一張
    const nextIndex = (index + 1) % images.length;

    // 預先載入圖片
    const nextImage = new Image();

    nextImage.onload = () => {

      // 圖片淡出
      image.classList.add("fade-out");

      setTimeout(() => {

        // 更換圖片
        index = nextIndex;
        image.src = images[index];
        image.alt = `SHARKTT 插畫作品 ${index + 1}`;

        // 圖片淡入
        image.classList.remove("fade-out");

        setTimeout(() => {
          isChanging = false;
        }, 400);

      }, 400);

    };

    // 圖片載入失敗
    nextImage.onerror = () => {
      console.error("找不到圖片：", images[nextIndex]);
      isChanging = false;
    };

    nextImage.src = images[nextIndex];

  });

})();