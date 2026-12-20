const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");


const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}



const initDB = async () => {
    await Listing.deleteMany({});

    const seededData = initData.map((obj) => ({ ...obj,owner: '6a9a8eccdcbe4293523a2001' }));
    await Listing.insertMany(seededData);
    console.log("data was initialized");
};

initDB();