const Feed = require("../models/Feed");

const getFeeds = async (req, res) => {
  try {
    const feeds = await Feed.find().sort({ createdAt: -1 });

    res.status(200).json(feeds);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch feeds",
      error: error.message
    });
  }
};

const createFeed = async (req, res) => {
  try {
    const { title, message } = req.body;

    if (!title || !message) {
      return res.status(400).json({
        message: "Title and message are required"
      });
    }

    const newFeed = await Feed.create({
      title,
      message
    });

    req.io.emit("newFeed", newFeed);

    res.status(201).json(newFeed);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create feed",
      error: error.message
    });
  }
};

module.exports = {
  getFeeds,
  createFeed
};