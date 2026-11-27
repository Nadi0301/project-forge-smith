const validPassword = 'ch4ng3m3';
const validUsername = 'Hagar';
const validLoginBody = { username: validUsername, password: validPassword };

const existingUser = {
  id: 1,
  username: validUsername,
  password: '$2a$10$lQGsGScdxhjGRuYVJX3PX.347IWLNiSk6hOiMmjxlzLEI32lg5LMW', 
  name: 'user1',
  vocation: 'Guerreiro',
  level: 10
};

const existingUserWithWrongPasswordBody = { username: validUsername, password: 'wrong_password' };

const noEmailLoginBody = { username: '', password: validPassword };
const noPasswordLoginBody = { username: validUsername, password: '' };

const notExistingUserBody = { username: 'notfound@email.com', password: validPassword };

export default {
  validLoginBody,
  existingUser,
  existingUserWithWrongPasswordBody,
  noEmailLoginBody,
  noPasswordLoginBody,
  notExistingUserBody,
};