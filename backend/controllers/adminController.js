import User from "../models/User.js";
import Item from "../models/Item.js";
import Claim from "../models/Claim.js";

// Admin dashboard statistics
export const getAdminSummary = async (req, res, next) => {
  try {
    const users = await User.countDocuments();
    const items = await Item.countDocuments();
    const claims = await Claim.countDocuments();

    // MongoDB aggregation pipeline
    const postsByType = await Item.aggregate([
      {
        $group: {
          _id: "$type",
          total: { $sum: 1 }
        }
      }
    ]);

    const recentItems = await Item.find()
      .populate("postedBy", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      summary: { users, items, claims, postsByType },
      recentItems
    });

  } catch (error) {
    next(error);
  }
};

// Get all users
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");
    res.json({ users });
  } catch (error) {
    next(error);
  }
};

// Delete user
export const deleteUser = async (req, res, next) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({
        message: "You cannot delete your own account"
      });
    }

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const userItems = await Item.find({
      postedBy: user._id
    }).select("_id");

    await Claim.deleteMany({
      $or: [
        { claimant: user._id },
        { item: { $in: userItems.map(item => item._id) } }
      ]
    });

    await Item.deleteMany({ postedBy: user._id });

    res.json({ message: "User deleted successfully" });

  } catch (error) {
    next(error);
  }
};

// Admin removes fake posts
export const adminDeleteItem = async (req, res, next) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    await Claim.deleteMany({ item: item._id });

    res.json({ message: "Post removed successfully" });

  } catch (error) {
    next(error);
  }
};
