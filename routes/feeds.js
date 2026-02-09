import express from "express";
import { getFeeds, getFeed, addFeeds, updateFeed, deleteFeed } from "../controllers/feedController.js";

const router = express.Router();

router.get("/", getFeeds);

router.get("/:id", getFeed);

router.post("/", addFeeds);

router.put("/:id", updateFeed);

router.delete("/:id", deleteFeed);

export default router;
