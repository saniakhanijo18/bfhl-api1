exports.askAI = async (question) => {
  if (!question) return "Unavailable";

  const q = question.toLowerCase().trim();

  if (q.includes("maharashtra")) return "Mumbai";
  if (q.includes("india")) return "Delhi";

  return "Unavailable";
};