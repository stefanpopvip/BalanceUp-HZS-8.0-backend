async function getMotivationalQuote() {
  const response = await fetch("https://zenquotes.io/api/random");

  if (!response.ok) {
    throw new Error("External API request failed");
  }

  const data = await response.json();

  return {
    quote: data[0].q,
    author: data[0].a
  };
}

module.exports = { getMotivationalQuote };
