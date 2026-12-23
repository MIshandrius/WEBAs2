const express = require('express');
const app = express();
const port = 3000;
const path = require('path');

// middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'main.html'));
});


app.post("/calculate-bmi", (req, res) => {
    const number = Number(req.body.number)

    if(number > 0){
      res.json("Positive")
    }
    else if(number < 0){
      res.json("Negative")
    }
    else{
      res.json("Zero")
    }
});

app.listen(port, () => {
  console.log(`Server running: http://localhost:${port}`);
});
