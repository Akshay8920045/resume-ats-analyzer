const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateSuggestions(resumeText, jobDescription) {

const model = genAI.getGenerativeModel({
model: "gemini-2.0-flash"
});

const prompt = `
You are an ATS resume expert.

Analyze this resume and job description.

Resume:
${resumeText}

Job Description:
${jobDescription}

Give suggestions to improve ATS score.
Mention missing skills.
`;

const result = await model.generateContent(prompt);

const response = await result.response;

return response.text();

}

module.exports = generateSuggestions;