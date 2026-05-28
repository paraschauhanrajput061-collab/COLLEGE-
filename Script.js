function calculate() {

  let s1 = Number(document.getElementById("s1").value);
  let s2 = Number(document.getElementById("s2").value);
  let s3 = Number(document.getElementById("s3").value);
  let s4 = Number(document.getElementById("s4").value);
  let s5 = Number(document.getElementById("s5").value);

  if (
    document.getElementById("s1").value === "" ||
    document.getElementById("s2").value === "" ||
    document.getElementById("s3").value === "" ||
    document.getElementById("s4").value === "" ||
    document.getElementById("s5").value === ""
  ) {
    alert("⚠️ Please enter marks for all 5 subjects!");
    return;
  }

  let allMarks = [s1, s2, s3, s4, s5];
  for (let i = 0; i < allMarks.length; i++) {
    if (allMarks[i] < 0 || allMarks[i] > 100) {
      alert("⚠️ Marks must be between 0 and 100!");
      return;
    }
  }

  let total = s1 + s2 + s3 + s4 + s5;
  let percentage = (total / 500) * 100;

  let grade, remark, statusText;

  if (percentage >= 90) {
    grade = "A+"; remark = "🌟 Outstanding performance!"; statusText = "PASS";
  } else if (percentage >= 80) {
    grade = "A";  remark = "🎉 Excellent work!";           statusText = "PASS";
  } else if (percentage >= 70) {
    grade = "B+"; remark = "👍 Very good!";                statusText = "PASS";
  } else if (percentage >= 60) {
    grade = "B";  remark = "😊 Good job!";                 statusText = "PASS";
  } else if (percentage >= 50) {
    grade = "C";  remark = "📚 Average. Study more!";      statusText = "PASS";
  } else if (percentage >= 40) {
    grade = "D";  remark = "⚡ Below average. Work harder!"; statusText = "PASS";
  } else {
    grade = "F";  remark = "❌ Failed. Don't give up!";    statusText = "FAIL";
  }

  document.getElementById("total").textContent      = total + " / 500";
  document.getElementById("percentage").textContent = percentage.toFixed(2) + "%";
  document.getElementById("grade").textContent      = grade;
  document.getElementById("status").textContent     = statusText;
  document.getElementById("badge").textContent      = grade;
  document.getElementById("remark").textContent     = remark;

  let statusEl = document.getElementById("status");
  statusEl.style.color = statusText === "PASS" ? "#34d399" : "#f87171";

  document.getElementById("result").style.display = "block";
  document.getElementById("result").scrollIntoView({ behavior: "smooth" });
}

function reset() {
  document.getElementById("s1").value = "";
  document.getElementById("s2").value = "";
  document.getElementById("s3").value = "";
  document.getElementById("s4").value = "";
  document.getElementById("s5").value = "";
  document.getElementById("result").style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
}