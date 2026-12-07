import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function createToken(user) 
{
  return jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

function serializeUser(user) 
{
  return { id: user._id, name: user.name, email: user.email };
}

export async function register(req, res, next) 
{
  try 
  {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Name, email, and password are required.' });
    if (await User.exists({ email: email.toLowerCase() })) return res.status(409).json({ message: 'An account already exists for that email.' });
    const user = await User.create({ name, email, password });
    res.status(201).json({ token: createToken(user), user: serializeUser(user) });
  } 
  catch (error) 
  { 
    next(error); 
  }
}

export async function login(req, res, next) {
  try 
  {
    const user = await User.findOne({ email: req.body.email?.toLowerCase() });
    if (!user || !(await user.comparePassword(req.body.password || ''))) return res.status(401).json({ message: 'Incorrect email or password.' });
    res.json({ token: createToken(user), user: serializeUser(user) });
  } 
  catch (error) 
  { 
    next(error); 
  }
}