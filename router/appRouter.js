// Mi App woh(appRouter.js)
const { Router }= require('express');
const router = Router();

const controlador = require('../controllers/controlador');
const passport = require('passport');

function  isAuthenticated(req, res, next){
    if(req.isAuthenticated()) return next;
    res.redirect('/')
}

router.get('/', controlador.pgInicio);
router.get('/registro', controlador.pgRegistro);
router.get('/login', controlador.pgLogin);
router.get('/woh', controlador.pgWoh);
router.get('/logout', controlador.CerrarSession);
router.get('/api/usuarios', controlador.getUsuarios);
router.get('/api/contenido', controlador.getContenido);
router.get('/editar', controlador.editar);

router.post('/registro', controlador.registro);
router.post('/login', 
    passport.authenticate('local', {
    successRedirect: '/woh',
    failureRedirect: '/login',
    failureFlash   : true,
}));
router.post('/woh', controlador.contenido)
router.post('/actualizar-imagen', controlador.actualizarAvatar)

module.exports= router;