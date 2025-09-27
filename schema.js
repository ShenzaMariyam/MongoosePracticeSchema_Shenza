const mongoose =require("mongoose");

const reviewSchema =new.mongoose.Schema({
    reviewerName:{
        type: String,
        required: true,
        trim:true
    },
    
    rating:{
        type:Number,
        required:true,
        min:1,
        max:1

    },
    comment:{
        type:String,
        trim:true

    },
    createdAt:{
        type:Date,
        default:Date.now

    },
    product:{
        type:mongoose.Schema.Types.objectId,
        ref:"Product",
        required:true
    }

});
const productSchema = new.mongoose.Schema({
    name:{
        type: String,
        required:true,

    },
    category:{
        type:String,
        required:true,
        enum:["electronics", "fashion", "home", "books"]
    },
    price:{
        type:Number,
        required:true,
        min:1
    },
    inStock:{
        type:Boolean,
        default:true
    },
    releaseDate:{
        type:Date
    },

        reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Review" // references Review documents
    }
  ]

    
});
const Review=mongoose.model("Review",reviewSchema);
const Product=mongoose.model("Product",productSchema);

module.exports={Product,Review};