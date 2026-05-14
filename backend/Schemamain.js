import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },

    slug: {
      type: String,
      unique: true,
    },

    price: {
      type: Number,
      required: true,
      min: [1, "Price must be at least 1"],
    },

    description: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
      validate: {
        validator: function (v) {
          return /^https?:\/\/.+/i.test(v);
        },
        message: "Please enter valid image URL",
      },
    },

    DiscountedPrice: {
      type: Number,
      required: true,
      min: [0, "Discount cannot be negative"],

      validate: {
        validator: function (v) {
          return v <= this.price;
        },
        message: "Discount must be between 0 and price",
      },
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "category",
      required: true,
    },
  },
  { timestamps: true },
);


productSchema.pre("save", function () {

  this.slug = this.name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  
});

export const Product = mongoose.model("product", productSchema);
