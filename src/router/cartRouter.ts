import express from "express";
import {
  addToCart,
  clearCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../controller/cartController.js";
import { authMiddleware } from "../middleware/middleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";
const router = express.Router();

router.post("/", authMiddleware("USER"), asyncHandler(addToCart));
router.get("/", authMiddleware("USER"), asyncHandler(getCart));
router.patch(
  "/:productId",
  authMiddleware("USER"),
  asyncHandler(updateCartItem),
);
router.delete(
  "/:productId",
  authMiddleware("USER"),
  asyncHandler(removeCartItem),
);
router.delete("/", authMiddleware("USER"), asyncHandler(clearCart));

export default router;
