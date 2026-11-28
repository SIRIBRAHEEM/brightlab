export const SUBJECTS = [
  { id: "physics", name: "Physics", color: "#4EA8DE", blurb: "Motion, forces, energy and light" },
  { id: "chemistry", name: "Chemistry", color: "#E4572E", blurb: "Atoms, reactions and everyday materials" },
  { id: "biology", name: "Biology", color: "#2EC4B6", blurb: "Cells, bodies, plants and ecosystems" },
  { id: "maths", name: "Maths", color: "#FFD23F", blurb: "Numbers, shapes, patterns and chance" },
  { id: "computing", name: "Computing", color: "#7B5EA7", blurb: "Code, data and how computers think" },
  { id: "earth", name: "Earth and Space", color: "#1E2A4A", blurb: "Our planet, weather and the solar system" },
];

export const CONCEPTS = [
  {
    id: "gravity",
    subject: "physics",
    title: "Gravity",
    level: "Beginner",
    minutes: 4,
    summary: "Gravity is the pull that objects with mass have on each other. Earth is so massive that its pull keeps your feet on the ground and the Moon in orbit.",
    example: "Drop a stone and a feather in a vacuum and they land together. In air, the feather floats because air resistance, not weaker gravity, slows it down.",
    keyFact: "On Earth, gravity accelerates falling objects by about 9.8 metres per second every second.",
    tryIt: "Drop a book and a sheet of paper side by side. Then put the paper flat on top of the book and drop again. Notice what changes.",
  },
  {
    id: "electric-circuits",
    subject: "physics",
    title: "Electric Circuits",
    level: "Beginner",
    minutes: 5,
    summary: "A circuit is a closed loop that lets electric charge flow. A battery pushes the charge, wires carry it, and a bulb or motor turns the energy into light or movement.",
    example: "A torch works only when the switch closes the loop. Open the switch and the path breaks, so the bulb goes off at once.",
    keyFact: "Voltage is the push, current is the flow, and resistance is how much the circuit slows the flow down.",
    tryIt: "Draw a battery, a switch and two bulbs in a single loop. Predict what happens if one bulb is removed, then check with a circuit simulator.",
  },
  {
    id: "atoms",
    subject: "chemistry",
    title: "Atoms and Elements",
    level: "Beginner",
    minutes: 5,
    summary: "Everything around you is made of atoms. Each element, like oxygen or iron, is a different kind of atom. Atoms join together to form molecules, like water.",
    example: "A water molecule has two hydrogen atoms and one oxygen atom. Change the atoms and you get a completely different substance.",
    keyFact: "There are 118 known elements, and just 4 of them make up most of your body: oxygen, carbon, hydrogen and nitrogen.",
    tryIt: "Write the symbols for water, carbon dioxide and table salt. Count how many atoms of each element are in every formula.",
  },
  {
    id: "acids-bases",
    subject: "chemistry",
    title: "Acids and Bases",
    level: "Intermediate",
    minutes: 5,
    summary: "Acids and bases are two families of chemicals measured on the pH scale from 0 to 14. Below 7 is acidic, above 7 is basic, and 7 is neutral.",
    example: "Lemon juice is acidic, soap is basic, and pure water is neutral. Red cabbage juice changes colour and works as a homemade indicator.",
    keyFact: "When an acid and a base mix in the right amounts, they cancel each other out and form water plus a salt.",
    tryIt: "Boil red cabbage, keep the purple water, and add drops to lemon juice, vinegar and soapy water. Record every colour you see.",
  },
  {
    id: "photosynthesis",
    subject: "biology",
    title: "Photosynthesis",
    level: "Beginner",
    minutes: 4,
    summary: "Plants make their own food. Using sunlight, water and carbon dioxide, leaves produce sugar for energy and release oxygen into the air.",
    example: "A houseplant on a sunny windowsill grows toward the light because it is chasing the energy it needs to make food.",
    keyFact: "Almost all oxygen in the air came from photosynthesis, mostly from tiny ocean plants called phytoplankton.",
    tryIt: "Cover one leaf of a plant with foil for three days, then compare its colour with the uncovered leaves.",
  },
  {
    id: "human-heart",
    subject: "biology",
    title: "The Human Heart",
    level: "Intermediate",
    minutes: 6,
    summary: "Your heart is a muscle pump with four chambers. It sends blood to the lungs to collect oxygen, then pushes it around the whole body.",
    example: "Your pulse is the pressure wave from each heartbeat. After running, your heart beats faster to deliver more oxygen to your muscles.",
    keyFact: "A resting heart beats about 60 to 100 times a minute and pumps roughly 7,500 litres of blood a day.",
    tryIt: "Count your pulse for 15 seconds at rest, multiply by 4, then repeat after 30 jumping jacks. Compare the two numbers.",
  },
  {
    id: "fractions",
    subject: "maths",
    title: "Fractions in Real Life",
    level: "Beginner",
    minutes: 4,
    summary: "A fraction describes part of a whole. The bottom number says how many equal parts the whole is split into, and the top number counts the parts you have.",
    example: "Sharing a pizza between 4 friends gives each person one quarter. Two quarters is the same as one half.",
    keyFact: "Fractions that look different can be equal: 1/2, 2/4 and 4/8 all describe the same amount.",
    tryIt: "Fold a sheet of paper in half three times, unfold it, and shade 3 of the 8 parts. Write the fraction two different ways.",
  },
  {
    id: "probability",
    subject: "maths",
    title: "Probability",
    level: "Intermediate",
    minutes: 5,
    summary: "Probability measures how likely something is, from 0 (impossible) to 1 (certain). You calculate it by dividing the outcomes you want by all possible outcomes.",
    example: "A fair coin lands on heads with probability 1/2. Rolling a 6 on a die has probability 1/6.",
    keyFact: "Independent events multiply: the chance of two heads in a row is 1/2 times 1/2, which is 1/4.",
    tryIt: "Flip a coin 20 times and tally the heads. Compare your result with the expected 10 and think about why they differ.",
  },
  {
    id: "algorithms",
    subject: "computing",
    title: "Algorithms",
    level: "Beginner",
    minutes: 5,
    summary: "An algorithm is a clear list of steps that solves a problem. Computers follow algorithms exactly, so the steps must be precise and in the right order.",
    example: "A recipe is an algorithm for cooking. Sorting a deck of cards by comparing neighbours is an algorithm a computer can run on millions of items.",
    keyFact: "A good algorithm is not just correct, it is also fast. Sorting 1 million items can take seconds or hours depending on the method.",
    tryIt: "Write steps for making a cup of tea so exact that a robot could follow them. Ask a friend to act out your steps literally.",
  },
  {
    id: "binary",
    subject: "computing",
    title: "Binary Numbers",
    level: "Intermediate",
    minutes: 5,
    summary: "Computers store everything using only two symbols, 0 and 1. Each position in a binary number is worth double the one to its right.",
    example: "The number 5 in binary is 101, because it means 4 plus 0 plus 1. Every photo and song on your phone is stored this way.",
    keyFact: "With 8 bits you can make 256 different values, from 0 to 255.",
    tryIt: "Convert 9, 12 and 25 into binary by working out which powers of two add up to each number.",
  },
  {
    id: "water-cycle",
    subject: "earth",
    title: "The Water Cycle",
    level: "Beginner",
    minutes: 4,
    summary: "Water constantly moves between the ground, the air and living things. The Sun evaporates it, clouds condense it, and rain returns it to Earth.",
    example: "The water in your glass may once have been part of a river, a cloud, and even a dinosaur. It keeps cycling, it is never used up.",
    keyFact: "About 97 percent of Earth water is salty ocean water. Only about 3 percent is fresh water.",
    tryIt: "Put a small bowl of warm water inside a bigger bowl, cover with cling film and an ice cube on top. Watch droplets form and drip.",
  },
  {
    id: "solar-system",
    subject: "earth",
    title: "The Solar System",
    level: "Beginner",
    minutes: 6,
    summary: "Our solar system has one star, the Sun, and eight planets orbiting it. The inner planets are rocky and small, the outer ones are giant balls of gas and ice.",
    example: "Earth is the only planet known to have liquid water on its surface, which is why life as we know it can exist here.",
    keyFact: "Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.",
    tryIt: "Use a ball for the Sun and place planet markers at scaled distances in a hallway or field. Notice how empty space really is.",
  },
];

