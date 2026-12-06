import app from './app.js'

const port = process.env.PORT || 5000

app.listen(port, () => {
  console.log(`2TOR API listening at http://localhost:${port}`)
})
