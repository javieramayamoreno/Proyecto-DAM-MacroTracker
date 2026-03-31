const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/auth.middleware');

router.get('/private', verifyToken, (req, res) => {
  res.json({
    message: 'Ruta protegida accedida con éxito',
    userData: req.user // datos que venían del token
  });
});

module.exports = router;