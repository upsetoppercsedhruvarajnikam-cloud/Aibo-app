export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type LessonStep = {
  id: string;
  type: "hook" | "concept" | "example" | "fact" | "challenge";
  title: string;
  body: string;
  emoji?: string;
};

export type Lesson = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  xp: number;
  steps: LessonStep[];
  quiz: QuizQuestion[];
};

export type ClassCurriculum = {
  classNum: number;
  title: string;
  subtitle: string;
  color: string;
  lessons: Lesson[];
};

export const CURRICULUM: Record<number, ClassCurriculum> = {
  5: {
    classNum: 5,
    title: "Class 5",
    subtitle: "Introduction to AI",
    color: "#22C55E",
    lessons: [
      {
        id: "c5-l1",
        title: "What is Artificial Intelligence?",
        subtitle: "Discover what makes machines smart",
        icon: "cpu",
        xp: 20,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "Can machines think?",
            body: "You talk to Alexa or Google Assistant and it understands you. Your phone recognizes your face to unlock. How does all this happen? Welcome to the world of Artificial Intelligence!",
            emoji: "🤖",
          },
          {
            id: "s2",
            type: "concept",
            title: "What is AI?",
            body: "Artificial Intelligence (AI) is the ability of a computer or machine to do tasks that normally require human intelligence — like understanding speech, recognizing images, or making decisions.",
          },
          {
            id: "s3",
            type: "example",
            title: "AI in Your Life",
            body: "Every time YouTube suggests a video you might like, that's AI at work! When your phone auto-corrects a spelling mistake, that's AI. When a doctor uses a computer to read an X-ray — AI again!",
          },
          {
            id: "s4",
            type: "fact",
            title: "Quick Fact",
            body: "The word 'Artificial Intelligence' was first used in 1956 by a scientist named John McCarthy. But the idea of smart machines goes back much further — even ancient myths had stories about mechanical beings!",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Think About It",
            body: "Look around your home. Can you find 3 devices or apps that use AI? Hint: Think about your TV remote suggestions, music apps, or your family's phone features.",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What is Artificial Intelligence (AI)?",
            options: [
              "A robot that looks like a human",
              "The ability of machines to do tasks that require human intelligence",
              "A new type of computer chip",
              "A programming language",
            ],
            correctIndex: 1,
            explanation: "AI is the ability of machines to perform tasks that normally require human intelligence, like understanding speech or recognizing images.",
          },
          {
            id: "q2",
            question: "Which of these is an example of AI in everyday life?",
            options: [
              "A ceiling fan turning on",
              "A calculator adding numbers",
              "YouTube recommending videos you might like",
              "A light bulb glowing",
            ],
            correctIndex: 2,
            explanation: "YouTube's recommendation system uses AI to analyze your watching history and suggest videos you'll enjoy.",
          },
          {
            id: "q3",
            question: "Who first used the term 'Artificial Intelligence'?",
            options: [
              "Albert Einstein",
              "Elon Musk",
              "John McCarthy",
              "Bill Gates",
            ],
            correctIndex: 2,
            explanation: "John McCarthy first used the term 'Artificial Intelligence' in 1956 at a conference at Dartmouth College.",
          },
        ],
      },
      {
        id: "c5-l2",
        title: "AI vs Humans",
        subtitle: "What can machines do better — and what can't they do?",
        icon: "users",
        xp: 25,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "Could AI beat you at chess?",
            body: "In 1997, a computer called Deep Blue defeated the world chess champion Garry Kasparov. But can AI write a poem with feelings? Can it truly understand your sadness? Let's explore!",
            emoji: "♟️",
          },
          {
            id: "s2",
            type: "concept",
            title: "What AI Does Better",
            body: "AI is amazing at: processing huge amounts of data very fast, playing games with fixed rules, recognizing patterns (like faces or diseases in scans), and never getting tired or bored.",
          },
          {
            id: "s3",
            type: "concept",
            title: "What Humans Do Better",
            body: "Humans are better at: using common sense in new situations, feeling emotions and empathy, creative thinking and original art, understanding context and jokes, and learning from very few examples.",
          },
          {
            id: "s4",
            type: "example",
            title: "Real World Example",
            body: "An AI doctor can look at 10,000 X-rays in an hour and spot diseases. But if a patient is scared and crying, the AI cannot comfort them. That's where the human doctor is still essential!",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Brain Challenge",
            body: "Make two lists: things AI does better than you, and things you do better than AI. Which list was longer? What does that tell you about the future of AI and humans working together?",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "Which task is AI currently BETTER at than humans?",
            options: [
              "Writing creative poetry with deep emotions",
              "Processing millions of data points very quickly",
              "Understanding jokes and sarcasm",
              "Comforting a sad friend",
            ],
            correctIndex: 1,
            explanation: "AI excels at processing huge amounts of data rapidly — something humans cannot match in speed or scale.",
          },
          {
            id: "q2",
            question: "In which year did Deep Blue (a computer) first beat the world chess champion?",
            options: ["1985", "1991", "1997", "2005"],
            correctIndex: 2,
            explanation: "In 1997, IBM's Deep Blue defeated world chess champion Garry Kasparov, marking a historic milestone in AI.",
          },
          {
            id: "q3",
            question: "What is something HUMANS do better than AI today?",
            options: [
              "Scanning X-rays for diseases",
              "Playing chess with fixed rules",
              "Using common sense in completely new situations",
              "Recognizing faces in photos",
            ],
            correctIndex: 2,
            explanation: "Humans are far better at applying common sense to brand new situations that don't follow any previously learned patterns.",
          },
        ],
      },
      {
        id: "c5-l3",
        title: "Types of AI",
        subtitle: "Narrow, General, and Super AI",
        icon: "layers",
        xp: 30,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "Is all AI the same?",
            body: "The AI that plays chess cannot drive a car. The AI that drives a car cannot write stories. But scientists dream of an AI that can do everything! Let's explore the three types of AI.",
            emoji: "🌐",
          },
          {
            id: "s2",
            type: "concept",
            title: "Narrow AI (Weak AI)",
            body: "Narrow AI is designed to do ONE specific task very well. Your spam filter, Siri, Google Translate, Netflix recommendations — all Narrow AI. It cannot do anything outside its specialty.",
          },
          {
            id: "s3",
            type: "concept",
            title: "General AI (Strong AI)",
            body: "General AI would be able to do ANY intellectual task a human can. It would understand, learn, and reason across all domains. This type does NOT exist yet — it's the 'holy grail' of AI research.",
          },
          {
            id: "s4",
            type: "concept",
            title: "Super AI",
            body: "Super AI would surpass human intelligence in every way. It could solve problems we cannot even imagine. This is purely theoretical and raises big ethical questions. Should we even build it?",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Classify These!",
            body: "Which type of AI is each? 1) A chatbot that only answers FAQs. 2) An AI that can do your homework AND cook AND diagnose diseases. 3) An AI smarter than every human combined.",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "Which type of AI exists and is widely used today?",
            options: ["Super AI", "General AI", "Narrow AI", "Universal AI"],
            correctIndex: 2,
            explanation: "Narrow AI is the only type that exists today. Examples include Siri, Google Translate, and spam filters.",
          },
          {
            id: "q2",
            question: "What is General AI sometimes called?",
            options: ["Narrow AI", "Strong AI", "Deep AI", "Super AI"],
            correctIndex: 1,
            explanation: "General AI is also called Strong AI because it would be capable of performing any intellectual task a human can.",
          },
          {
            id: "q3",
            question: "Google Translate, which translates text between languages, is an example of:",
            options: ["Super AI", "General AI", "Narrow AI", "Human AI"],
            correctIndex: 2,
            explanation: "Google Translate is Narrow AI — it's trained specifically for translation and cannot do anything else.",
          },
        ],
      },
    ],
  },
  6: {
    classNum: 6,
    title: "Class 6",
    subtitle: "Computers & Data Basics",
    color: "#3B82F6",
    lessons: [
      {
        id: "c6-l1",
        title: "How Computers Think in 0s and 1s",
        subtitle: "The secret language of machines",
        icon: "zap",
        xp: 20,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "Every secret has a code",
            body: "Did you know that every photo, song, message, or game on your computer is secretly just a long string of 0s and 1s? This is called binary code — the language computers actually understand!",
            emoji: "💻",
          },
          {
            id: "s2",
            type: "concept",
            title: "What is Binary?",
            body: "Binary is a number system using only two digits: 0 and 1. Each 0 or 1 is called a 'bit'. A computer uses electricity — either ON (1) or OFF (0). All data is stored as these on/off signals.",
          },
          {
            id: "s3",
            type: "example",
            title: "From Binary to Letters",
            body: "The letter 'A' in binary is 01000001. The letter 'B' is 01000010. When you type 'Hi', the computer translates it to binary, sends that pattern through circuits, and displays it on screen.",
          },
          {
            id: "s4",
            type: "fact",
            title: "How Much is a Byte?",
            body: "8 bits = 1 Byte. 1,000 Bytes = 1 Kilobyte (KB). 1,000 KB = 1 Megabyte (MB). 1,000 MB = 1 Gigabyte (GB). Your phone might have 128 GB — that's 128 billion bits of data!",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Decode This!",
            body: "The number 5 in binary is 101. The number 7 is 111. Try to figure out: what is 110 in regular numbers? Hint: 110 = 1×4 + 1×2 + 0×1 = ?",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What is a 'bit' in computing?",
            options: [
              "A small computer chip",
              "A single 0 or 1 in binary code",
              "A unit of speed",
              "A type of memory card",
            ],
            correctIndex: 1,
            explanation: "A bit is the smallest unit of data in a computer — either a 0 or a 1.",
          },
          {
            id: "q2",
            question: "How many bits make up 1 Byte?",
            options: ["4", "6", "8", "10"],
            correctIndex: 2,
            explanation: "8 bits = 1 Byte. This is the fundamental unit of digital storage.",
          },
          {
            id: "q3",
            question: "Why do computers use binary (0s and 1s)?",
            options: [
              "Because it was invented first",
              "Because electricity can be ON (1) or OFF (0)",
              "Because it's the fastest system",
              "Because humans prefer it",
            ],
            correctIndex: 1,
            explanation: "Computers use electrical circuits that can be ON (representing 1) or OFF (representing 0), making binary a natural fit.",
          },
        ],
      },
      {
        id: "c6-l2",
        title: "Data and Patterns",
        subtitle: "How AI finds meaning in information",
        icon: "bar-chart-2",
        xp: 25,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "What's in a number?",
            body: "Imagine you have the temperature of every city in India for 100 years. That's billions of numbers! On their own, just numbers. But with the right tools, you can predict next year's monsoon. That's the power of data!",
            emoji: "📊",
          },
          {
            id: "s2",
            type: "concept",
            title: "What is Data?",
            body: "Data is any collection of facts, measurements, or observations. Your age, school marks, height, the number of steps you walk — all data. AI needs data to learn, just like you need books to study.",
          },
          {
            id: "s3",
            type: "concept",
            title: "Finding Patterns",
            body: "AI looks for patterns in data — things that repeat or are connected. If every time it rains, your school closes, that's a pattern! AI learns thousands of such patterns to make predictions.",
          },
          {
            id: "s4",
            type: "example",
            title: "Spotify Knows You",
            body: "Spotify collects data: which songs you play, which you skip, what time you listen, your location. It finds patterns: you like upbeat songs in the morning. It uses this to recommend the perfect playlist!",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Be a Data Scientist",
            body: "For one week, note down: what you eat for breakfast AND your energy level in school. At the end of the week, look for a pattern. Does eating a heavy breakfast make you sleepy? You just analyzed data!",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What is 'data' in the context of computers and AI?",
            options: [
              "Only numbers stored in a computer",
              "Any collection of facts, measurements, or observations",
              "The instructions that tell a computer what to do",
              "Only information found on the internet",
            ],
            correctIndex: 1,
            explanation: "Data is any collection of facts or observations — numbers, text, images, sound, etc.",
          },
          {
            id: "q2",
            question: "How does AI use patterns in data?",
            options: [
              "To make the data look prettier",
              "To store data more efficiently",
              "To make predictions and decisions",
              "To delete duplicate data",
            ],
            correctIndex: 2,
            explanation: "AI identifies patterns in data to make predictions, recommendations, and decisions.",
          },
          {
            id: "q3",
            question: "If Spotify suggests a song you love, what was it doing with your data?",
            options: [
              "Randomly picking songs",
              "Copying suggestions from your friends",
              "Finding patterns in your listening history",
              "Following a preset playlist",
            ],
            correctIndex: 2,
            explanation: "Spotify's AI analyzes your listening history to find patterns about your preferences and recommends accordingly.",
          },
        ],
      },
      {
        id: "c6-l3",
        title: "Algorithms: Step-by-Step Instructions",
        subtitle: "Teaching computers to solve problems",
        icon: "git-branch",
        xp: 30,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "How to make a dosa",
            body: "A recipe is an algorithm! Add batter, spread it, wait 2 minutes, flip, wait 1 minute, serve. An algorithm is simply a step-by-step set of instructions to solve a problem. Computers run on algorithms!",
            emoji: "🍽️",
          },
          {
            id: "s2",
            type: "concept",
            title: "What is an Algorithm?",
            body: "An algorithm is a precise, ordered set of steps to solve a problem or complete a task. Every app, every AI system, every computer program is made of algorithms. They must be clear, finite, and effective.",
          },
          {
            id: "s3",
            type: "example",
            title: "Google Search Algorithm",
            body: "When you search on Google, an algorithm: 1) Receives your words, 2) Searches billions of pages, 3) Ranks them by relevance and reliability, 4) Shows you the top results. All in under 1 second!",
          },
          {
            id: "s4",
            type: "fact",
            title: "AI Learns Algorithms",
            body: "Unlike regular programs where humans write every step, AI algorithms can LEARN the steps themselves! Given enough data, AI discovers which steps work best — this is called Machine Learning.",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Write Your Algorithm",
            body: "Write a step-by-step algorithm to: Find the largest number among three numbers. Steps should be so clear that even a robot could follow them. Try it with 3, 7, and 2 to test your algorithm!",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What is an algorithm?",
            options: [
              "A type of computer virus",
              "A programming language for AI",
              "A precise, step-by-step set of instructions to solve a problem",
              "A way to store data in computers",
            ],
            correctIndex: 2,
            explanation: "An algorithm is a precise, ordered set of steps designed to solve a problem or accomplish a task.",
          },
          {
            id: "q2",
            question: "Which of the following is an example of an algorithm?",
            options: [
              "The color of a website",
              "A recipe for cooking a dish",
              "The speed of a computer",
              "The size of a computer screen",
            ],
            correctIndex: 1,
            explanation: "A recipe is a perfect example of an algorithm — ordered steps that solve the problem of cooking a dish.",
          },
          {
            id: "q3",
            question: "What makes AI algorithms special compared to regular programs?",
            options: [
              "They run faster than normal programs",
              "They use less electricity",
              "They can learn and improve the steps themselves from data",
              "They never make mistakes",
            ],
            correctIndex: 2,
            explanation: "AI algorithms can learn optimal steps from data rather than having every step manually programmed by humans.",
          },
        ],
      },
    ],
  },
  7: {
    classNum: 7,
    title: "Class 7",
    subtitle: "Machine Learning Fundamentals",
    color: "#8B5CF6",
    lessons: [
      {
        id: "c7-l1",
        title: "What is Machine Learning?",
        subtitle: "How AI learns from experience",
        icon: "trending-up",
        xp: 25,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "How do you know a dog from a cat?",
            body: "Nobody taught you by listing every rule: 'if ears are pointy it's a cat'. You just saw many dogs and cats and your brain figured it out. Machine Learning works the same way — learning from examples, not rules!",
            emoji: "🐾",
          },
          {
            id: "s2",
            type: "concept",
            title: "Machine Learning Defined",
            body: "Machine Learning (ML) is a type of AI where computers learn from data without being explicitly programmed for every step. The system improves its performance automatically as it sees more examples.",
          },
          {
            id: "s3",
            type: "concept",
            title: "Three Types of ML",
            body: "Supervised Learning: Learn from labeled examples (dog/cat photos with labels). Unsupervised Learning: Find hidden patterns without labels. Reinforcement Learning: Learn by trial and error, getting rewards for correct actions.",
          },
          {
            id: "s4",
            type: "example",
            title: "Email Spam Filter",
            body: "A spam filter uses supervised learning. It was trained on millions of emails labeled 'spam' or 'not spam'. It learned patterns (certain words, sender addresses). Now it classifies your emails automatically!",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Type of ML?",
            body: "Which type of ML is used in each case? 1) An AI playing video games and winning more over time. 2) A system grouping customers who bought similar things. 3) An AI trained on pictures of fruits with labels.",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What is the main idea of Machine Learning?",
            options: [
              "Programming every rule manually",
              "Computers learning from data and improving without explicit programming",
              "Building faster computer chips",
              "Connecting computers to the internet",
            ],
            correctIndex: 1,
            explanation: "ML enables computers to learn patterns from data and improve performance without being explicitly programmed for every case.",
          },
          {
            id: "q2",
            question: "An AI learning to play a video game by receiving points for good moves is an example of:",
            options: [
              "Supervised Learning",
              "Unsupervised Learning",
              "Reinforcement Learning",
              "Deep Learning",
            ],
            correctIndex: 2,
            explanation: "Reinforcement Learning involves an AI agent learning by receiving rewards (or punishments) for actions, improving over time.",
          },
          {
            id: "q3",
            question: "Training an AI using photos of cats labeled 'cat' and dogs labeled 'dog' is called:",
            options: [
              "Reinforcement Learning",
              "Unsupervised Learning",
              "Supervised Learning",
              "Transfer Learning",
            ],
            correctIndex: 2,
            explanation: "Supervised Learning trains AI using labeled examples, where the correct answer is provided during training.",
          },
        ],
      },
      {
        id: "c7-l2",
        title: "Decision Trees",
        subtitle: "How AI makes choices step by step",
        icon: "share-2",
        xp: 30,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "The 20 Questions Game",
            body: "Have you played '20 Questions'? Is it alive? Does it have 4 legs? Is it a pet? Can it bark? This series of yes/no questions is exactly how a Decision Tree works — narrowing down to an answer!",
            emoji: "🌳",
          },
          {
            id: "s2",
            type: "concept",
            title: "What is a Decision Tree?",
            body: "A Decision Tree is a flowchart-like structure used in Machine Learning. At each step, it asks a question about the data. Based on the answer (yes/no or a value), it goes down different branches until reaching a final decision.",
          },
          {
            id: "s3",
            type: "example",
            title: "Should I Carry an Umbrella?",
            body: "Start: Is it raining? Yes → Carry umbrella. No → Is there a 60%+ chance of rain? Yes → Carry umbrella. No → Is it a monsoon month? Yes → Maybe carry one. No → Don't carry. This is a simple decision tree!",
          },
          {
            id: "s4",
            type: "fact",
            title: "Why Doctors Use Decision Trees",
            body: "Doctors in India use decision tree apps to diagnose diseases in rural areas. The app asks: Does the patient have fever? For how many days? Is there a rash? Based on answers, it suggests the likely disease!",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Build Your Own Tree",
            body: "Draw a decision tree to decide: Should I study now or later? Consider: Is there an exam tomorrow? Have I finished homework? Is it past 9pm? Draw the branches and see where each path leads!",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What best describes a Decision Tree in Machine Learning?",
            options: [
              "A diagram of a computer's memory",
              "A flowchart that asks questions and branches to reach a decision",
              "A type of neural network",
              "A method for storing data in a tree structure",
            ],
            correctIndex: 1,
            explanation: "A Decision Tree is a flowchart-like structure that makes decisions by asking a series of questions and branching based on answers.",
          },
          {
            id: "q2",
            question: "In a Decision Tree, what are the final outcomes called?",
            options: ["Roots", "Branches", "Nodes", "Leaves"],
            correctIndex: 3,
            explanation: "The final outcomes or decisions in a Decision Tree are called 'leaves' — the endpoints where no more questions are asked.",
          },
          {
            id: "q3",
            question: "A hospital AI asks 'Does the patient have fever? Is there a cough? Any breathing difficulty?' to diagnose illness. This is an example of:",
            options: ["Neural Network", "Decision Tree", "Reinforcement Learning", "Data Mining"],
            correctIndex: 1,
            explanation: "This step-by-step questioning process, branching based on yes/no answers, is exactly how a Decision Tree works.",
          },
        ],
      },
      {
        id: "c7-l3",
        title: "Training Data & Overfitting",
        subtitle: "Why too much memorization is bad",
        icon: "alert-triangle",
        xp: 35,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "The student who memorized, not learned",
            body: "Imagine a student who memorized every word of last year's textbook but never understood the concepts. On a new exam with different questions — they fail! AI models have the same problem. It's called overfitting.",
            emoji: "📚",
          },
          {
            id: "s2",
            type: "concept",
            title: "Training Data",
            body: "Training data is the dataset used to teach an ML model. The model learns patterns from this data. The quality and quantity of training data determines how well the AI will perform in real situations.",
          },
          {
            id: "s3",
            type: "concept",
            title: "What is Overfitting?",
            body: "Overfitting happens when an AI learns the training data TOO well — including all the noise and random variations. It performs perfectly on training data but fails on new, unseen data.",
          },
          {
            id: "s4",
            type: "concept",
            title: "How to Prevent Overfitting",
            body: "Solutions: 1) Use more training data. 2) Split data into Training, Validation, and Test sets. 3) Simplify the model. 4) Use 'regularization' techniques that penalize over-complex models.",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Spot the Overfitting",
            body: "An AI is trained to detect whether a photo has a dog. Training accuracy: 99.8%. Test accuracy on new photos: 62%. Is this overfitting? What might have gone wrong? How would you fix it?",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What is 'training data' in Machine Learning?",
            options: [
              "Data used after the model is deployed",
              "The dataset used to teach/train an ML model",
              "Data that has errors and needs to be fixed",
              "The output predictions of a model",
            ],
            correctIndex: 1,
            explanation: "Training data is the dataset from which an ML model learns patterns and relationships.",
          },
          {
            id: "q2",
            question: "An AI scores 99% on training examples but only 55% on new examples. This is called:",
            options: ["Underfitting", "Overfitting", "Transfer Learning", "Data Augmentation"],
            correctIndex: 1,
            explanation: "Overfitting occurs when a model memorizes training data too well, performing poorly on new, unseen examples.",
          },
          {
            id: "q3",
            question: "What is a good way to check if a model is overfitting?",
            options: [
              "Run it longer",
              "Add more complex layers",
              "Test it on separate data it has never seen before",
              "Remove all training data",
            ],
            correctIndex: 2,
            explanation: "Testing on held-out data (a test set the model never saw during training) reveals if the model truly generalized or just memorized.",
          },
        ],
      },
    ],
  },
  8: {
    classNum: 8,
    title: "Class 8",
    subtitle: "Natural Language Processing",
    color: "#F59E0B",
    lessons: [
      {
        id: "c8-l1",
        title: "How AI Understands Language",
        subtitle: "Teaching machines to read and listen",
        icon: "message-circle",
        xp: 30,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "Can a machine read this?",
            body: "You read the sentence 'She saw the stars with binoculars' and instantly know it means she was using binoculars to look at stars — not that the stars had binoculars! Teaching this ambiguity to machines is the core challenge of NLP.",
            emoji: "💬",
          },
          {
            id: "s2",
            type: "concept",
            title: "What is NLP?",
            body: "Natural Language Processing (NLP) is the branch of AI that deals with the interaction between computers and human language. It enables machines to read, understand, interpret, and generate human language.",
          },
          {
            id: "s3",
            type: "concept",
            title: "Key NLP Tasks",
            body: "1) Tokenization: Breaking text into words/sentences. 2) Sentiment Analysis: Detecting emotion (positive/negative). 3) Translation: Converting between languages. 4) Named Entity Recognition: Finding people, places, organizations in text.",
          },
          {
            id: "s4",
            type: "example",
            title: "Google Translate's Journey",
            body: "Early Google Translate used rules like a grammar textbook. Now it uses Neural Machine Translation — trained on billions of sentences across languages. It understands context, idioms, and nuance much better than ever before!",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Sentiment Test",
            body: "Rate these sentences: Positive, Negative, or Neutral? 1) 'The dosa was absolutely delicious!' 2) 'The train arrived on time.' 3) 'I waited 2 hours and the food was cold and tasteless.' Now imagine teaching this to an AI!",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What does NLP stand for?",
            options: [
              "Neural Language Programming",
              "Natural Language Processing",
              "Network Learning Protocol",
              "Natural Learning Patterns",
            ],
            correctIndex: 1,
            explanation: "NLP stands for Natural Language Processing — the AI field focused on understanding and generating human language.",
          },
          {
            id: "q2",
            question: "Which NLP task detects whether a product review is positive or negative?",
            options: [
              "Named Entity Recognition",
              "Tokenization",
              "Sentiment Analysis",
              "Machine Translation",
            ],
            correctIndex: 2,
            explanation: "Sentiment Analysis determines the emotional tone of text — positive, negative, or neutral.",
          },
          {
            id: "q3",
            question: "Why is understanding language difficult for computers?",
            options: [
              "Computers can only process numbers",
              "Language has too many letters",
              "Language is ambiguous and depends on context",
              "Computers cannot store text",
            ],
            correctIndex: 2,
            explanation: "Human language is full of ambiguity, sarcasm, idioms, and context-dependence that makes it challenging for machines to interpret.",
          },
        ],
      },
      {
        id: "c8-l2",
        title: "Chatbots & Virtual Assistants",
        subtitle: "The AI you talk to every day",
        icon: "cpu",
        xp: 30,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "Who is on the other side?",
            body: "When you ask Siri a question or chat with a customer service bot, is there a human typing back? Often, no! It's a chatbot — an AI using NLP to understand your question and generate a reply. But how smart are they really?",
            emoji: "🤖",
          },
          {
            id: "s2",
            type: "concept",
            title: "Rule-Based vs AI Chatbots",
            body: "Old chatbots used fixed rules: if user says 'hello', reply 'Hi there!'. Modern AI chatbots like ChatGPT or Gemini use large language models trained on billions of texts — they can handle any conversation flexibly.",
          },
          {
            id: "s3",
            type: "example",
            title: "Jugalbandi: AI for India",
            body: "Microsoft and AI4Bharat built Jugalbandi — a chatbot that speaks in 8 Indian regional languages and helps farmers access government schemes. A farmer in rural Rajasthan can ask in Rajasthani about crop insurance!",
          },
          {
            id: "s4",
            type: "fact",
            title: "The Turing Test",
            body: "Alan Turing proposed a test in 1950: if a human can't tell whether they're talking to a machine or a human, the machine passes the 'Turing Test'. Modern chatbots can sometimes fool people — but do they truly understand?",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Design a Chatbot",
            body: "Design a simple chatbot for your school library. What questions would students ask? Write 5 typical questions and the ideal answers. How would you train this chatbot? What data would it need?",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What is the main difference between old rule-based chatbots and modern AI chatbots?",
            options: [
              "Modern chatbots are slower",
              "Old chatbots used the internet",
              "Modern AI chatbots learn from data and handle flexible conversations",
              "Old chatbots were smarter",
            ],
            correctIndex: 2,
            explanation: "Modern AI chatbots use ML and large language models to handle flexible, context-aware conversations beyond fixed rules.",
          },
          {
            id: "q2",
            question: "The Turing Test checks whether:",
            options: [
              "A computer can solve math faster than humans",
              "A human cannot distinguish a machine from a human in conversation",
              "An AI can translate between 100 languages",
              "A robot can walk and talk like a human",
            ],
            correctIndex: 1,
            explanation: "The Turing Test measures if a machine's responses are indistinguishable from a human's — a benchmark for conversational AI.",
          },
          {
            id: "q3",
            question: "Jugalbandi chatbot was built to help:",
            options: [
              "Software engineers in cities",
              "Students take online exams",
              "Indian farmers access government schemes in regional languages",
              "Doctors diagnose diseases",
            ],
            correctIndex: 2,
            explanation: "Jugalbandi helps farmers in rural India access government schemes by conversing in their regional languages.",
          },
        ],
      },
      {
        id: "c8-l3",
        title: "Text to Speech & Speech to Text",
        subtitle: "When AI speaks and listens",
        icon: "mic",
        xp: 35,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "Close your eyes and listen",
            body: "Your phone's voice assistant, audiobooks narrated by AI, live captions on YouTube, and voice search — all use speech technology. Converting between spoken words and written text is one of AI's most powerful superpowers!",
            emoji: "🎙️",
          },
          {
            id: "s2",
            type: "concept",
            title: "Speech-to-Text (STT)",
            body: "Speech-to-Text (also called Automatic Speech Recognition) converts spoken words into written text. It analyzes the sound waves of your voice, identifies phonemes (basic sound units), and maps them to words.",
          },
          {
            id: "s3",
            type: "concept",
            title: "Text-to-Speech (TTS)",
            body: "Text-to-Speech converts written text into spoken audio. Modern TTS systems sound incredibly natural — they adjust pitch, pace, and emphasis. Google Wavenet and Amazon Polly are examples used in millions of apps.",
          },
          {
            id: "s4",
            type: "example",
            title: "AI Helping People",
            body: "People who are blind use screen readers powered by TTS to access computers. People who cannot speak use STT-powered devices to communicate. AI speech technology is making the world more accessible for millions!",
          },
          {
            id: "s5",
            type: "challenge",
            title: "TODO",
            body: "TODO: Design a speech-based AI product for a specific need in your community. Who would benefit? What language would it use? What would it help people do? Present your idea.",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What does Speech-to-Text (STT) do?",
            options: [
              "Converts written text into spoken audio",
              "Converts spoken words into written text",
              "Translates between languages",
              "Analyzes the meaning of text",
            ],
            correctIndex: 1,
            explanation: "STT (also called Automatic Speech Recognition) converts spoken language into written text.",
          },
          {
            id: "q2",
            question: "Which technology helps visually impaired people use computers by reading text aloud?",
            options: [
              "Speech-to-Text",
              "Named Entity Recognition",
              "Text-to-Speech screen readers",
              "Sentiment Analysis",
            ],
            correctIndex: 2,
            explanation: "Screen readers use Text-to-Speech to read screen content aloud, making computers accessible to visually impaired users.",
          },
          {
            id: "q3",
            question: "What are 'phonemes' in the context of speech recognition?",
            options: [
              "Types of microphones",
              "The smallest sound units in language",
              "Written symbols for sounds",
              "Different dialects of a language",
            ],
            correctIndex: 1,
            explanation: "Phonemes are the smallest sound units in language (like the 'p' in 'pat'). STT systems analyze phonemes to recognize words.",
          },
        ],
      },
    ],
  },
  9: {
    classNum: 9,
    title: "Class 9",
    subtitle: "Neural Networks & Deep Learning",
    color: "#EF4444",
    lessons: [
      {
        id: "c9-l1",
        title: "Neural Networks: The Brain of AI",
        subtitle: "How AI mimics the human brain",
        icon: "activity",
        xp: 35,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "You have 86 billion neurons",
            body: "Your brain has 86 billion neurons connected by trillions of synapses. Each neuron receives signals, processes them, and fires a signal forward. Neural networks in AI work on a similar (but much simpler) principle!",
            emoji: "🧠",
          },
          {
            id: "s2",
            type: "concept",
            title: "Artificial Neurons",
            body: "An artificial neuron (perceptron) receives multiple inputs, multiplies each by a 'weight' (importance), adds them up, and if the sum passes a threshold, it 'fires' and sends a signal to the next layer.",
          },
          {
            id: "s3",
            type: "concept",
            title: "Layers in a Neural Network",
            body: "Neural networks have layers: Input Layer (receives data like pixels of an image), Hidden Layers (extract features like edges, shapes, patterns), Output Layer (gives the final answer: 'this is a cat').",
          },
          {
            id: "s4",
            type: "concept",
            title: "How Training Works",
            body: "During training, the network makes a prediction. If wrong, the error is 'backpropagated' — sent backwards through the network. Weights are adjusted to reduce error. This repeats millions of times until the network is accurate.",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Design a Network",
            body: "Design a simple neural network to classify whether a fruit is a mango or apple. What input features would you use (color, size, shape, smell)? How many hidden layers? What would the output layer look like?",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What is a 'weight' in a neural network?",
            options: [
              "The physical size of the network",
              "A number representing the importance of a connection between neurons",
              "The amount of data used for training",
              "The output value of the network",
            ],
            correctIndex: 1,
            explanation: "Weights are numbers that determine how much influence each input has on a neuron's output. They're adjusted during training.",
          },
          {
            id: "q2",
            question: "What does 'backpropagation' do in a neural network?",
            options: [
              "Sends data backwards through the internet",
              "Sends prediction errors backwards to adjust weights and improve the network",
              "Removes neurons that are not working",
              "Creates new layers automatically",
            ],
            correctIndex: 1,
            explanation: "Backpropagation propagates the error backwards through the network, adjusting weights to reduce future errors.",
          },
          {
            id: "q3",
            question: "In a neural network for image recognition, the Input Layer would receive:",
            options: [
              "The final classification (cat/dog)",
              "The hidden patterns in the image",
              "Raw pixel values of the image",
              "The names of all possible objects",
            ],
            correctIndex: 2,
            explanation: "The Input Layer receives raw data — for images, this means the pixel values (brightness, color) of each pixel.",
          },
        ],
      },
      {
        id: "c9-l2",
        title: "Deep Learning & CNNs",
        subtitle: "How AI sees the world",
        icon: "eye",
        xp: 40,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "How does FaceID know it's you?",
            body: "Apple's FaceID works even if you wear glasses, in the dark, and with a new haircut. It uses a Convolutional Neural Network (CNN) that's so good at recognizing faces it has a 1 in a million false acceptance rate!",
            emoji: "📸",
          },
          {
            id: "s2",
            type: "concept",
            title: "What is Deep Learning?",
            body: "Deep Learning is a subset of ML using neural networks with MANY layers (hence 'deep'). The extra layers allow the AI to learn increasingly abstract features — from pixels to edges to shapes to objects.",
          },
          {
            id: "s3",
            type: "concept",
            title: "Convolutional Neural Networks (CNN)",
            body: "CNNs are specialized for image recognition. They use 'filters' that slide across the image detecting features: first filters detect edges, next detect shapes, final layers detect complex patterns like eyes, noses, faces.",
          },
          {
            id: "s4",
            type: "example",
            title: "AI Doctors in India",
            body: "AI startup Niramai uses CNNs to detect breast cancer from thermal images — at 1/10th the cost of traditional methods. It works in remote areas without radiation and is 90%+ accurate. AI saving lives in rural India!",
          },
          {
            id: "s5",
            type: "challenge",
            title: "CNN Challenge",
            body: "Imagine a CNN that must distinguish between: a real rupee note vs a fake one. What visual features should it look for? List 5 features (like watermarks, thread, micro-printing). How much training data would it need?",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What makes 'Deep Learning' different from regular Machine Learning?",
            options: [
              "It's faster at calculations",
              "It uses neural networks with many layers to learn complex features",
              "It doesn't need any training data",
              "It can only work with images",
            ],
            correctIndex: 1,
            explanation: "Deep Learning uses neural networks with many layers (hence 'deep'), enabling it to learn increasingly complex and abstract features.",
          },
          {
            id: "q2",
            question: "What type of deep learning is best suited for image recognition tasks?",
            options: [
              "Recurrent Neural Networks (RNN)",
              "Convolutional Neural Networks (CNN)",
              "Decision Trees",
              "Random Forest",
            ],
            correctIndex: 1,
            explanation: "CNNs are specifically designed for image data, using convolutional filters to detect visual features at multiple scales.",
          },
          {
            id: "q3",
            question: "In a CNN analyzing images, what do the FIRST layers typically detect?",
            options: [
              "Complex objects like faces",
              "Colors of the entire image",
              "Simple features like edges and lines",
              "The meaning behind the image",
            ],
            correctIndex: 2,
            explanation: "The first CNN layers detect simple low-level features like edges and lines. Deeper layers combine these into shapes, then complex objects.",
          },
        ],
      },
      {
        id: "c9-l3",
        title: "Generative AI: Creating New Things",
        subtitle: "AI that writes, draws, and composes",
        icon: "feather",
        xp: 45,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "Did a human write this?",
            body: "ChatGPT can write essays, poems, and code. DALL-E creates images from text. Suno creates music. AI is now not just analyzing the world — it's creating new content. Is this a threat to human creativity or a superpower?",
            emoji: "🎨",
          },
          {
            id: "s2",
            type: "concept",
            title: "What is Generative AI?",
            body: "Generative AI creates new content: text, images, music, video, code. It learns the patterns of existing content and generates new examples that follow similar patterns but are original. GPT, DALL-E, Stable Diffusion are examples.",
          },
          {
            id: "s3",
            type: "concept",
            title: "Large Language Models (LLMs)",
            body: "LLMs like GPT-4 or Gemini are trained on trillions of words. They learn patterns of language so well they can continue any text, answer questions, translate, summarize, and write code — often at human expert level.",
          },
          {
            id: "s4",
            type: "fact",
            title: "AI Made in India",
            body: "IIT Madras built India's first LLM for Indian languages — called 'Airavata'. It understands 22 Indian languages and can answer questions, translate, and write in languages like Odia, Maithili, and Santali!",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Ethical Debate",
            body: "If an AI writes a song, who owns the copyright — the AI, the company that made it, or the person who gave the prompt? Should AI art be labeled clearly? Write your opinion in 5 sentences and defend it.",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "Which of the following is an example of Generative AI?",
            options: [
              "A spam email filter",
              "An AI that creates images from text descriptions",
              "A navigation app suggesting the shortest route",
              "A face recognition system",
            ],
            correctIndex: 1,
            explanation: "Generating images from text (like DALL-E or Stable Diffusion) is Generative AI — it creates new content rather than just classifying existing content.",
          },
          {
            id: "q2",
            question: "What does LLM stand for?",
            options: [
              "Linear Learning Model",
              "Layered Language Machine",
              "Large Language Model",
              "Logical Linguistic Module",
            ],
            correctIndex: 2,
            explanation: "LLM stands for Large Language Model — massive AI systems trained on vast text data to understand and generate language.",
          },
          {
            id: "q3",
            question: "India's 'Airavata' LLM was built to:",
            options: [
              "Translate only between Hindi and English",
              "Work across 22 Indian languages",
              "Play games against humans",
              "Manage railway reservations",
            ],
            correctIndex: 1,
            explanation: "Airavata, built by IIT Madras, supports 22 Indian languages — making AI accessible to speakers of India's diverse linguistic landscape.",
          },
        ],
      },
    ],
  },
  10: {
    classNum: 10,
    title: "Class 10",
    subtitle: "AI Ethics & Society",
    color: "#EC4899",
    lessons: [
      {
        id: "c10-l1",
        title: "AI Bias: When AI is Unfair",
        subtitle: "Why AI can discriminate and how to fix it",
        icon: "alert-octagon",
        xp: 40,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "A scanner that couldn't see dark skin",
            body: "In 2018, MIT researchers found that commercial face recognition systems from major companies had error rates of 35% for darker-skinned women but less than 1% for lighter-skinned men. Why? Biased training data. This is AI bias.",
            emoji: "⚖️",
          },
          {
            id: "s2",
            type: "concept",
            title: "What is AI Bias?",
            body: "AI bias occurs when an AI system produces systematically unfair, prejudiced, or discriminatory results. This usually happens because of biased training data, biased problem framing, or biased choice of features.",
          },
          {
            id: "s3",
            type: "example",
            title: "Real Bias Cases",
            body: "1) Amazon's AI hiring tool discriminated against women (trained on historically male-dominated data). 2) US healthcare AI undertreated Black patients (trained on spending data, not health need data). 3) India's loan apps gave lower scores to people from certain states.",
          },
          {
            id: "s4",
            type: "concept",
            title: "Types of Bias",
            body: "Historical Bias: Past data reflects past discrimination. Representation Bias: Training data underrepresents some groups. Measurement Bias: Some groups are measured less accurately. Aggregation Bias: One model used for all groups when they differ.",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Detect the Bias",
            body: "An AI predicts loan default risk. It was trained on data from 2000-2010 when people in certain areas defaulted more due to poverty. Now those areas are developed but the AI still marks them as risky. What type of bias is this? How do you fix it?",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "What is 'AI bias'?",
            options: [
              "When an AI learns too slowly",
              "When AI systematically produces unfair or discriminatory outcomes",
              "When an AI uses too much electricity",
              "When an AI is programmed to prefer certain answers",
            ],
            correctIndex: 1,
            explanation: "AI bias is when AI systems produce systematically unfair or discriminatory results, often due to biased training data or design choices.",
          },
          {
            id: "q2",
            question: "If a medical AI was trained only on data from male patients, what type of bias might it have?",
            options: [
              "Historical Bias",
              "Aggregation Bias",
              "Representation Bias",
              "Measurement Bias",
            ],
            correctIndex: 2,
            explanation: "Representation Bias occurs when training data underrepresents certain groups — in this case, female patients.",
          },
          {
            id: "q3",
            question: "Amazon's AI hiring tool was shut down because it:",
            options: [
              "Was too expensive to run",
              "Made too many random mistakes",
              "Discriminated against women because it was trained on historically male-dominated data",
              "Could not read resumes in multiple languages",
            ],
            correctIndex: 2,
            explanation: "Amazon's AI hiring tool learned to prefer men because most historical successful applications in the training data were from men.",
          },
        ],
      },
      {
        id: "c10-l2",
        title: "Privacy, Surveillance & AI",
        subtitle: "Who is watching, and why it matters",
        icon: "shield",
        xp: 40,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "Your phone knows more than your diary",
            body: "Your phone tracks your location 24/7, listens for voice commands, analyzes your photos, knows your health data, and understands your spending. All of this data trains AI systems. Who has access to this? What are they doing with it?",
            emoji: "📱",
          },
          {
            id: "s2",
            type: "concept",
            title: "How AI Enables Mass Surveillance",
            body: "AI makes surveillance cheap and scalable. Facial recognition cameras in a city can track millions of people in real time. AI can analyze social media to predict who might protest. This power in wrong hands is dangerous.",
          },
          {
            id: "s3",
            type: "example",
            title: "India's Aadhaar Debate",
            body: "India's Aadhaar stores biometric data (fingerprints, iris scans) of 1.4 billion people. It enables better government services but also raises privacy concerns. The Supreme Court ruled it cannot be mandatory for schools and private companies.",
          },
          {
            id: "s4",
            type: "concept",
            title: "Data Protection Rights",
            body: "India passed the Digital Personal Data Protection Act (DPDPA) 2023. Key rights: Right to know what data is collected, Right to correction, Right to erasure. Companies must get consent before collecting your data.",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Privacy Audit",
            body: "Open your phone's settings and check: which apps have access to your camera, microphone, location, and contacts. Make a list. Which permissions seem unnecessary? Revoke any you're uncomfortable with. What did you find?",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "India's Digital Personal Data Protection Act (DPDPA) 2023 gives citizens the right to:",
            options: [
              "Delete the internet",
              "Know what personal data is collected and request its erasure",
              "Use anyone's data freely",
              "Block all AI systems",
            ],
            correctIndex: 1,
            explanation: "DPDPA 2023 grants rights including knowing what data is collected, correction of errors, and erasure of personal data.",
          },
          {
            id: "q2",
            question: "Why does AI make surveillance more powerful than before?",
            options: [
              "AI cameras are more expensive",
              "AI makes surveillance cheap, scalable, and able to track millions simultaneously",
              "AI can only monitor one person at a time",
              "AI needs human operators for every camera",
            ],
            correctIndex: 1,
            explanation: "AI enables mass surveillance by automating the tracking and analysis of millions of people simultaneously at low cost.",
          },
          {
            id: "q3",
            question: "The Supreme Court of India ruled that Aadhaar:",
            options: [
              "Must be used for all school admissions",
              "Cannot be mandatory for private companies and schools",
              "Should store more biometric data",
              "Should be shared with all apps",
            ],
            correctIndex: 1,
            explanation: "The Supreme Court ruled Aadhaar cannot be made mandatory for private entities and schools, limiting its scope to government services.",
          },
        ],
      },
      {
        id: "c10-l3",
        title: "Future of AI: Jobs & Society",
        subtitle: "How AI will reshape the world you'll live in",
        icon: "globe",
        xp: 50,
        steps: [
          {
            id: "s1",
            type: "hook",
            title: "Will AI take your dream job?",
            body: "The World Economic Forum predicts AI will displace 85 million jobs by 2025 — but create 97 million new ones. Net positive? Maybe. But those who lose jobs and those who gain new ones may be very different people.",
            emoji: "🌍",
          },
          {
            id: "s2",
            type: "concept",
            title: "Jobs AI Will Transform",
            body: "HIGH risk of automation: Data entry, basic accounting, customer service, factory work, truck driving. LOWER risk: Teachers, doctors, lawyers, artists, social workers — jobs requiring human judgment, creativity, and empathy.",
          },
          {
            id: "s3",
            type: "concept",
            title: "New Jobs AI Creates",
            body: "Prompt Engineer (writing AI instructions), AI Trainer (teaching AI), AI Ethics Officer, AI Auditor, ML Engineer, Data Scientist, AI Product Manager. These jobs didn't exist 10 years ago. They'll be huge in 10 years!",
          },
          {
            id: "s4",
            type: "fact",
            title: "India's AI Opportunity",
            body: "India has 1.4 billion people, strong STEM education, and 22 official languages that need AI solutions. India could become the world's AI services hub — building AI for healthcare, agriculture, and education for the Global South.",
          },
          {
            id: "s5",
            type: "challenge",
            title: "Your AI Future Plan",
            body: "Write your own 'AI Future Plan': 1) What career interests you? 2) How might AI change that career? 3) What skills will you need that AI cannot easily replace? 4) What AI tools might help you in that career? Share it!",
          },
        ],
        quiz: [
          {
            id: "q1",
            question: "Which type of job is at HIGHER risk of automation by AI?",
            options: [
              "Doctor making complex diagnoses",
              "Teacher mentoring students",
              "Data entry clerk",
              "Creative director at an advertising agency",
            ],
            correctIndex: 2,
            explanation: "Data entry is highly repetitive and rule-based, making it susceptible to AI automation. Creative and empathetic work is harder to automate.",
          },
          {
            id: "q2",
            question: "What does a 'Prompt Engineer' do?",
            options: [
              "Builds physical computer hardware",
              "Writes and optimizes instructions for AI systems to get better results",
              "Trains physical robots",
              "Manages a company's website",
            ],
            correctIndex: 1,
            explanation: "A Prompt Engineer designs and refines instructions (prompts) given to AI systems to get more accurate and useful outputs.",
          },
          {
            id: "q3",
            question: "According to the World Economic Forum, by 2025, AI will:",
            options: [
              "Eliminate all human jobs",
              "Create the same number of jobs it displaces",
              "Displace 85 million jobs but create 97 million new ones",
              "Only affect jobs in developed countries",
            ],
            correctIndex: 2,
            explanation: "WEF predicts AI will displace 85M jobs but create 97M new ones — a net positive but requiring significant workforce reskilling.",
          },
        ],
      },
    ],
  },
};
