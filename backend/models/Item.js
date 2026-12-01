import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  place: {
    type: String,
    required: true
  },

  itemDate: {
    type: Date,
    required: true
  },

  type: {
    type: String,
    enum: ["lost", "found"],
    required: true
  },

  photoURL: {
    type: String,
    default: ""
  },

  status: {
    type: String,
    enum: ["open", "claimed", "closed"],
    default: "open"
  },

  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }

}, { timestamps: true });

// Indexes for searching and filtering
itemSchema.index({ category: 1, place: 1, itemDate: -1 });
itemSchema.index({ title: "text", description: "text" });

const Item = mongoose.model("Item", itemSchema);

export default Item;
