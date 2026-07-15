const dotenv = require('dotenv');
dotenv.config();
const express = require('express');

const app = express();
const connectDb = require('./config/connectDb.js');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authRouter = require('./routes/auth.route.js');
const userRouter = require('./routes/user.route.js');
const interviewRouter = require('./routes/interview.route.js');


app.use(cors({
  origin: 'http://localhost:5173', // Update with your frontend URL
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth",authRouter);
app.use("/api/user",userRouter);
app.use("/api/interview",interviewRouter)


const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
connectDb();