const mongoose = require("mongoose");

const investorProposalSchema = new mongoose.Schema(
{
    investorName:String,
    investmentAmount:Number,
    preferredCategory:String,
    details:String
},
{timestamps:true}
);

module.exports = mongoose.model(
    "InvestorProposal",
    investorProposalSchema
);