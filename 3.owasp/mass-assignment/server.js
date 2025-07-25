
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();
app.use(bodyParser.json());
app.use(cors("*"))

const users = [
  { id: "1234", name: "admin-1", password: "123456789", phone: "091819202122", role: "admin", cashe: "25000" }


];

app.post('/register', (req, res) => {
  const newUser = req.body; // ❌ VULNERABLE: accepts all fields


  users.push(newUser);


  /* 
  // secure way 
    const { phone, name } = req.body; // 
  
    const newUser = { phone, name }
    users.push(newUser);
  
  */


  console.log('Registered user:', newUser);
  res.status(201).json({ message: 'User registered', user: newUser });
});

app.get('/users', (req, res) => {
  res.json(users);
});

app.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});
