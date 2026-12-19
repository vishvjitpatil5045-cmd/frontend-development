require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Blog = require('./models/Blog');

const samples = [
  {
    title: 'Getting started with MongoDB',
    category: 'Database',
    authorName: 'Demo Author',
    content:
      'MongoDB stores data as flexible JSON-like documents. In this post we connect an Express app to MongoDB with Mongoose, define a schema, and run our first queries.',
  },
  {
    title: 'Why schemas still matter in a document database',
    category: 'Database',
    authorName: 'Demo Author',
    content:
      'Even though MongoDB is schema-flexible, Mongoose schemas give you validation, defaults and a single place that describes your data. That saves a lot of debugging later.',
  },
  {
    title: 'Hashing passwords the right way',
    category: 'Security',
    authorName: 'Demo Author',
    content:
      'Never store plain-text passwords. Use a slow, salted hash such as bcrypt so that a leaked database does not immediately expose every account.',
  },
];

(async () => {
  try {
    await connectDB();
    if (await Blog.countDocuments()) {
      console.log('Blogs already exist - skipping seed.');
    } else {
      await Blog.insertMany(samples);
      console.log(`Seeded ${samples.length} blogs.`);
    }
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
