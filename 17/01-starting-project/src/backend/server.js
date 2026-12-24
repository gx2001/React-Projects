import express from 'express';
import cors from 'cors';
import { saveUser ,getAllUsers } from './saveUser.js';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/signup', (req, res) => {
  saveUser(req.body);
  res.json({ message: 'User saved!' });
});

app.get('/', (req, res) => {
  res.send('API is running!');
});

app.get('/api/users', (req, res) => {
  const users = getAllUsers();
  res.json(users);
});

app.listen(3001, () => {
  console.log('Server running on http://localhost:3001');
});