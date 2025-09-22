
const jwt = require('jsonwebtoken');


const secretKey = 'my secret';


const sampleUser = {
  id: '1',
  name: 'student'
 
};


function generateJWT(user) {

  const payload = {
    Id: user.id,
    name: user.name,
  };


  const options = {
    expiresIn: '1h'
  };


  const token = jwt.sign(payload, secretKey, options);
  return token;
}


function verifyJWT(token) {
  try {
   
    const decoded = jwt.verify(token, secretKey);
    return decoded;
  } catch (err) {
    
    console.error('JWT verification failed:', err.message);
    return null;
  }
}


const userToken = generateJWT(sampleUser);
console.log('Generated JWT:', userToken);


const decodedToken = verifyJWT(userToken);
if (decodedToken) {
  console.log('Decoded JWT payload:', decodedToken);
}
