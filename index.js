import express from "express";


const app = express();
const port = 3000;


app.set("views", "./views");
app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.get("/resume", (req, res) => {
  res.render("resume.ejs");
});

app.get("/contact", (req, res) => {
  res.render("contacte.ejs");
});

app.get("/portfolio", (req, res) => {
  res.render("portfolio.ejs");
});

app.get("/skills", (req, res) => {
  res.render("skills.ejs");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
