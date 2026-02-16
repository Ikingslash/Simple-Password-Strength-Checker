// Prompt the user to enter their Password
let passwordChecker = prompt(
  "Please enter your Password\nMust be at least 8 characters long,\nContain at least one uppercase letter, and one number. and a special character.",
);
// Password validation checks
// Check password length
if (passwordChecker.length < 8) {
  alert("Password must be at least 8 characters long.");
  // Check for uppercase letter, number, and special character
} else if (!/[A-Z]/.test(passwordChecker)) {
  alert("Password must contain at least one uppercase letter.");
} else if (!/[0-9]/.test(passwordChecker)) {
  alert("Password must contain at least one number.");
} else if (!/[!@#$%^&*(),.?":{}|<>]/.test(passwordChecker)) {
  alert("Password must contain at least one special character.");
} else {
  alert("Password is valid.");
}
