import { verifyToken } from '../../lib/jwks';

export default async function handler(req, res) {
  try {
    const token = req.headers.authorization?.split(' ')[1]; // Get token from Authorization header

    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    // Verify the token
    const decoded = await verifyToken(token);
    console.log('Decoded JWT:', decoded);

    // Token is valid, proceed with your API logic
    res.status(200).json({ message: 'Token is valid', data: decoded });
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(401).json({ message: 'Unauthorized', error: error.message });
  }
}
