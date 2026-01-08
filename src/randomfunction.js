export async function randomWord() {
  const response = await fetch(
    "https://random-words-api.kushcreates.com/api?language=en&category=countries&words=1"
  );

  const data = await response.json();
  return data[0].word;
}
