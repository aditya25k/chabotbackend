import User from '../models/user.model.js';
import Bot from '../models/bot.model.js';
export const Message=async (req,res)=>{
 
    

    try{
       
   const{text}=req.body;
   if(!text?.trim()){

    return res.status(400).json({message:"Text is required"});
   }
    


   const user =await User.create({
           sender:"user",
           text
   })
  const botresponses=
   {
    "hello": "Hi there! How can I assist you today?",
    "hi": "Hello! What can I do for you?",
    "hey": "Hey! Need any help?",
    "good morning": "Good morning! Hope you have a great day!",
    "good afternoon": "Good afternoon! How may I help you?",
    "good evening": "Good evening! How can I assist you?",
    "how are you": "I'm just a bot, but I'm functioning perfectly!",
    "what is your name": "I'm your friendly chatbot created to help you.",
    "who created you": "I was created by a MERN stack developer.",
    "what can you do": "I can answer your questions and help with common tasks.",
    "help me": "Sure! Tell me what you need help with.",
    "thank you": "You're very welcome!",
    "thanks": "Glad to help!",
    "bye": "Goodbye! Have a nice day.",
    "see you later": "See you later! Take care!",
    "good night": "Good night! Sleep well.",
    "what is mern stack": "MERN stack stands for MongoDB, Express.js, React, and Node.js.",
    "what is javascript": "JavaScript is a programming language used to create dynamic web content.",
    "what is nodejs": "Node.js is a JavaScript runtime built on Chrome's V8 engine.",
    "what is react": "React is a JavaScript library for building user interfaces.",
    "what is expressjs": "Express.js is a web framework for Node.js to build APIs and web apps.",
    "what is mongodb": "MongoDB is a NoSQL database used to store data in JSON-like format.",
    "can you help me with coding": "Absolutely! What language or problem are you working on?",
    "what is a function": "A function is a block of code designed to perform a particular task.",
    "what is an array": "An array is a collection of elements stored at contiguous memory locations.",
    "what is object oriented programming": "OOP is a programming paradigm based on objects and classes.",
    "how to connect to a database": "You can use a database driver like mongoose for MongoDB in Node.js.",
    "what is api": "An API (Application Programming Interface) allows communication between software components.",
    "what is http": "HTTP is the protocol used for transferring data over the web.",
    "what is json": "JSON (JavaScript Object Notation) is a lightweight data-interchange format.",
    "what is frontend": "Frontend is the part of a web application that users interact with.",
    "what is backend": "Backend is the part of a web app that handles logic, database, and server.",
    "what is full stack": "Full Stack development includes both frontend and backend development.",
    "how to install node modules": "Run `npm install module_name` to install node modules.",
    "what is npm": "npm is a package manager for JavaScript and Node.js.",
    "how to start a project": "Initialize your project using `npm init` and install dependencies.",
    "what is git": "Git is a version control system to manage your code history.",
    "how to push code to github": "Use `git add .`, `git commit -m 'message'`, and `git push origin main`.",
    "how to create a branch": "Use `git checkout -b branch_name` to create a new branch.",
    "how to merge branches": "Use `git merge branch_name` to merge a branch into the current one.",
    "what is css": "CSS is used to style HTML elements in a web page.",
    "what is html": "HTML is the markup language to structure content on the web.",
    "what is responsive design": "Responsive design makes web pages look good on all devices.",
    "what is version control": "Version control helps you track and manage changes in code.",
    "what is debugging": "Debugging is the process of finding and fixing errors in code.",
    "what is an error": "An error is a problem in the code that prevents it from running properly.",
    "what is a bug": "A bug is a flaw in the code that causes unexpected behavior.",
    "how to deploy app": "You can deploy your app using services like Render, Vercel, or Heroku.",
    "what is a database schema": "A schema defines the structure of a database, like tables and fields.",
    "how to create a rest api": "Use Express.js to create routes that handle HTTP requests and responses.",
    "what is a callback": "A callback is a function passed as an argument to another function.",
    "what is promise": "A promise handles asynchronous operations in JavaScript.",
    "my name is tushar":"ha to me kya karu lavde "
}



const normalizedText = text.toLowerCase().trim();

  const botresponse= botresponses[normalizedText] || "I'm sorry, I don't understand. Can you please rephrase?";

const bot= await Bot.create({
    text :botresponse
})

return res.status(200).json({
    userMessage:user.text,
    botMessage:bot.text
})
    }catch(error){
console.log("error in message controller",error);
return res.status(500).json({message:"Internal server error"});
    }
}



