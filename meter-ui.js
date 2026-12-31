
export function updateMeter(result) {
  const percent = document.getElementById("percent");
  const status = document.getElementById("status");
  const skips = document.getElementById("skips");
  const needed = document.getElementById("needed");
  const arc = document.getElementById("arc");
  const gaugeText = document.getElementById("gaugeText");

  if (!result) return;

  const value = result.percent;
  const safeValue = Math.max(0, Math.min(100, value));

  percent.textContent = value + "%";
  gaugeText.textContent = value + "%";

  status.textContent =
    result.status === "safe" ? "Safe attendance" :
    result.status === "edge" ? "Edge attendance" :
    "Below target";

  skips.textContent = "Safe skips: " + result.skips;
  needed.textContent = "Recovery classes: " + result.needed;

  const circumference = 2 * Math.PI * 48;

  arc.style.strokeDasharray = circumference;
  arc.style.strokeDashoffset =
    circumference * (1 - safeValue / 100);

  arc.style.stroke =
    result.status === "below" ? "#DC2626" :
    result.status === "edge" ? "#B45309" :
    "#059669";
}
