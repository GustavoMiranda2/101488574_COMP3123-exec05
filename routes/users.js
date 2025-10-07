
const express = require('express');
const fs = require('fs');
const path = require('path');

const routerUser = express.Router();
const userFile = path.join(__dirname, '..', 'user.json');


function readUserFile() {
  const raw = fs.readFileSync(userFile, 'utf-8'); 
  return JSON.parse(raw);
}


routerUser.get('/profile', (req, res, next) => {
  try {
    const user = readUserFile();
    res.json(user);
  } catch (err) {
    next(err);
  }
});

routerUser.post('/login', (req, res, next) => {
  try {
    const { username, password } = req.body || {};
    const user = readUserFile();

    if (username !== user.username) {
      return res.json({ status: false, message: 'User Name is invalid' });
    }
    if (password !== user.password) {
      return res.json({ status: false, message: 'Password is invalid' });
    }
    return res.json({ status: true, message: 'User Is valid' });
  } catch (err) {
    next(err);
  }
});

routerUser.get('/logout/:username', (req, res) => {
  const { username } = req.params;
  res.send(`<b>${username} successfully logged out.</b>`);
});

module.exports = routerUser;
