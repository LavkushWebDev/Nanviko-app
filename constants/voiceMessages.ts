import { Pair, Topic } from "@/types";

export const messages = {
  hello: {
    en: "Hello little star! Welcome to Nanviko. Let's learn something new today!",
    hi: "नमस्ते नन्हे दोस्त! नैनविको में आपका स्वागत है। चलो आज कुछ नया सीखें!",
  },
  learn: { en: "Pick a topic to explore!", hi: "सीखने के लिए कोई विषय चुनो!" },
  games: { en: "Pick a game. Let's play!", hi: "कोई खेल चुनो। चलो खेलें!" },
  memory: {
    en: "Turn over two cards. Find all the pairs!",
    hi: "दो पत्ते खोलो और जोड़े खोजो।",
  },
  paint: {
    en: "Pick a color and draw with your finger.",
    hi: "एक रंग चुनो और उँगली से चित्र बनाओ।",
  },
  quiz: { en: "Tap your answer.", hi: "सही जवाब चुनो।" },
  correct: { en: "Wonderful! You got it!", hi: "शाबाश! बिल्कुल सही!" },
  retry: {
    en: "Take another look. You can do it!",
    hi: "एक बार फिर देखो। तुम कर सकते हो!",
  },
  finish: {
    en: "Great effort! You finished the round!",
    hi: "बहुत खूब! तुमने खेल पूरा कर लिया!",
  },
  star: {
    en: "Well done! You earned a star!",
    hi: "शाबाश! तुम्हें एक सितारा मिला!",
  },
  rewards: { en: "Look at your star collection!", hi: "अपने सितारे देखो!" },
  practice: { en: "Listen, then say it with me.", hi: "सुनो, फिर मेरे साथ बोलो।" },
} satisfies Record<string, Pair>;

export function topicMessage(topic: Topic): Pair {
  const name = topic.id === "abc" ? "the alphabet" : topic.en;
  return {
    en: "Let's explore " + name + "! Pick a card.",
    hi: topic.hi + " सीखें! एक कार्ड चुनो।",
  };
}
