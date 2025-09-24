const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/github-account-data", (req, res) => {
  fetch("https://api.github.com/users/ImJay23")
  .then((data)=> data.json())
  .then((data)=> res.json(data))
  .catch(error => {
      console.error("Error fetching GitHub data:", error);
      res.status(500).json({ error: "Failed to fetch GitHub account data" });
    })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
