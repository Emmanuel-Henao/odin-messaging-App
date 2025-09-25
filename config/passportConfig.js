//  Mi App woh(config/passportConfig.js)
const passport = require('passport');
const localStrategy = require('passport-local');
const brcypt = require('bcrypt');
const pool   = require('../db');

passport.use( new localStrategy({ usernameField: 'nombre'}, async (nombre, password, done ) => {
    try {
        const {rows} = await pool.query('SELECT * FROM usuarios WHERE nombre = $1', [nombre]);
        const user= rows[0]; 

        if(!user) return done(null, false, {message: `usuario incorecto ${user}`});

        const match = await brcypt.compare(password, user.password);
        if(!match) return done(null, false, {message: 'contraseña incorrecta'});

        return done(null, user);
    } catch (err) {
        return done(err);
    }
})
);

passport.serializeUser((user, done) => {
    done(null, user.id)
});
passport.deserializeUser(async (id, done) => {
    try {
        const {rows} = await pool.query('SELECT * FROM usuarios WHERE id = $1', [id]);
        const user = rows[0];

        done(null, user)
    } catch (err) {
        done(err)
    }
})