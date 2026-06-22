import mongoose from "mongoose";

const citySchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: true,
    },

    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
      required: true,
    },

    zipCodes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("city", citySchema);