const extractText = require("../utils/extractText");
const calculateATS = require("../utils/atsCalculator");
const generateSuggestions = require("../ai/aiSuggestions");

exports.analyzeResume = async (req,res)=>{

try{

const filePath = req.file.path;

const jobDescription = req.body.jd;

const resumeText = await extractText(filePath);

const result = calculateATS(resumeText, jobDescription);

const aiTips = await generateSuggestions(resumeText, jobDescription);

res.json({
atsScore: result.score,
matchedKeywords: result.matched,
aiSuggestions: aiTips
});

}
catch(error){

console.error("Backend Error:", error);

res.status(500).json({
error: error.message
});

}

};