import express from 'express'


const app = express();


app.get('/', (req, res) => {
   
    res.json({ message: 'Hello World!' });
});

export default app;


//BWinB3RS44OseyJB

// mongodb+srv://aggarwalrishika468_db_user:BWinB3RS44OseyJB@cluster0.0tvfz15.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0