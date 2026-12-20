const Listing = require("../models/listing.js");
module.exports.index=async (req, res) => {
    const allListings = await Listing.find({}).populate("owner");
    res.render("listings/index", { allListings });
};
module.exports.renderNewForm=(req, res) => {
    res.render("listings/new");
};
module.exports.showListing=async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate({
        path: "reviews",
        populate: { path: "author" }
    }).populate("owner");
    if (!listing) {
        req.flash("error", "Cannot find that listing!");
        return res.redirect("/listings");
    }
    res.render("listings/show", { listing });
};
module.exports.createListing=async (req, res) => {
    let url=req.file ? req.file.path : "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";
    let filename=req.file ? req.file.filename : "listingimage";
    req.body.listing.image={filename,url};
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    await newListing.save();
    req.flash("success", "Successfully made a new listing!");
    res.redirect("/listings");
};
module.exports.renderEditForm=async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Cannot find that listing!");
        return res.redirect("/listings");

}
let originalImageUrl = listing.image.url;
originalImageUrl = originalImageUrl.replace("/upload","/upload/w_300,h_200,c_fill,g_auto/");
    res.render("listings/edit", { listing, originalImageUrl });
};
module.exports.deleteListing=async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Successfully deleted a listing!");
    res.redirect("/listings");
};
module.exports.updateListing=async (req, res) => {
    const { id } = req.params;
    const updatedListing = await Listing.findByIdAndUpdate(id, req.body.listing, { new: true });
    let url=req.file ? req.file.path : updatedListing.image.url;
    let filename=req.file ? req.file.filename : updatedListing.image.filename;
    updatedListing.image={filename,url};
    await updatedListing.save();
    req.flash("success", "Successfully updated a listing!");
    res.redirect(`/listings/${updatedListing._id}`);
};
module.exports.searchListings=async (req, res) => {
    const title = req.query.title;
    const listings = await Listing.find({ title: { $regex: title, $options: "i" } }).populate("owner");
    res.render("listings/index", { allListings: listings });
} ;  