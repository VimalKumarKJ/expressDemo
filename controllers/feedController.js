import { HttpErrors } from "../utils/httpErrors.js";
import { feeds } from "../feeds.js";

//@desc GET all feeds
//@route /api/feeds
const getFeeds = (req, res) => {
  const limit = Number(req.query.limit);

  if (!isNaN(limit) && limit > 0) {
    return res.status(200).json(feeds.slice(0, limit));
  }
  res.status(200).json(feeds);
};

//@desc GET feed
//@route /api/feeds/:id
const getFeed = (req, res, next) => {
  const id = req.params.id;
  const feed = feeds.find((feed) => feed.id === Number(id));
  if (!feed) {
    return next(new HttpErrors(404, "NOT_FOUND", "Feed not found!"));
  }
  res.status(200).json(feed);
};

//@desc POST feed
//@route /api/feeds
const addFeeds = (req, res, next) => {
  const context = req.body.context;
  const id = feeds[feeds.length - 1].id + 1;
  if (!context) {
    return next(new HttpErrors(400, "NOT_FOUND", "Context data not found!"));
  } 
  if (feeds.some((feed) => feed.context.toLowerCase() === context.toLowerCase())) {
    return next(new HttpErrors(400, "DUPLICATE_ENTRY", "Context data already recorded!"));
  }
  feeds.push({ id: id, context: context });
  res.status(201).json(feeds);
};

//@desc PUT Update feed
//@route /api/feeds/:id
const updateFeed = (req, res, next) => {
  const id = req.params.id;
  const { context } = req.body;
  const feed = feeds.find((feed) => feed.id === Number(id));
  if (!feed) {
    return next(new HttpErrors(404, "NOT_FOUND", "Feed not found!"));
  }
  feed.context = context;

  res.status(200).json(feeds);
};

//@desc DELETE feed
//@route /api/feeds/:id
const deleteFeed = (req, res, next) => {
  const id = Number(req.params.id);
  const feed = feeds.find((feed) => feed.id === Number(id));
  if (!feed) {
    return next(new HttpErrors(404, "NOT_FOUND", "Feed not found!"));
  }
  feeds = feeds.filter((f) => f.id !== id);
  res.status(200).json(feeds);
};

export { getFeeds, getFeed, addFeeds, updateFeed, deleteFeed };