export const QUIZ_BANK = [
  { id: "q1", subject: "physics", conceptId: "gravity", question: "Why does a feather fall slower than a stone in air?", options: ["Gravity pulls it less", "Air resistance slows it", "It is lighter so it floats", "It has no mass"], answer: 1, explain: "Air resistance pushes against the wide, light feather much more than against the compact stone." },
  { id: "q2", subject: "physics", conceptId: "gravity", question: "About how fast does gravity accelerate falling objects on Earth?", options: ["1 metre per second squared", "5 metres per second squared", "9.8 metres per second squared", "100 metres per second squared"], answer: 2, explain: "Earth gravity is about 9.8 metres per second squared near the surface." },
  { id: "q3", subject: "physics", conceptId: "electric-circuits", question: "What happens when you open a switch in a circuit?", options: ["The bulb gets brighter", "The loop breaks and current stops", "The battery charges", "Nothing changes"], answer: 1, explain: "Charge can only flow around a closed loop. An open switch breaks the path." },
  { id: "q4", subject: "physics", conceptId: "electric-circuits", question: "In a circuit, what does resistance do?", options: ["Pushes the charge", "Stores the charge", "Slows the flow of charge", "Creates the charge"], answer: 2, explain: "Resistance opposes the flow of current, like a narrow pipe slows water." },
  { id: "q5", subject: "chemistry", conceptId: "atoms", question: "How many hydrogen atoms are in one water molecule?", options: ["One", "Two", "Three", "Four"], answer: 1, explain: "Water is H2O: two hydrogen atoms joined to one oxygen atom." },
  { id: "q6", subject: "chemistry", conceptId: "atoms", question: "Which set of elements makes up most of the human body?", options: ["Iron, zinc, copper, gold", "Oxygen, carbon, hydrogen, nitrogen", "Helium, neon, argon, xenon", "Sodium, chlorine, potassium, calcium"], answer: 1, explain: "Oxygen, carbon, hydrogen and nitrogen together make up about 96 percent of your body mass." },
  { id: "q7", subject: "chemistry", conceptId: "acids-bases", question: "A solution with pH 3 is:", options: ["Neutral", "Basic", "Acidic", "Pure water"], answer: 2, explain: "pH below 7 is acidic, 7 is neutral, and above 7 is basic." },
  { id: "q8", subject: "chemistry", conceptId: "acids-bases", question: "What do an acid and a base form when they neutralise each other?", options: ["Only gas", "Water and a salt", "Only metal", "Nothing"], answer: 1, explain: "Neutralisation produces water plus a salt." },
  { id: "q9", subject: "biology", conceptId: "photosynthesis", question: "What gas do plants release during photosynthesis?", options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"], answer: 2, explain: "Plants take in carbon dioxide and release oxygen as a by-product." },
  { id: "q10", subject: "biology", conceptId: "photosynthesis", question: "Which three things does a plant need for photosynthesis?", options: ["Soil, wind and shade", "Sunlight, water and carbon dioxide", "Sugar, oxygen and roots", "Rain, rocks and heat"], answer: 1, explain: "Leaves use sunlight, water and carbon dioxide to make sugar." },
  { id: "q11", subject: "biology", conceptId: "human-heart", question: "How many chambers does the human heart have?", options: ["Two", "Three", "Four", "Five"], answer: 2, explain: "Two atria on top and two ventricles below make four chambers." },
  { id: "q12", subject: "biology", conceptId: "human-heart", question: "Why does your heart beat faster after running?", options: ["To cool you down only", "To deliver more oxygen to muscles", "Because of gravity", "To digest food"], answer: 1, explain: "Working muscles need more oxygen, so the heart pumps faster to supply it." },
  { id: "q13", subject: "maths", conceptId: "fractions", question: "Which fraction is equal to 1/2?", options: ["2/3", "3/8", "4/8", "5/9"], answer: 2, explain: "4/8 simplifies to 1/2 because both numbers divide by 4." },
  { id: "q14", subject: "maths", conceptId: "fractions", question: "In the fraction 3/5, what does the 5 tell you?", options: ["How many parts you have", "How many equal parts the whole is split into", "The answer", "Nothing"], answer: 1, explain: "The denominator (bottom number) counts the equal parts in the whole." },
  { id: "q15", subject: "maths", conceptId: "probability", question: "What is the probability of rolling a 6 on a fair die?", options: ["1/2", "1/3", "1/6", "6/6"], answer: 2, explain: "One wanted outcome out of six possible outcomes gives 1/6." },
  { id: "q16", subject: "maths", conceptId: "probability", question: "What is the chance of getting heads twice in a row with a fair coin?", options: ["1/2", "1/3", "1/4", "1/8"], answer: 2, explain: "Multiply the chances: 1/2 times 1/2 equals 1/4." },
  { id: "q17", subject: "computing", conceptId: "algorithms", question: "What is an algorithm?", options: ["A type of computer", "A clear list of steps that solves a problem", "A programming language", "A kind of virus"], answer: 1, explain: "An algorithm is a precise, ordered set of instructions for solving a problem." },
  { id: "q18", subject: "computing", conceptId: "binary", question: "What is the number 5 in binary?", options: ["100", "101", "110", "111"], answer: 1, explain: "5 equals 4 plus 1, which is 101 in binary." },
  { id: "q19", subject: "computing", conceptId: "binary", question: "How many different values can 8 bits make?", options: ["8", "64", "128", "256"], answer: 3, explain: "Each bit doubles the count: 2 to the power of 8 equals 256." },
  { id: "q20", subject: "earth", conceptId: "water-cycle", question: "What powers the water cycle?", options: ["The Moon", "The Sun", "Wind only", "Ocean waves"], answer: 1, explain: "Energy from the Sun evaporates water and drives the whole cycle." },
  { id: "q21", subject: "earth", conceptId: "water-cycle", question: "About how much of Earth water is fresh water?", options: ["About 3 percent", "About 25 percent", "About 50 percent", "About 97 percent"], answer: 0, explain: "Roughly 97 percent is salty ocean water, leaving about 3 percent fresh." },
  { id: "q22", subject: "earth", conceptId: "solar-system", question: "How many planets orbit the Sun?", options: ["Seven", "Eight", "Nine", "Ten"], answer: 1, explain: "There are eight planets, from Mercury to Neptune." },
  { id: "q23", subject: "earth", conceptId: "solar-system", question: "About how long does sunlight take to reach Earth?", options: ["8 seconds", "8 minutes", "8 hours", "8 days"], answer: 1, explain: "Light travels about 150 million kilometres in roughly 8 minutes and 20 seconds." },
  { id: "q24", subject: "physics", conceptId: "gravity", question: "What keeps the Moon in orbit around Earth?", options: ["Magnetism", "Gravity", "Wind", "Electricity"], answer: 1, explain: "Earth gravity pulls the Moon toward us while its sideways motion keeps it circling." },
];

export const XP_PER_CONCEPT = 20;
export const XP_PER_CORRECT = 10;
export const XP_PER_DAILY = 25;

export function subjectName(id) {
  const s = SUBJECTS.find((x) => x.id === id);
  return s ? s.name : id;
}

export function subjectColor(id) {
  const s = SUBJECTS.find((x) => x.id === id);
  return s ? s.color : "#1E2A4A";
}

export function dayKey(date) {
  const d = date instanceof Date ? date : new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function dailyQuestion(date) {
  const key = dayKey(date);
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return QUIZ_BANK[hash % QUIZ_BANK.length];
}

export function pickQuiz(subjectId, count, seed) {
  const pool = subjectId === "all" ? [...QUIZ_BANK] : QUIZ_BANK.filter((q) => q.subject === subjectId);
  let s = (seed >>> 0) || 1;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

export function scoreQuiz(questions, answers) {
  let correct = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.answer) correct += 1;
  });
  return { correct, total: questions.length, xp: correct * XP_PER_CORRECT };
}

export function levelForXp(xp) {
  const levels = [
    { min: 0, name: "Curious Starter" },
    { min: 100, name: "Lab Explorer" },
    { min: 250, name: "Concept Builder" },
    { min: 450, name: "Problem Solver" },
    { min: 700, name: "STEM Champion" },
  ];
  let current = levels[0];
  for (const l of levels) {
    if (xp >= l.min) current = l;
  }
  const idx = levels.indexOf(current);
  const next = levels[idx + 1] || null;
  return { name: current.name, nextAt: next ? next.min : null, nextName: next ? next.name : null };
}

export function badgesFor(progress) {
  const badges = [];
  if (progress.completed.length >= 1) badges.push("First Concept");
  if (progress.completed.length >= 6) badges.push("Halfway Hero");
  if (progress.completed.length >= CONCEPTS.length) badges.push("Full Explorer");
  if (progress.quizzesTaken >= 1) badges.push("Quiz Rookie");
  if (progress.quizzesTaken >= 5) badges.push("Quiz Regular");
  if (progress.dailyDone.length >= 3) badges.push("Daily Streak x3");
  if (progress.xp >= 250) badges.push("250 XP Club");
  return badges;
}
