const LESSONS = [
  {
    day: 1,
    words: [
      { en: "book", ru: "книга", example: "This book is new." },
      { en: "apple", ru: "яблоко", example: "I eat an apple." },
      { en: "water", ru: "вода", example: "She drinks water." },
      { en: "school", ru: "школа", example: "We go to school." },
      { en: "friend", ru: "друг", example: "He is my friend." }
    ],
    grammar: {
      title: "Глагол to be: am, is, are",
      text: "Используйте am с I, is с he/she/it, are с you/we/they.",
      example: "I am a student. She is happy. They are friends."
    }
  },
  {
    day: 2,
    words: [
      { en: "house", ru: "дом", example: "My house is small." },
      { en: "family", ru: "семья", example: "My family is kind." },
      { en: "morning", ru: "утро", example: "Good morning!" },
      { en: "city", ru: "город", example: "This city is big." },
      { en: "happy", ru: "счастливый", example: "I am happy today." }
    ],
    grammar: {
      title: "Артикли a и an",
      text: "Используйте a перед согласным звуком и an перед гласным звуком.",
      example: "A book. An apple."
    }
  },
  {
    day: 3,
    words: [
      { en: "work", ru: "работать", example: "I work every day." },
      { en: "read", ru: "читать", example: "They read books." },
      { en: "write", ru: "писать", example: "She writes a letter." },
      { en: "listen", ru: "слушать", example: "We listen to music." },
      { en: "speak", ru: "говорить", example: "You speak English." }
    ],
    grammar: {
      title: "Present Simple",
      text: "Для he/she/it добавляйте -s к глаголу.",
      example: "I read. She reads."
    }
  },
  {
    day: 4,
    words: [
      { en: "big", ru: "большой", example: "It is a big room." },
      { en: "small", ru: "маленький", example: "This is a small bag." },
      { en: "fast", ru: "быстрый", example: "The train is fast." },
      { en: "slow", ru: "медленный", example: "The bus is slow." },
      { en: "clean", ru: "чистый", example: "The table is clean." }
    ],
    grammar: {
      title: "Прилагательные",
      text: "В английском прилагательное обычно стоит перед существительным.",
      example: "A clean room. A fast car."
    }
  },
  {
    day: 5,
    words: [
      { en: "today", ru: "сегодня", example: "Today is Monday." },
      { en: "tomorrow", ru: "завтра", example: "See you tomorrow." },
      { en: "always", ru: "всегда", example: "I always drink tea." },
      { en: "often", ru: "часто", example: "We often walk." },
      { en: "never", ru: "никогда", example: "He never sleeps late." }
    ],
    grammar: {
      title: "Наречия частоты",
      text: "Always, often и never обычно ставятся перед смысловым глаголом.",
      example: "I often read. She never drinks coffee."
    }
  }
];

const WEEKLY_TEST = [
  { type: "choice", question: "Перевод слова friend", options: ["друг", "город", "вода"], answer: "друг" },
  { type: "choice", question: "Правильная форма: She ___ happy.", options: ["is", "are", "am"], answer: "is" },
  { type: "text", question: "Вставьте слово: I eat an ___.", answer: "apple" },
  { type: "choice", question: "Перевод слова tomorrow", options: ["завтра", "сегодня", "всегда"], answer: "завтра" },
  { type: "text", question: "Напишите форму: He ___ books. (read)", answer: "reads" }
];
