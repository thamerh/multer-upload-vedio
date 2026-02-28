import jwt from 'jsonwebtoken';

// Middleware to protect routes and verify the JWT token
export const authorize = (roles = []) => {
    return (req, res, next) => {
        const token = req.headers['authorization']?.split(' ')[1]; // Extract token from Authorization header

        if (!token) {
            return res.status(403).json({ message: 'Access denied. No token provided.' });
        }

        // Verify the token
        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) {
                return res.status(403).json({ message: 'Invalid or expired token.' });
            }

            // Attach user data to the request object for further use
            req.user = decoded;

            // If roles are provided, check if the user has the required role(s)
            if (roles.length && !roles.includes(decoded.role)) {
                return res.status(403).json({ message: 'You do not have permission to access this resource.' });
            }

            // If everything is fine, proceed to the next middleware or route handler
            next();
        });
    };
};
