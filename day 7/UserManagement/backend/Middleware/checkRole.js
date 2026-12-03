const checkRole = (req, res, next) => {
    const role = req.body?.role;
    if (role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied' });
    }
};

export default checkRole;