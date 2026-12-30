const textInput = document.getElementById("text-input");

const wordCount = document.getElementById("word-count");
const characterCount = document.getElementById("character-count");
const noSpaceCount = document.getElementById("no-space-count");
const lineCount = document.getElementById("line-count");

const clearButton = document.getElementById("clear-button");

// Calculate text statistics
function calculateStats(text) {
  const characters = Array.from(text);

  const words = text.match(/\S+/gu) || [];

  const charactersWithoutSpaces = characters.filter(
    character => !/\s/u.test(character)
  );

  const lines = text
    ? text.split(/\r\n|\r|\n/).length
    : 0;

  return {
    words: words.length,
    characters: characters.length,
    charactersWithoutSpaces: charactersWithoutSpaces.length,
    lines
  };
}

// Display statistics
function updateCount() {
  const stats = calculateStats(textInput.value);

  wordCount.textContent = stats.words;
  characterCount.textContent = stats.characters;
  noSpaceCount.textContent = stats.charactersWithoutSpaces;
  lineCount.textContent = stats.lines;
}

// Update while typing
textInput.addEventListener("input", updateCount);

// Clear text
clearButton.addEventListener("click", () => {
  textInput.value = "";
  updateCount();
  textInput.focus();
});
