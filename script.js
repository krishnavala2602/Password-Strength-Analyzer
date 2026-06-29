function checkPassword() {
  const password = document.getElementById("password").value;
  let score = 0;
  let suggestion = "";

  // Length check
  if (password.length >= 12) score += 2;
  else suggestion += "Make it at least 12 characters long. ";

  // Complexity check
  if (/[A-Z]/.test(password)) score++;
  else suggestion += "Add uppercase letters. ";

  if (/[a-z]/.test(password)) score++;
  else suggestion += "Add lowercase letters. ";

  if (/[0-9]/.test(password)) score++;
  else suggestion += "Include numbers. ";

  if (/[^A-Za-z0-9]/.test(password)) score++;
  else suggestion += "Use special characters (!@#$%). ";

  // Weak dictionary check
  const weakList = ["password", "123456", "qwerty", "letmein"];
  if (weakList.includes(password.toLowerCase())) {
    score = 0;
    suggestion = "This is a very common password. Choose something unique.";
  }

  // Classification
  let strength;
  if (score < 2) strength = "Weak ❌";
  else if (score < 5) strength = "Moderate ⚠️";
  else strength = "Strong ✅";

  document.getElementById("result").innerText = "Strength: " + strength;
  document.getElementById("suggestion").innerText = suggestion;
}
