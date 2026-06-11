const mongoose = require("mongoose");

const businessProposalSchema = new mongoose.Schema(
{
    title:String,
    category:String,
    description:String,
    investmentNeeded:Number,
    contactDetails:String,
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
},
{timestamps:true}
);

module.exports = mongoose.model(
    "BusinessProposal",
    businessProposalSchema
);