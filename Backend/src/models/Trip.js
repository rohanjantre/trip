const mongoose = require("mongoose");



const documentSchema = new mongoose.Schema({

    fileName: String,

    fileUrl: String,

    fileType: String,

    extractedText: String,

});



const singleTripSchema = new mongoose.Schema({

    documents: [documentSchema],

    aiItinerary: String,

    createdAt: {
        type: Date,
        default: Date.now,
    },

});



const tripSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },



    trips: {

        type: Map,

        of: singleTripSchema,

        default: {},

    },

}, {
    timestamps: true,
});



module.exports = mongoose.model(
    "Trip",
    tripSchema
);