const form = document.getElementById("predictionForm");
const result = document.getElementById("result");
const historyBody = document.getElementById("historyBody");
const history = [];

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("student_name").value.trim();
  const study = Number(document.getElementById("study_hours").value);
  const attendance = Number(document.getElementById("attendance").value);
  const previous = Number(document.getElementById("previous_score").value);
  const sleep = Number(document.getElementById("sleep_hours").value);

  if (!name || study < 0 || study > 24 || attendance < 0 || attendance > 100 ||
      previous < 0 || previous > 100 || sleep < 0 || sleep > 24) {
    result.className = "result-box error";
    result.innerHTML = "<h3>⚠️ Check your details</h3><p>Please enter valid values in all fields.</p>";
    return;
  }

  // Demo scoring formula only; this is not a trained machine-learning model.
  const score = Math.min(100, Math.round((
    (study / 10) * 25 +
    (attendance / 100) * 30 +
    (previous / 100) * 35 +
    (sleep / 10) * 10
  ) * 100) / 100);

  let performance;
  if (score >= 75) performance = "High Performance";
  else if (score >= 50) performance = "Average Performance";
  else performance = "Needs Improvement";

  result.className = "result-box success";
  result.innerHTML = `
    <div class="result-icon">🏆</div>
    <h3>${performance}</h3>
    <p>Student: <strong>${escapeHTML(name)}</strong></p>
    <p>Predicted Score: <strong>${score}%</strong></p>
    <p>Keep working towards your academic goals!</p>
  `;

  history.unshift({name, study, attendance, score, performance});
  renderHistory();
});

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));
}

function renderHistory() {
  historyBody.innerHTML = "";
  if (history.length === 0) {
    historyBody.innerHTML = '<tr><td colspan="5" class="empty">No predictions yet.</td></tr>';
    return;
  }
  history.forEach(item => {
    const row = document.createElement("tr");
    [item.name, item.study, item.attendance + "%", item.score + "%", item.performance]
      .forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
    historyBody.appendChild(row);
  });
}

document.getElementById("clearHistory").addEventListener("click", function() {
  history.length = 0;
  renderHistory();
});
