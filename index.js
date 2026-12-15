'use strict';

import express from 'express';
import ejs from 'ejs';
import helmet from 'helmet';

const app = express();

// const port = process.env.PORT || 5000;
const port = 5000;

app.set('view engine', 'ejs');
app.set('views', import.meta.dirname + '/views');

app.use(helmet());

app.use(express.static(import.meta.dirname + '/public'));
app.use(express.json());


app.get('/', (req, res, next) => {
    res.render('index');
});

app.listen(port, () => {
    console.log(`server started on port ${port}`);
});

//need to add error handling