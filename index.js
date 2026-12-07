import express from "express"

const app = express()
app.set("view engine", "ejs")
app.use(express.static('public'))

app.get("/", (req, res) => {
    res.render("index", { title: "geforce" })
})

app.get("/games", (req, res) => {
    res.render("games")
})

app.get("/games/desi", (req, res) => {
    res.render("desi")
})

app.get("/games/backhand", (req, res) => {
    res.render("backhand")
})

app.listen(6969, () => {
    console.log("Elindult a hammond szerver")
})