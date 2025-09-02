import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  image1: { type: String, required: true },
  image2: { type: String, required: false },
  price: { type: Number, required: true },
});

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);
