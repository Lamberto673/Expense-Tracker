import express from 'express'

const PORT= 8000;
const app = express();

// Body Parser 
app.use(express.json())

app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`)
})
