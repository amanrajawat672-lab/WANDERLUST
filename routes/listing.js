const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const isLoggedIn = require("../middleware.js");
const { isOwner } = require("../middleware.js");
const { validateListing } = require("../middleware.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({  storage });
const listingController = require("../controllers/listing.js");



router
.route("/search")
.get(listingController.searchListings);

router
.route("/")
.get(listingController.index)
.post(isLoggedIn, validateListing,upload.single('listing[image]'), wrapAsync(listingController.createListing));

router
.route("/new")
.get(isLoggedIn, listingController.renderNewForm);

router
.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn, isOwner,upload.single('listing[image]'), validateListing, wrapAsync(listingController.updateListing))
.delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));
router
.route("/:id/edit")
.get(isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));


module.exports = router;