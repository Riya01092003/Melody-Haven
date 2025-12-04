const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 8080;
const Listing = require("./models/listing.js");
const path = require("path");
const ejsMate = require("ejs-mate");


const methodOverride = require("method-override");

main().then(() => {
    console.log("connected to db");
}).catch(err => {
    console.log(err);
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wildAnimal");
}
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ exteneded: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

app.get("/", (req, res) => {
    res.render("listings/front.ejs");
});
app.get("/listings", async (req, res) => {
    const allList = await Listing.find({});

    res.render("listings/index.ejs", { allList });
});
//new ROUTE
app.get("/listings/new", (req, res) => {
    res.render("listings/new.ejs");
});

//SHOW route
app.get("/listings/:id", async (req, res) => {
    let { id } = req.params;
    const list = await Listing.findById(id);
    res.render("listings/show.ejs", { list });
})

//create route

app.post("/listings", async (req, res) => {

    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("listings");

});

//Edit
app.get("/listings/:id/edit", async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing });
});

//UPdate route
app.put("/listings/:id", async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    res.redirect("/listings");
})


//DELETE route
app.delete("/listings/:id/delete", async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
})

app.listen(port, () => {
    console.log(`server is listening port ${port}`);
});