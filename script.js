// ===== 1. Dark / Light mode toggle =====
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Light Mode";
  } else {
    themeButton.textContent = "Dark Mode";
  }
});

// ===== 2. Skill bars fill on page load =====
window.addEventListener("load", function () {
  const bars = document.querySelectorAll(".bar-fill");
  bars.forEach(function (bar) {
    bar.style.width = bar.dataset.level + "%";
  });
});

// ===== 3. Toast when a timeline entry is clicked =====
const toast = document.getElementById("toast");
let toastTimer;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

document.querySelectorAll(".job-entry").forEach(function (entry) {
  entry.addEventListener("click", function () {
    showToast("Learn more about my role at " + entry.dataset.company);
  });
});

// ===== 4. Download the page as a PDF (html2pdf.js) =====
document.getElementById("download-pdf").addEventListener("click", function () {
  const page = document.getElementById("resume");
  const options = {
    margin: 0.5,
    filename: "Mohammad_Alteneeb_Resume.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
  };
  html2pdf().set(options).from(page).save();
});

// ===== 5. Contact form validation =====
const form = document.getElementById("contact-form");
const errorText = document.getElementById("form-error");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "") {
    errorText.textContent = "Please enter your name.";
  } else if (!emailPattern.test(email)) {
    errorText.textContent = "Please enter a valid email.";
  } else if (message.length < 10) {
    errorText.textContent = "Message must be at least 10 characters.";
  } else {
    errorText.textContent = "";
    alert("Message sent successfully!");
    form.reset();
  }
});
