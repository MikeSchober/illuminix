'use strict';

import express from 'express';
import ejs from 'ejs';
import helmet from 'helmet';

const app = express();

const port = process.env.PORT || 5000;

app.set('view engine', 'ejs');
app.set('views', import.meta.dirname + '/views');

app.use(helmet());

app.use(express.static(import.meta.dirname + '/public'));
app.use(express.json());


app.get('/', (req, res, next) => {
    res.render('index');
});

/*
app.get('/privacy', rateLimit, (req, res) => {
    res.render(`newprivacy`);
});

app.get('/terms', rateLimit, (req, res) => {
    res.render(`newterms`);
});
*/

app.listen(port, () => {
    console.log(`server started on port ${port}`);
});


app.use((req, res, next) => {
    res.status(404).render('notfound');
});

app.use((err, req, res, next) => {
    res.status(500).render('error');
});