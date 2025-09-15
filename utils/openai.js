import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Function to get AI response from OpenAI
export const getAIResponse = async (userMessage) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a helpful chatbot. Provide concise and accurate responses.' },
        { role: 'user', content: userMessage }
      ],
      max_tokens: 150,
      temperature: 0.7,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('OpenAI API error:', error);
    return null;
  }
};

// Fallback FAQ responses
export const getFallbackResponse = (message) => {
  const faqs = {
    "hello": "Hi there! How can I assist you today?",
    "hi": "Hello! What can I do for you?",
    "hey": "Hey! Need any help?",
    "good morning": "Good morning! Hope you have a great day!",
    "good afternoon": "Good afternoon! How may I help you?",
    "good evening": "Good evening! How can I assist you?",
    "how are you": "I'm doing well, thank you! How about you?",
    "what is your name": "I'm your friendly chatbot assistant.",
    "who created you": "I was created by a MERN stack developer.",
    "what can you do": "I can answer questions, provide information, and help with various tasks.",
    "help me": "Sure! Tell me what you need help with.",
    "thank you": "You're very welcome!",
    "thanks": "Glad to help!",
    "bye": "Goodbye! Have a nice day.",
    "see you later": "See you later! Take care!",
    "good night": "Good night! Sleep well.",
    "what is mern stack": "MERN stack consists of MongoDB, Express.js, React, and Node.js.",
    "what is javascript": "JavaScript is a programming language for web development.",
    "what is nodejs": "Node.js is a runtime for executing JavaScript on the server.",
    "what is react": "React is a library for building user interfaces.",
    "what is expressjs": "Express.js is a framework for building web applications with Node.js.",
    "what is mongodb": "MongoDB is a NoSQL database for storing data.",
    "can you help me with coding": "Absolutely! What language or problem are you working on?",
    "what is a function": "A function is a block of code designed to perform a specific task.",
    "what is an array": "An array is a data structure that stores multiple values.",
    "what is object oriented programming": "OOP is a programming paradigm based on objects and classes.",
    "how to connect to a database": "You can use libraries like Mongoose for MongoDB in Node.js.",
    "what is api": "An API allows communication between different software systems.",
    "what is http": "HTTP is a protocol for transferring data over the web.",
    "what is json": "JSON is a format for storing and transporting data.",
    "what is frontend": "Frontend is the user interface part of a web application.",
    "what is backend": "Backend handles the server-side logic and database.",
    "what is full stack": "Full stack development includes both frontend and backend.",
    "how to install node modules": "Use `npm install package_name` to install packages.",
    "what is npm": "npm is a package manager for JavaScript.",
    "how to start a project": "Initialize with `npm init` and install dependencies.",
    "what is git": "Git is a version control system for tracking code changes.",
    "how to push code to github": "Use `git add .`, `git commit -m 'message'`, `git push origin main`.",
    "how to create a branch": "Use `git checkout -b branch_name`.",
    "how to merge branches": "Use `git merge branch_name`.",
    "what is css": "CSS is used to style HTML elements.",
    "what is html": "HTML is the markup language for web pages.",
    "what is responsive design": "Responsive design makes websites work on all devices.",
    "what is version control": "Version control tracks changes in code over time.",
    "what is debugging": "Debugging is finding and fixing errors in code.",
    "what is an error": "An error is a problem that prevents code from running.",
    "what is a bug": "A bug is a flaw in the code causing unexpected behavior.",
    "how to deploy app": "You can deploy to platforms like Render, Vercel, or Heroku.",
    "what is a database schema": "A schema defines the structure of a database.",
    "how to create a rest api": "Use Express.js to create routes for HTTP requests.",
    "what is a callback": "A callback is a function passed to another function.",
    "what is promise": "A promise handles asynchronous operations in JavaScript.",
  };

  const normalizedMessage = message.toLowerCase().trim();
  return faqs[normalizedMessage] || "I'm sorry, I don't understand. Can you please rephrase?";
};
