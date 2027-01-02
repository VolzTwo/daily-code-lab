const textInput = document.getElementById("text-input");

const wordCount = document.getElementById("word-count");
const characterCount = document.getElementById("character-count");
const noSpaceCount = document.getElementById("no-space-count");
const sentenceCount = document.getElementById("sentence-count");
const paragraphCount = document.getElementById("paragraph-count");
const lineCount = document.getElementById("line-count");

const clearButton = document.getElementById("clear-button");

// Calculate text statistics
function calculateStats(text) {
  // Count words
  const words = text.match(/\S+/gu) || [];

  // Count characters
  const characters = Array.from(text);

  // Count characters without whitespace
  const charactersWithoutSpaces = characters.filter(
    character => !/\s/u.test(character)
  );

  // Count sentences
  const sentences = text
    .trim()
    .match(/[^.!?]+[.!?]+|[^.!?]+$/gu) || [];

  // Count paragraphs
  const paragraphs = text
    .trim()
    .split(/\r?\n\s*\r?\n+/)
    .filter(paragraph => paragraph.trim().length > 0);

  // Count lines
  const lines = text.length > 0
    ? text.split(/\r\n|\r|\n/).length
    : 0;

  return {
    words: words.length,
    characters: characters.length,
    charactersWithoutSpaces: charactersWithoutSpaces.length,
    sentences: sentences.length,
    paragraphs: paragraphs.length,
    lines
  };
}

// Display statistics
function updateCount() {
  const stats = calculateStats(textInput.value);

  wordCount.textContent = stats.words;
  characterCount.textContent = stats.characters;

  noSpaceCount.textContent =
    stats.charactersWithoutSpaces;

  sentenceCount.textContent = stats.sentences;
  paragraphCount.textContent = stats.paragraphs;
  lineCount.textContent = stats.lines;
}

// Update statistics while typing
textInput.addEventListener("input", updateCount);

// Clear text
clearButton.addEventListener("click", () => {
  textInput.value = "";

  updateCount();

  textInput.focus();
});

// Initialize statistics
updateCount();
