const express = require('express');
const cors = require('cors');
const leadRoutes = require('./routes/leadRoutes');

const app = express();
app.use(express.json());
app.use(cors());

app.use('/leads', leadRoutes);

app.listen(7008, () => {
    console.log('Server is running on port 7008');
});
