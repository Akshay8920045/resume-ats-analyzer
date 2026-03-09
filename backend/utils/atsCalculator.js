function calculateATS(resumeText, jobDescription) {

  const resumeWords = resumeText.toLowerCase().split(/\W+/);

  const jdWords = jobDescription.toLowerCase().split(/\W+/);

  const resumeSet = new Set(resumeWords);

  let matched = [];

  jdWords.forEach(word => {

    if (resumeSet.has(word)) {
      matched.push(word);
    }

  });

  const score = (matched.length / jdWords.length) * 100;

  return {
    score: Math.round(score),
    matched
  };

}

module.exports = calculateATS;