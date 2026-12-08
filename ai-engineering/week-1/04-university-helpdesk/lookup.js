import { universityInformation } from "./universityData.js";

// Plain JavaScript lookup, no AI involved. Matching ignores case and
// surrounding spaces, so " Library " finds "library".
export function getUniversityInformation(topic) {
  const wanted = topic.trim().toLowerCase();
  const match = universityInformation.find((item) => item.topic === wanted);

  if (!match) {
    return {
      found: false,
      topic: wanted,
      message: "No university information is recorded for this topic.",
      availableTopics: universityInformation.map((item) => item.topic),
    };
  }
  return { found: true, topic: match.topic, information: match.information };
}
