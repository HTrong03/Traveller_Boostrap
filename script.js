document.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  const dropdown = document.querySelector(".dropdown-menu");

  if (window.scrollY > 40) {
    // khi cuộn xuống 50px
    navbar.classList.add("scrolled");
    dropdown.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
    dropdown.classList.remove("scrolled");
  }
});

/////Hiệu ứng khi cuộn trang
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// =========Set language=========== //
const dropdownToggle = document.getElementById("navbarDropdown");

// Lấy tất cả item trong menu
const dropdownItems = document.querySelectorAll(".dropdown-item");

dropdownItems.forEach((item) => {
  item.addEventListener("click", function (e) {
    e.preventDefault(); // chặn nhảy trang
    const lang = this.getAttribute("data-lang");
    dropdownToggle.textContent = lang;

    // Xóa highlight cũ
    document
      .querySelectorAll(".dropdown-item")
      .forEach((i) => i.classList.remove("active"));

    // Highlight mục vừa chọn
    this.classList.add("active");
  });
});

// Video Youtube:
let videoSrc;
document.querySelectorAll(".video-btn").forEach((button) => {
  button.addEventListener("click", () => {
    // Get the video source from the data-src attribute
    videoSrc = button.dataset.src;
    console.log(videoSrc);
  });
});

// Add event listener for when the modal is opened
document.getElementById("myModal").addEventListener("shown.bs.modal", () => {
  // Update the video source with autoplay and other options
  document.getElementById("video").src =
    videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0";
});

// Add event listener for when the modal is closed
document.getElementById("myModal").addEventListener("hide.bs.modal", () => {
  // Stop the video by resetting the source
  document.getElementById("video").src = videoSrc;
});

// Form:
const subBtn = document.querySelector(".Sub");
const emailInput = document.querySelector(".email-input");
const emailIcon = document.querySelector(".email-icon");

document.querySelector(".Sub").addEventListener("click", function () {
  if (emailInput.value != "") {
    emailIcon.src = "img/check.png";
  } else {
    emailIcon.src = "img/email1.png";
  }
});
