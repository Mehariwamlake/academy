import jwksClient from 'jwks-rsa';
import jwt from 'jsonwebtoken';

// Configure JWKS client
const client = jwksClient({
  jwksUri: 'https://clerk.techvision.edu.et/.well-known/jwks.json', // Replace with your Clerk JWKS endpoint
});

// Function to get the signing key
function getKey(header, callback) {
  client.getSigningKey(header.kid, (err, key) => {
    if (err) {
      console.error('Error fetching key:', err);
      return callback(err);
    }
    const signingKey = key.getPublicKey();
    callback(null, signingKey);
  });
}

// Function to verify JWT
export function verifyToken(token) {
  return new Promise((resolve, reject) => {
    jwt.verify(token, getKey, {
      algorithms: ['RS256'], // Algorithm used by Clerk
    }, (err, decoded) => {
      if (err) {
        return reject(err);
      }
      resolve(decoded);
    });
  });
}
