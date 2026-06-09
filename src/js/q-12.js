function toggleTheme() {
  const body = document.body;
  const button = document.getElementById("toggleBtn");
  
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    button.textContent = "라이트모드 전환";
  } else {
    button.textContent = "다크모드 전환";
  }
}
