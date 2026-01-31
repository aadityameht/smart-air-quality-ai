document.getElementById("classifyBtn").addEventListener("click", classifyAir);

function classifyAir() {
  const data = {
    co2: document.getElementById("co2").value,
    no2: document.getElementById("no2").value,
    so2: document.getElementById("so2").value,
    o3: document.getElementById("o3").value,
    pm25: document.getElementById("pm25").value
  };

  fetch("/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => res.json())
  .then(result => {
    const box = document.getElementById("result");
    const quality = document.getElementById("quality");
    const score = document.getElementById("score");

    box.className = "result";
    box.classList.remove("hidden");

    quality.innerText = result.air_quality;
    score.innerText = "Score: " + result.score;

    if (result.air_quality === "Good") box.classList.add("good");
    else if (result.air_quality === "Moderate") box.classList.add("moderate");
    else box.classList.add("poor");
  })
  .catch(() => alert("Backend error"));
}