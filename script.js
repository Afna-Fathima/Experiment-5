// Navigation (switch sections)
function showSection(index) {
  let sections = document.querySelectorAll("section");
  let tabs = document.querySelectorAll(".tab-btn");
  sections.forEach((s, i) => {
    s.classList.toggle("active", i === index);
    tabs[i].classList.toggle("active", i === index);
  });
}

// My Listening Stats
function calculateTime() {
  let episodes = parseInt(document.getElementById("episodes").value);
  let duration = parseInt(document.getElementById("duration").value);
  if (!isNaN(episodes) && !isNaN(duration)) {
    let totalMinutes = episodes * duration;
    let hours = (totalMinutes / 60).toFixed(2);
    document.getElementById("result1").innerHTML =
      `Total Time: ${hours} hours (${totalMinutes} minutes)`;
  } else {
    document.getElementById("result1").innerHTML = "⚠️ Enter valid numbers";
  }
}

// Listening Lifestyle
function checkStatus() {
  let minutes = parseInt(document.getElementById("minutes").value);
  let result = "";
  if (isNaN(minutes)) result = "⚠️ Enter valid input!";
  else if (minutes < 30) result = "🎧 Light Listener (<30 min/day)";
  else if (minutes < 90) result = "🎶 Moderate Listener (30–90 min/day)";
  else result = "🔥 Heavy Listener (90+ min/day)";
  document.getElementById("result2").innerHTML = result;
}

// Language Selector
function showLang() {
  let lang = document.getElementById("language").value;
  document.getElementById("result3").innerHTML =
    lang ? `🎧 You selected <b>${lang}</b> podcasts!` : "";
}

// Subscription Bill
function calculateBill() {
  let plan = parseInt(document.getElementById("plan").value);
  let months = parseInt(document.getElementById("months").value) || 1;
  let total = plan * months;
  document.getElementById("result4").innerHTML =
    `💰 Total Subscription Bill: ₹${total}`;
}

// Studio EMI
function calculateEMI() {
  let P = parseFloat(document.getElementById("loan").value);
  let annualRate = parseFloat(document.getElementById("rate").value);
  let years = parseInt(document.getElementById("years").value);
  if (isNaN(P) || isNaN(annualRate) || isNaN(years)) {
    document.getElementById("result5").innerHTML = "⚠️ Enter valid inputs!";
    return;
  }
  let R = annualRate / 12 / 100;
  let N = years * 12;
  let EMI = (P * R * Math.pow(1+R, N)) / (Math.pow(1+R, N)-1);
  document.getElementById("result5").innerHTML =
    `📌 Monthly EMI: ₹${EMI.toFixed(2)}`;
}
