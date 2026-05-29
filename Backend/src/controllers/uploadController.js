const Trip = require("../models/Trip");

const fs = require("fs");

const pdfParse = require("pdf-parse");

const Tesseract = require("tesseract.js");

const { generateItinerary, } = require("../services/aiService");

// EXTRACT TEXT
const extractTextFromFile = async (filePath, fileType) => {
    try {

        // PDF
        if (fileType === "application/pdf") {

            const dataBuffer =
                fs.readFileSync(filePath);

            const pdfData =
                await pdfParse(dataBuffer);

            return pdfData.text;

        }



        // IMAGE OCR
        if (fileType.startsWith("image/")) {

            const result =
                await Tesseract.recognize(filePath);

            return result.data.text;

        }

        return "";

    } catch (error) {
        return "";

    }

};


// UPLOAD TRIP
exports.uploadTrip = async (req, res) => {
    try {

        const files = req.files;
        // VALIDATION
        if (!files || files.length === 0) {

            return res.status(400).json({
                message: "No files uploaded",
            });

        }

        // MAX 5 FILES
        if (files.length > 5) {

            return res.status(400).json({
                message:
                    "Maximum 5 documents allowed",
            });

        }

        // FIND USER TRIP DOCUMENT
        let userTrips = await Trip.findOne({

            user: req.user.id,

        });

        // CREATE IF NOT EXISTS
        if (!userTrips) {

            userTrips = await Trip.create({

                user: req.user.id,

                trips: {},

            });

        }

        // CREATE DOCUMENTS ARRAY
        const documents = [];

        let combinedText = "";


        // PROCESS ALL FILES
        for (const file of files) {

            const extractedText =
                await extractTextFromFile(
                    file.path,
                    file.mimetype
                );



            combinedText +=
                "\n" + extractedText;

            documents.push({

                fileName: file.originalname,

                fileUrl: file.path,

                fileType: file.mimetype,

                extractedText,

            });

        }


        // TEMP AI ITINERARY
        const aiItinerary = `
🌍 AI Generated Travel Itinerary

-----------------------------------

✈ Flight Information:
Your uploaded travel documents were processed successfully.

🏨 Hotel Booking:
Hotel reservation detected and verified.

📅 Suggested Travel Plan:

Day 1:
Arrival and hotel check-in.

Day 2:
Explore local attractions and city tour.

Day 3:
Food exploration and cultural activities.

Day 4:
Shopping and leisure activities.

Day 5:
Return journey preparation and departure.

-----------------------------------

🧳 Travel Tips:
- Carry all travel documents
- Reach airport 2 hours before departure
- Keep digital copies of tickets

Generated Successfully by TRIPAI
`;

        // CREATE DYNAMIC TRIP KEY
        const tripNumber =
            userTrips.trips.size + 1;

        const tripKey =
            `trip${tripNumber}`;

        // SAVE TRIP
        userTrips.trips.set(

            tripKey,

            {

                documents,

                aiItinerary,

                createdAt: new Date(),

            }

        );


        await userTrips.save();

        res.status(201).json({

            message:
                "Trip uploaded successfully",

            tripKey,

            data:
                userTrips.trips.get(tripKey),

        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
        });

    }

};

exports.getHistory = async (req, res) => {

    try {

        const trips = await Trip.findOne({
            user: req.user.id,
        });

        res.json(trips);

    } catch (error) {

        console.log(error);

    }

};