const {GoogleGenerativeAI} = require('@google/generative-ai');
require('dotenv').config({path:'.env.local'});

const key = process.env.GEMINI_API_KEY;
console.log('Key exists:', !!key);
console.log('Key preview:', key ? key.substring(0,15) + '...' : 'MISSING');

const genAI = new GoogleGenerativeAI(key);
const model = genAI.getGenerativeModel({model:'gemini-2.0-flash'});

model.generateContent('say hello in one word')
  .then(r => console.log('GEMINI WORKS:', r.response.text()))
  .catch(e => console.log('GEMINI ERROR:', e.message));