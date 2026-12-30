const textInput = document.getElementById("text-input");

const wordCount = document.getElementById("word-count");
const characterCount = document.getElementById("character-count");
const noSpaceCount = document.getElementById("no-space-count");
const lineCount = document.getElementById("line-count");

const clearButton = document.getElementById("clear-button");

function updateCount() {
  const text = textInput.value;

  // Count characters
  characterCount.textContent = text.length;

  // Count characters without whitespace
  noSpaceCount.textContent = text.replace(/\s/g, "").length;

  // Count words
  const trimmedText = text.trim();

  const words = trimmedText
    ? trimmedText.split(/\s+/)
    : [];

  wordCount.textContent = words.length;

  // Count lines
  const lines = text
    ? text.split(/\r\n|\r|\n/)
    : [];

  lineCount.textContent = lines.length;
}

// Update statistics while typing
textInput.addEventListener("input", updateCount);

// Clear all text
clearButton.addEventListener("click", () => {
  textInput.value = "";
  updateCount();
  textInput.focus();
});
