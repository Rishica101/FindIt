
import mongoose from "mongoose";
import Item from "../models/Item.js";
import Claim from "../models/Claim.js";

// Find meaningful words shared by item titles
const getTitleKeywords = (title = "") => {
  const ignoredWords = new Set([
    "the", "and", "for", "with", "from",
    "this", "that", "was", "are", "has",
    "have", "item", "lost", "found", "my"
  ]);

  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(word => word.length >= 3 && !ignoredWords.has(word));
};

// Get all items and search/filter
export const getItems = async (req, res, next) => {
  try {
    const { search, category, place, date, type } = req.query;

    const filter = {};

    if (category) filter.category = new RegExp(category, "i");
    if (place) filter.place = new RegExp(place, "i");
    if (type) filter.type = type;

    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);

      const end = new Date(date);
      end.setHours(23, 59, 59, 999);

      filter.itemDate = { $gte: start, $lte: end };
    }

    if (search) {
      filter.$text = { $search: search };
    }

    const items = await Item.find(filter)
      .populate("postedBy", "name")
      .sort({ createdAt: -1 });

    res.json({ items });
  } catch (error) {
    next(error);
  }
};

// Get one item
export const getItemById = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id)
      .populate("postedBy", "name email");

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    res.json({ item });
  } catch (error) {
    next(error);
  }
};

// Get possible matches within 7 days
export const getPossibleMatches = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid item ID"
      });
    }

    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    const oppositeType = item.type === "lost" ? "found" : "lost";

    const sevenDays = 7 * 24 * 60 * 60 * 1000;

    const startDate = new Date(
      new Date(item.itemDate).getTime() - sevenDays
    );

    const endDate = new Date(
      new Date(item.itemDate).getTime() + sevenDays
    );

    const candidates = await Item.find({
      type: oppositeType,
      status: "open",
      itemDate: {
        $gte: startDate,
        $lte: endDate
      }
    })
      .populate("postedBy", "name")
      .sort({ createdAt: -1 });

    const originalCategory = item.category.trim().toLowerCase();
    const originalKeywords = new Set(
      getTitleKeywords(item.title)
    );

    const matches = candidates.filter(candidate => {
      const sameCategory =
        candidate.category.trim().toLowerCase() === originalCategory;

      const candidateKeywords = getTitleKeywords(candidate.title);

      const similarTitle = candidateKeywords.some(keyword =>
        originalKeywords.has(keyword)
      );

      return sameCategory && similarTitle;
    });

    res.json({
      message: "Possible matches retrieved successfully",
      count: matches.length,
      matches
    });

  } catch (error) {
    next(error);
  }
};

// Create item
export const createItem = async (req, res, next) => {
  try {
    const {
      title,
      description,
      category,
      place,
      itemDate,
      type,
      photoURL
    } = req.body;

    const item = await Item.create({
      title,
      description,
      category,
      place,
      itemDate,
      type,
      photoURL,
      postedBy: req.user._id
    });

    res.status(201).json({
      message: "Item posted successfully",
      item
    });

  } catch (error) {
    next(error);
  }
};

// Update item
export const updateItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    if (
      item.postedBy.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Not authorized"
      });
    }

    const allowedFields = [
      "title",
      "description",
      "category",
      "place",
      "itemDate",
      "type",
      "photoURL",
      "status"
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        item[field] = req.body[field];
      }
    });

    await item.save();

    res.json({
      message: "Item updated",
      item
    });

  } catch (error) {
    next(error);
  }
};

// Delete item
export const deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    if (
      item.postedBy.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Not authorized"
      });
    }

    await Claim.deleteMany({ item: item._id });
    await item.deleteOne();

    res.json({ message: "Item deleted" });

  } catch (error) {
    next(error);
  }
};
