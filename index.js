const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.urlencoded({ extended: true })); 
app.use(express.json());

const DATA_FOLDER = process.env.DATA_FOLDER || "data";
const DATA_FILE = path.join(__dirname, DATA_FOLDER, 'story.txt');
const PORT = process.env.PORT || 3000;

function loadStory() {
    try {
        return fs.readFileSync(DATA_FILE, 'utf8');
    } catch (err) {
        return "";
    }
}

app.get("/", (req, res) => {
    const story = loadStory();
    res.send(`
        <form action="/story" method="post">
            <input name="text" type="text" placeholder="enter a text...">
            <button>Add</button>
        </form>
        <pre>${story}</pre>
    `);
});

app.get('/story', (req, res) => {
    const story = loadStory();
    res.send(story);
});

app.post('/story', (req, res) => {
    const { text = "" } = req.body || {};
    fs.appendFileSync(DATA_FILE, text + '\n', 'utf8');
    res.redirect("/");
});

app.get("/err", () => process.exit(1));

app.listen(PORT, () => {
    try {
        fs.mkdirSync(DATA_FOLDER);
    } catch (error) {
        console.error(error);
    }
    console.log(`Todo app listening on http://localhost:${PORT}`);
});
