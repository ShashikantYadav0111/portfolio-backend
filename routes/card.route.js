import { Router } from "express";
import {
  addCardController,
  deleteCardController,
  getAllCardController,
  updateCardContainer,
} from "../controllers/card.controller.js";
const router = Router();

router.post("/", addCardController);
router.get("/", getAllCardController);
router.put("/", updateCardContainer);
router.delete("/:cardId", deleteCardController);

export default router;
