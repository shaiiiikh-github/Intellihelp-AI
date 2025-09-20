export const getAiResponse = (message) => {
  return new Promise((resolve) => {
    const lowerCaseMessage = message.toLowerCase();
    let response = "I'm sorry, I don't have information about that. Could you try rephrasing your question?";

    if (lowerCaseMessage.includes("quality form")) {
      response = "To submit the QF-03 Quality Form, please follow these steps:\n1. Download the template from the 'Documents' portal.\n2. Fill in all required fields.\n3. Get approval from your department head.\n4. Upload the signed form to the 'Submissions' folder.";
    } else if (lowerCaseMessage.includes("error") && lowerCaseMessage.includes("machine")) {
      response = "I can help with that. What is the exact error code shown on the machine's display?";
    } else if (lowerCaseMessage.includes("report") && (lowerCaseMessage.includes("easier") || lowerCaseMessage.includes("rewrite"))) {
      response = "Of course. Please paste the text of the report, and I will simplify the language and format it for clarity.";
    } else if (lowerCaseMessage.includes("warranty policy")) {
      response = "Our standard warranty policy for Model X is 24 months for parts and labor. Extended warranties can be purchased within 30 days of the original purchase date.";
    }

    setTimeout(() => {
      resolve({ text: response });
    }, 1200);
  });
};