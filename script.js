const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupImg = document.getElementById("popupImg");
const popupText = document.getElementById("popupText");
const closeBtn = document.querySelector(".close");

const openBtns = document.querySelectorAll(".openPopup");

openBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const imgSrc = btn.getAttribute("data-img");
    const title = btn.getAttribute("data-title");
    const desc = btn.getAttribute("data-desc");

    popupImg.src = imgSrc || "";
    popupTitle.textContent = title || "Tanpa Judul";
    popupText.innerHTML = desc || "Tidak ada deskripsi.";

    popup.classList.add("active");
  });
});

closeBtn.onclick = () => popup.classList.remove("active");

window.onclick = (e) => {
  if (e.target === popup) {
    popup.classList.remove("active");
  }
};
