const { getMotivationalQuote } = require("../services/externalApiService");

exports.getDailyQuote = async (req, res) => {
  try {
    const quote = await getMotivationalQuote();
    res.json(quote);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch external API data" });
  }
};
