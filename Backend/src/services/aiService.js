const {
    GoogleGenerativeAI,
} = require("@google/generative-ai");

const genAI =
    new GoogleGenerativeAI(
        process.env.GEMINI_API_KEY
    );

const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
});


const generateItinerary = async (extractedText) => {
    try {
        const prompt = `
You are an AI travel planner.

Based on the travel booking details below,
generate a professional travel itinerary.

Include:

- Destination
- Travel dates
- Flight details
- Hotel details
- Day-by-day plan
- Recommendations
- Important notes

Travel Booking Information:

${extractedText}`;

        const result = await model.generateContent(
            prompt
        );

        const response = result.response.text();

        return response;

    } catch (error) {
        return "Failed to generate itinerary";

    }

};

module.exports = {
    generateItinerary,
};