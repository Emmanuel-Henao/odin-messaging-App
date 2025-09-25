// Mi App woh(controlador.js)
const pool   = require('../db');

exports.pgInicio= (req, res ) => {
    try {
        res.render('index');
    } catch (err) {
        res.status(500).send(`Error en index: ${err}`)
        console.error(err);
    } 
};

exports.pgRegistro= (req, res ) => {
    try {
        res.render('registro')
    } catch (err) {
        res.status(500).send(`Error en regsitro: ${err}`)
        console.error(err);
    }
};

exports.pgLogin = (req, res ) => {
    try {
        const mensaje = req.flash('error');
        res.render('login', {mensaje})
    } catch (err) {
        res.status(500).send(`Error en login: ${err}`)
        console.error(err);
    }
}; 

exports.pgWoh = (req, res) => {
    try {
        res.render('woh', {user : req.user})
    } catch (err) {
        res.status(500).send(`Error en Woh: ${err}`)
        console.error(err);
    }
};

exports.registro= async (req, res, next) => {
    try {
        const brcypt = require('bcrypt');
        const saltRounds = 10;
        const contraseñaSifrada = await brcypt.hash(req.body.password, saltRounds);

        await pool.query('INSERT INTO usuarios(nombre, password) VALUES ($1, $2)',[
            req.body.nombre,
            contraseñaSifrada,
        ]);
    res.redirect('/')        
    } catch (err) {
        res.status(500).send(`Error al intentar añadir usuario`)
        return next(err)
    }
};

exports.CerrarSession = (req, res) => {
    req.logout(err => {
        if(err) return next(err);
        res.redirect('/')
    })
};

exports.getUsuarios= async (req, res) => {
    try {
        const query= 'SELECT nombre, avatar FROM usuarios;';
        const result= await pool.query(query);
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener usuarios'})
    }
};

exports.contenido = async (req, res) => {
    try {
        await pool.query('INSERT INTO posts(contenido, enviado_por) VALUES ($1, $2)', [
            req.body.contenido,
            req.user.nombre
        ])
        res.redirect('/woh')
    } catch (err) {
        res.status(500).send(`Errro en subir el mensaje ${err}`);
    }
};

exports.getContenido = async (req, res) => {
    try {
        const query = 'SELECT * FROM posts;';
        const result = await pool.query(query);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({error: 'Error al obtener mensajes'});
    }
};

exports.editar = (req, res) => {
    try {
        res.render('editar')
    } catch (err) {
        res.status(500).send(`Error en editar: ${err}`)
    }
};

exports.actualizarAvatar = async (req, res) => {
    const { imagen } = req.body;
    const userId     = req.user.id;
    try {
        await pool.query('UPDATE usuarios SET avatar = $1 WHERE id = $2', [imagen, userId]);

        res.json({ success: true, redirect: '/woh'})
    } catch (err) {
        res.status(500).json({ success: false, msg: 'Error en el servidor'})
    }
};