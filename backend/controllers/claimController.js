import Claim from "../models/Claim.js";
import Item from "../models/Item.js";

// Submit a claim
export const createClaim = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.itemId);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (item.postedBy.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: "You cannot claim your own item"
      });
    }

    if (item.status !== "open") {
      return res.status(400).json({
        message: "Item is not available"
      });
    }

    const existing = await Claim.findOne({
      item: item._id,
      claimant: req.user._id
    });

    if (existing) {
      return res.status(400).json({
        message: "You already submitted a claim"
      });
    }

    const claim = await Claim.create({
      item: item._id,
      claimant: req.user._id,
      message: req.body.message || ""
    });

    res.status(201).json({
      message: "Claim submitted successfully",
      claim
    });

  } catch (error) {
    next(error);
  }
};

// See claims submitted by logged-in user
export const getMyClaims = async (req, res, next) => {
  try {
    const claims = await Claim.find({
      claimant: req.user._id
    }).populate("item");

    res.json({ claims });

  } catch (error) {
    next(error);
  }
};

// See claims received on your posts
export const getClaimsForMyItems = async (req, res, next) => {
  try {
    const myItems = await Item.find({
      postedBy: req.user._id
    }).select("_id");

    const claims = await Claim.find({
      item: { $in: myItems.map(item => item._id) }
    })
      .populate("item")
      .populate("claimant", "name email");

    res.json({ claims });

  } catch (error) {
    next(error);
  }
};

// Approve or reject a claim
export const updateClaimStatus = async (req, res, next) => {
  try {
    const claim = await Claim.findById(req.params.id)
      .populate("item");

    if (!claim) {
      return res.status(404).json({
        message: "Claim not found"
      });
    }

    const isOwner =
      claim.item.postedBy.toString() === req.user._id.toString();

    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({
        message: "Not authorized"
      });
    }

    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid claim status"
      });
    }

    claim.status = status;
    await claim.save();

    if (status === "approved") {
      await Item.findByIdAndUpdate(
        claim.item._id,
        { status: "claimed" }
      );

      await Claim.updateMany(
        {
          item: claim.item._id,
          _id: { $ne: claim._id },
          status: "pending"
        },
        { status: "rejected" }
      );
    }

    res.json({
      message: `Claim ${status}`,
      claim
    });

  } catch (error) {
    next(error);
  }
};
