const express = require("express");
const path = require("path");
const projects = require("./data/projects.json");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => res.render("home", { projects }));
app.get("/about", (req, res) => res.render("about"));
app.get("/contact", (req, res) => res.render("contact"));

// /portfolio or /portfolio?category=Web Dev
app.get("/portfolio", (req, res) => {
  const selected = req.query.category || "All";
  const list = selected === "All" ? projects : projects.filter(p => p.category === selected);
  res.render("portfolio", { projects: list, selected });
});

// Specific project page: /project/project-1
app.get("/project/:id", (req, res) => {
  const project = projects.find(p => p.id === req.params.id);
  if (!project) return res.status(404).render("404");
  res.render("project", { project });
});

app.use((req, res) => res.status(404).render("404"));

app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
