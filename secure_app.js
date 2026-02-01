const express = require("express");
const bodyParser = require("body-parser");
const { JSDOM } = require("jsdom");
const createDOMPurify = require("dompurify");

const window = new JSDOM("").window;
const DOMPurify = createDOMPurify(window);

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

let messages = [];

app.get("/", (req, res) => {
    const output = messages.map(m => `<li>${m}</li>`).join("");

    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>XSS Demo - Secure</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                background: #f4f6f8;
            }
            .container {
                width: 500px;
                margin: 60px auto;
                background: white;
                padding: 25px;
                border-radius: 8px;
                box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            }
            h2 {
                text-align: center;
                color: #2c7a2c;
            }
            input {
                width: 100%;
                padding: 10px;
                margin-top: 10px;
            }
            button {
                width: 100%;
                padding: 10px;
                background: #28a745;
                color: white;
                border: none;
                margin-top: 10px;
                cursor: pointer;
            }
            ul {
                margin-top: 20px;
            }
            li {
                background: #e8f5e9;
                padding: 8px;
                margin-bottom: 5px;
                border-radius: 4px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h2>Secure Message Board</h2>
            <form method="POST" action="/post">
                <input name="message" placeholder="Enter your message" />
                <button type="submit">Post Message</button>
            </form>
            <ul>${output}</ul>
        </div>
    </body>
    </html>
    `);
});

app.post("/post", (req, res) => {
    // ✅ Secure: sanitize input
    const cleanMessage = DOMPurify.sanitize(req.body.message);
    messages.push(cleanMessage);
    res.redirect("/");
});

app.listen(3000, () => {
    console.log("Secure server running on http://localhost:3000");
});

