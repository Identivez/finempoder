import jwt from 'jsonwebtoken';
export const requireAuth = (accessSecret) => {
    return (req, res, next) => {
        const auth = req.headers.authorization ?? '';
        const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
        if (!token)
            return res.status(401).json({ error: 'Unauthorized' });
        try {
            const payload = jwt.verify(token, accessSecret);
            if (payload.type !== 'access')
                return res.status(401).json({ error: 'Unauthorized' });
            req.userId = payload.sub;
            req.tokenVersion = payload.tv;
            next();
        }
        catch {
            return res.status(401).json({ error: 'Unauthorized' });
        }
    };
};
