const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const isLoggedIn = require("../middleware.js");
const { validateReview } = require("../middleware.js");
const { isReviewOwner } = require("../middleware.js");
const ReviewController = require("../controllers/review.js");

router
.route("/:reviewId")
.delete(isLoggedIn, isReviewOwner, wrapAsync(ReviewController.deleteReview));

router
.route("/")
.post(isLoggedIn, validateReview, wrapAsync(ReviewController.createReview));
module.exports = router;