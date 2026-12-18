import express from "express";
import { protectRoute } from "../middleware/protectRoute.js";
import {
  getLeetCodeProblemBySlug,
  getLeetCodeProblems,
} from "../controller/problemController.js";

const router = express.Router();

router.get("/", protectRoute, getLeetCodeProblems);
router.get("/:slug", protectRoute, getLeetCodeProblemBySlug);

export default router;