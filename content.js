console.log("AccessHero content script loaded ✅");

function injectAxe(callback) {
  if (window.axe) {
    console.log("axe-core ready ✅");
    callback();
    return;
  }

  const script = document.createElement("script");
  script.src = chrome.runtime.getURL("axe.min.js");
  script.onload = () => {
    console.log("axe-core injected ✅");
    callback();
  };
  document.head.appendChild(script);
}

function calculateGrade(violations) {
  const count = violations.length;
  if (count === 0) return "A";
  if (count < 5) return "B";
  if (count < 15) return "C";
  if (count < 30) return "D";
  return "F";
}

function showBadge(grade) {
  const badge = document.createElement("div");
  badge.textContent = grade; // ✅ always use grade, no more "HAS"
  badge.style.position = "fixed";
  badge.style.bottom = "20px";
  badge.style.right = "20px";
  badge.style.zIndex = "999999";
  badge.style.background = "#000";
  badge.style.color = "#fff";
  badge.style.fontSize = "20px";
  badge.style.fontWeight = "bold";
  badge.style.padding = "10px 15px";
  badge.style.borderRadius = "50%";
  badge.style.boxShadow = "0 0 5px rgba(0,0,0,0.3)";
  document.body.appendChild(badge);
}

injectAxe(() => {
  if (!window.axe) {
    console.error("axe-core still not loaded ❌");
    return;
  }

  axe.run(document, {}, (err, results) => {
    if (err) {
      console.error("axe-core scan failed:", err);
      return;
    }
    console.log("axe-core results ✅", results);
    const grade = calculateGrade(results.violations);
    console.log("Calculated Grade:", grade);
    showBadge(grade);
  });
});

