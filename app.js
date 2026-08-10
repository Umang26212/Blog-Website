const express = require("express");
const path = require("path");

const app = express();


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));



const blogs = [
    {
        id: 1,
        title: "Getting Started with HTML",
        author: "Umang",
        content: "HTML is the foundation of every website. It provides the basic structure using elements such as headings, paragraphs, images, links, tables, and forms. Every web developer should master HTML before moving to CSS and JavaScript. A strong understanding of HTML makes it easier to build accessible, responsive, and well-structured websites. It is the first step toward becoming a frontend or full-stack developer.",
        views: 120,
        date: "10 Aug 2026"
    },
    {
        id: 2,
        title: "Why CSS is Important",
        author: "Umang",
        content: "CSS transforms plain HTML pages into beautiful and responsive websites. It controls colors, fonts, spacing, layouts, animations, and responsiveness. Modern websites rely on Flexbox and CSS Grid to create professional layouts. Learning CSS allows developers to improve user experience and build websites that look great on desktops, tablets, and mobile devices.",
        views: 98,
        date: "09 Aug 2026"
    },
    {
        id: 3,
        title: "My Journey Learning Express.js",
        author: "Umang",
        content: "When I first started learning Express.js, routing and middleware seemed difficult to understand. After creating several small projects, I realized that Express simplifies backend development. Building applications helped me understand request handling, rendering EJS templates, serving static files, and processing forms. The best way to learn Express is by practicing through projects instead of only watching tutorials.",
        views: 210,
        date: "08 Aug 2026"
    }
];



app.get("/", (req, res) => {
    res.render("index", { blogs });
});

app.get("/blogs", (req, res) => {
    res.render("index", { blogs });
});

app.get("/create", (req, res) => {
    res.render("create");
});

app.get("/blogs/:id", (req, res) => {

    let { id } = req.params;

    let blog = blogs.find((b) => b.id == id);

    if (!blog) {
        return res.send("Blog not found!");
    }

    res.render("show", { blog });
    blog.views++;
});

app.post("/blogs", (req, res) => {

    let { title, author, content } = req.body;

    let newBlog = {
        id: blogs.length + 1,
        title,
        author,
        content,
        views: 0,
        date: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        })
    };

    blogs.unshift(newBlog);

    res.redirect("/blogs");
});

app.get("/blogs/:id/edit", (req, res) => {

    let { id } = req.params;

    let blog = blogs.find((b) => b.id == id);

    if (!blog) {
        return res.send("Blog not found!");
    }

    res.render("edit", { blog });

});

app.post("/blogs/:id/edit", (req, res) => {

    let { id } = req.params;

    let blog = blogs.find((b) => b.id == id);

    if (!blog) {
        return res.send("Blog not found!");
    }

    blog.title = req.body.title;
    blog.author = req.body.author;
    blog.content = req.body.content;

    res.redirect(`/blogs/${id}`);

});

app.post("/blogs/:id/delete", (req, res) => {

    let { id } = req.params;

    let index = blogs.findIndex((blog) => blog.id == id);

    if (index !== -1) {
        blogs.splice(index, 1);
    }

    res.redirect("/blogs");

}); 

const port = 8080;

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});