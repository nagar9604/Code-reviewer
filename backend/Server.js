const express=require('express');
const cors=require('cors')
const dotenv = require('dotenv')
const {GoogleGenerativeAI}=require('@google/generative-ai');

dotenv.config();
const app=express();

const PORT = process.env.PORT || 5000;
// Middleware
app.use(cors()); // Allows frontend to make requests
app.use(express.json()); // Parses JSON bodies
// Initialize Google Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Define the API endpoint for code review
app.post('/api/review-code', async (req, res) => {
const { code } = req.body;
if (!code) {
return res.status(400).json({ error: 'Code snippet is required.' });
}
try {
const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
const prompt = `Review the following code snippet for readability, best practices, and potential
bugs. Provide constructive feedback in a clear, concise format. If possible, suggest improved code.
Code:
\`\`\`
${code}
\`\`\`
`;
const result = await model.generateContent(prompt);
const response = await result.response;
const text = response.text();
// Send the AI's response back to the frontend
res.json({ review: text });
} catch (error) {
console.error('Error calling Gemini API:', error);
res.status(500).json({ error: 'Failed to get code review from AI.' });
}
});
// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    });