const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

// array to store our posts
let posts = [
  {
    id: uuidv4(),
    username: "Nithin",
    content: "I love coding",
  },
  {
    id: uuidv4(),
    username: "apnacollege",
    content: "Best educating source",
  },
  {
    id: uuidv4(),
    username: "Shradha Khapra",
    content: "Best teacher :) ",
  },
];

app.get("/", (req, res) => {
  res.redirect("/posts");
});

// index route
app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

// add new post route
app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

// add new post
app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id = uuidv4();
  posts.push({ id, username, content });
  res.redirect("/posts");
});

// show post route
app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);

  if (!post) {
    return res.send("Post not found");
  }

  res.render("show.ejs", { post });
});
// update post route
app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newContent = req.body.content;
  let post = posts.find((p) => id === p.id);
  if (!post) {
    return res.send("Post not found");
  }
  post.content = newContent;
  console.log(post);
  res.redirect("/posts");
});

// edit post route
app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);

  if (!post) {
    return res.send("Post not found");
  }

  res.render("edit.ejs", { post });
});

// delete post route
app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
});

// server start
app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
