import express from 'express'
import cors from 'cors'
import UserModel from './models/UserSchema.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { connectdb } from './database/database.js'

const app = express()
dotenv.config()
connectdb()

const PORT = process.env.PORT || 2000
const JWT_SECRET = process.env.JWT_SECRET

app.use(cors());

app.use(express.json())

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

app.get('/', (req, res) => {
    res.send('Hello World!')
})


// Signup Route
app.post('/signup', async (req, res) => {
  const { name, email, mobile, password } = req.body;

  try {
    const oldUser = await UserModel.findOne({ email });
    if (oldUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await UserModel.create({
      name,
      email,
      mobile,
      password: hashedPassword,
    });

    return res.status(201).json({ message: 'Signup successful', user: newUser });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});


// Login Route
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid email or password',
      });
    }
if(await bcrypt.compare(password,user.password)){
  const token = jwt.sign({ email: user.email }, JWT_SECRET);
}

    const token = jwt.sign({ email: user.email }, JWT_SECRET);

    if(res.status(201)) {
      return res.send({ status: 'ok', data: token });
    } else {
      return res.status({ error: 'error' });
    }

  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Something went wrong',
    });
  }
});
