import mongoose from "mongoose";

const CardSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    body: {
      type: String,
      required: true,
    },
    likes: { type: Number, default: 0 },
    views: { type:Number, default: 0 },
  },
  { timestamps: true }
);

const Card = mongoose.model("Card", CardSchema);

export default Card;
