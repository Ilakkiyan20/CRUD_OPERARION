const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Import router
const studentRouter = require('./routers/studentRouters');

// Routes
app.use('/students', studentRouter);

app.get('/', (req, res) => {
    res.send('Student management API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
