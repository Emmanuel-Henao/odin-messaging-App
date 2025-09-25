// Mi App woh(app.js)
const express  = require('express');
const path     = require('path');
const session  = require('express-session');
const passport = require('passport');
const flash    = require('connect-flash')
const app      = express();

const PORT = 3000;
const router = require('./router/appRouter');

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: 'true'}));

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

app.use(session({ secret: 'cats', resave: false, saveUninitialized: false}));

require('./config/passportConfig');
app.use(flash())
app.use(passport.initialize());
app.use(passport.session());

app.use("/", router)

app.listen(PORT, () => {
    console.log(`el servidor esta escuchando en el puerto http://localhost:${PORT}`);
    
})

