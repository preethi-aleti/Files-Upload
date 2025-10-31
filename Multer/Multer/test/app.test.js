// const request = require('supertest');
// const chai = require('chai');
// const app = require('../app');
// const { expect } = chai;

// console.log("Here I am")


// const VALID_DATA = {
//         username: 'testData',
//         email: 'testData@example.com',
//         password: 'StrongPass1',
//         confirmPassword: 'StrongPass1'
//       };

// const INVALID_USER_NAME = 
//         {username: 'admin',
//         email: 'admin@example.com',
//         password: 'StrongPass1',
//         confirmPassword: 'StrongPass1'
//       };

// const INVALID_EMAIL = {
//         username: 'user123',
//         email: 'invalid-email',
//         password: 'StrongPass1',
//         confirmPassword: 'StrongPass1'
//       }

// describe('POST /register', () => {
//   it('should register user with valid data', async () => {
//     const res = await request(app)
//       .post('/register')
//       .send(VALID_DATA);

//     expect(res.status).to.equal(201);
//     expect(res.body.message).to.equal('User registered successfully!');
//   });

//    it('should fail if username is "admin"', async () => {
//     const res = await request(app)
//       .post('/register')
//       .send(INVALID_USER_NAME);

//     expect(res.status).to.equal(400)
//   });
//   it('shoulf fail is username is lessthan 3',async()=>{
//     const res=await request(app)
//     .post('/register')
//     .send(VALID_DATA.username)
//     expect(res.status).to.equal(200);
//     expect(res.body.message).to.equal("Username is not lessthan 3")
//   })
// });
// describe('User Validation - Username Rules', () =>
//   {
//   it('should fail when username is less than 3 characters', async () => {
//     const shortUsernameData = {
//       ...VALID_DATA,
//       username: 'ab'
//     };
 
//     const res = await request(app)
//       .post('/register')
//       .send(shortUsernameData);
 
//     expect(res.status).to.equal(400);
//     expect(res.body.errors).to.be.an('array');
//     expect(res.body.errors[0].msg).to.equal('Username must be at least 3 characters');
//   });
// });
// describe('Username field in VALID_DATA', () => {
//   it('should have a username with at least 3 characters', () => {
//     expect(VALID_DATA.username).to.be.a('string');
//     expect(VALID_DATA.username.length).to.be.at.least(3);
//   });
// });
