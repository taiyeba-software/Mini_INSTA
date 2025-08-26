require("dotenv").config();
const app = require('./src/app');
 const connectDB = require('./src/db/db');
connectDB();


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
// in this file we are connecting to the database and starting the server
// we are importing the app from src/app.js and the connectDB function from src/db/db.js  
// we are calling the connectDB function to connect to the database
