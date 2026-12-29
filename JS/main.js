document.addEventListener("DOMContentLoaded", () => {
    const secretElement = document.getElementById("secretText");
    if (secretElement) {
        const encoded = "0LDQu9C40YHQsCwg0Y8g0LvRjtCx0LvRjiDRgtC10LHRjw==";
        const decoded = decodeURIComponent(escape(window.atob(encoded)));
        secretElement.textContent = decoded;
    }
});


document.addEventListener("mousemove", (e) => {
  const normX = e.clientX / window.innerWidth - 0.5;
  const normY = e.clientY / window.innerHeight - 0.5;

  const moveRange = 30;

  const moveX = normX * moveRange;
  const moveY = normY * moveRange;

  document.body.style.setProperty("--bg-x", `${moveX.toFixed(1)}px`);
  document.body.style.setProperty("--bg-y", `${moveY.toFixed(1)}px`);
});
