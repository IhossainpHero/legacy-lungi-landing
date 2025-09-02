import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: false },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  orderDate: { type: Date, default: Date.now },
  orderItems: { type: Object, required: true },
});

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
