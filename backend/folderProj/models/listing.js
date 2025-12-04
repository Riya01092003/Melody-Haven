const mongoose= require("mongoose");
const Schema= mongoose.Schema;

const listingSchema= new Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    image:{
        type:String,
        default:"https://i1.sndcdn.com/artworks-9wx3iJCtqvGn6H84-yaTpEA-t500x500.jpg",
        set:(v)=> v===""? "https://i1.sndcdn.com/artworks-9wx3iJCtqvGn6H84-yaTpEA-t500x500.jpg": v,
    },
    songImg:{
        type:String,
        default:"https://unsplash.com/photos/blue-lemon-sliced-into-two-halves-5E5N49RWtbA",
        set:(v)=> v===""? "https://unsplash.com/photos/blue-lemon-sliced-into-two-halves-5E5N49RWtbA": v,
    },
    anchor:{
        type:String,
        default:"https://www.youtube.com/watch?v=y2fgw1Oqz28",
        set:(v)=> v===""? "https://www.youtube.com/watch?v=y2fgw1Oqz28": v,
   
    },
    file:String,
    Premium:Number,
    film:String,
    song:String,
    singer:String,
    director:String,
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports=Listing;
