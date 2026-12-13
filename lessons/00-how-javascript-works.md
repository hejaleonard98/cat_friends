# Lesson 0: How JavaScript works with your page

[← Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 1 →](01-make-a-button-respond.md)

This lesson has no feature to build. It explains the basic ideas that every later lesson depends on. Read it once now, and come back to it whenever something feels confusing.

---

## 1. Three languages, three jobs

You already know two of the three languages of the web:

| Language | Its job | In Cat Friends |
|---|---|---|
| **HTML** | *What is on the page*: the content and its structure | The cards, names, pictures, buttons |
| **CSS** | *How it looks* | The blue buttons, rounded corners, shadows, layout |
| **JavaScript** | *What it does*: behaviour | Nothing yet! The buttons don't do anything |

HTML and CSS describe a page that sits still. JavaScript is a real programming language: it can make decisions ("if this cat is already your friend, then..."), remember things ("Penny has 135 friends now"), react to what the user does ("when this button is clicked..."), and change the page while it is open.

## 2. Where JavaScript runs

Your JavaScript runs **inside the browser**, on the computer of the person viewing the page. When the browser opens `index.html`:

1. It reads the HTML from top to bottom.
2. When it sees `<link rel="stylesheet" href="style.css">`, it loads your CSS.
3. When it sees `<script src="script.js">`, it loads your JavaScript and **runs it, from the first line to the last**.

After the script has run to the end, your code is not "finished" for good. Some of it (like "when this button is clicked, do this") waits in the background and runs later, every time the thing happens. You'll see exactly how in Lesson 1.

## 3. The DOM: the page as a tree of objects

This is the most important idea in this lesson.

When the browser reads your HTML, it doesn't just show it. It builds a **tree of objects** in memory, one object for every element. This tree is called the **DOM** (Document Object Model). Here is part of the tree for your page:

```
document
└── html
    ├── head
    │   ├── title  "Cat Friends"
    │   └── ...
    └── body
        ├── header.header
        │   ├── h1.pageTitle  "Cat Friends"
        │   ├── hr
        │   └── p.pageSubtitle  "Make feline friends easy, meow!"
        └── main
            └── section.articles
                ├── article                      ← Penny's card
                │   └── div.profileCard
                │       ├── div.profilePic
                │       │   └── a
                │       │       └── img
                │       ├── div.profileName
                │       │   └── h2.nameText  "Penny"
                │       ├── div.profileDesc
                │       │   └── p.profileText  "I'm Penny and..."
                │       ├── div.friendCount
                │       │   └── p.fCountText  "134 Friends"
                │       └── div.profileButtons
                │           ├── button.friendsButton  "🐈 Be Friends"
                │           ├── button.patButton  "😻 Send a headpat"
                │           └── button.meowButton  "🎧 Listen to my meow"
                ├── article                      ← Fatty's card
                │   └── ...
                └── article                      ← Manuel's card
                    └── ...
```

(`h1.pageTitle` means "an `h1` element with the class `pageTitle`", the same way you'd write it in CSS.)

Some words you'll see a lot:

- Each box in the tree is an **element** (or *node*).
- An element inside another one is its **child**. The element around it is its **parent**. `div.profileButtons` is the parent of the three buttons; the buttons are its children.
- **`document`** is the top of the tree. It represents the whole page.

**JavaScript works on this tree, not on your `index.html` file.** When your code changes a button's text, it changes the object in the tree, and the browser immediately redraws the screen to match. Your `index.html` file on disk is never touched. That's why, when you refresh the page, everything goes back to how it was: the browser throws the old tree away and builds a new one from the file. (Lesson 9 shows how to make changes survive a refresh.)

### See the tree yourself

Open your page and press **F12** to open the DevTools. The **Elements** tab shows the live DOM tree. You can click the little triangles to open and close elements. When you hover over an element there, it gets highlighted on the page.

The Elements tab looks like your HTML, but it isn't your file: it's the live tree. Later, when your JavaScript changes things, you'll see the changes appear here.

## 4. The console: talking to JavaScript directly

In the DevTools, open the **Console** tab. Here you can type JavaScript, press Enter, and it runs immediately. The console then shows you the result.

Try these, one at a time. Type them yourself rather than copy-pasting; you'll remember them better.

```js
2 + 2
```
The console answers `4`.

```js
"cat" + "s"
```
The answer is `"cats"`. Text in quotes is glued together by `+`.

```js
document.title
```
This shows `"Cat Friends"`: the text of your page's `<title>`. `document` is the top of the DOM tree, and `.title` means "the title belonging to the document".

```js
document.title = "Dog Friends"
```
Look at your browser tab: its title changed! You just changed the DOM with JavaScript. Now refresh the page. The title is "Cat Friends" again, because the file didn't change.

```js
document.querySelector(".pageTitle").textContent = "Dog Friends"
```
Now the big heading on the page changed. Don't worry about understanding this line yet; it's exactly what Lesson 1 explains. Refresh to undo it.

> **Tip:** press the **↑** key in the console to bring back what you typed before, so you can edit it and run it again.

## 5. How to read JavaScript code

JavaScript has rules about how code is written, just like HTML has tags and CSS has `property: value;`. Here are the basics.

### Statements and semicolons

A program is a list of instructions called **statements**. They usually run one after the other, top to bottom. Each statement normally ends with a semicolon `;`, like a full stop at the end of a sentence:

```js
console.log("first");
console.log("second");
```

JavaScript can often guess where the semicolons go if you forget them, but it's good to always write them.

### Comments

Text after `//` (to the end of the line) is a **comment**. JavaScript ignores it; it's a note for humans. For notes over several lines, use `/* ... */`:

```js
// This is a comment
console.log("hi"); // a comment can also go after code

/*
  A longer comment
  over several lines
*/
```

Use comments to explain *why* your code does something. You'll thank yourself later.

### Capital letters matter

JavaScript is **case-sensitive**: `document.querySelector` works, but `document.queryselector` or `Document.querySelector` give an error. The same goes for your own names: `friendCount` and `friendcount` are two different things.

### Brackets come in pairs

Every opening bracket needs a matching closing bracket: `(` and `)`, `{` and `}`, `[` and `]`. Quotes come in pairs too: `"..."`, `'...'` or `` `...` ``. Most JavaScript errors you'll make as a beginner are missing or extra brackets. Your editor helps: in VS Code, putting the cursor next to a bracket highlights its partner.

### Spaces and new lines

JavaScript mostly doesn't care about spaces, tabs and line breaks. These two are the same to the computer:

```js
if (isFriend) { console.log("yes"); }

if (isFriend) {
  console.log("yes");
}
```

The second one is much easier for *you* to read. Indent the code inside `{ }` by two spaces (or one tab), like you do with nested HTML.

### The dot means "belonging to"

`document.title` means "the `title` that belongs to `document`". `console.log` means "the `log` that belongs to `console`". You'll read chains like `card.querySelector(".nameText").textContent` from left to right: start at `card`, use its `querySelector`, and take the `textContent` of whatever that found.

### Parentheses after a name mean "do it"

`console.log("hi")` doesn't just name `log`; the parentheses **run** it. Whatever is inside the parentheses is handed to it to work with. Things you can run like this are called **functions**. Lesson 1 explains them properly.

## 6. Values and their types

Every piece of data in JavaScript is a **value**, and every value has a **type**. You'll meet these types in the first few lessons:

| Type | Examples | Used for |
|---|---|---|
| **string** (text) | `"Penny"`, `'meow'`, `` `134 Friends` `` | Names, descriptions, any text |
| **number** | `134`, `0`, `-1`, `0.5` | Counting and maths |
| **boolean** | `true`, `false` | Yes/no questions: "is this cat my friend?" |
| **undefined** | `undefined` | "There's nothing here" |
| **null** | `null` | "There's deliberately nothing here" |
| **object** | elements, lists, `{ name: "Penny" }` | Things made of several values |

You can ask JavaScript for a value's type with `typeof`. Try it in the console:

```js
typeof "Penny"   // "string"
typeof 134       // "number"
typeof true      // "boolean"
```

The quotes make all the difference: `134` is a number, but `"134"` is a string that happens to contain digits. Lesson 2 shows why that matters.

## 7. Reading error messages

Sooner or later (usually sooner), you'll see red text in the console. Don't panic: **errors are the browser trying to help you**. Here's a typical one:

```
Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')
    at script.js:4:8
```

Take it apart piece by piece:

- **`TypeError`** is the kind of error. You'll mostly see three kinds:
  - `SyntaxError`: the code is written wrong (often a missing bracket or quote). JavaScript couldn't even understand it, so **none of the file runs**.
  - `ReferenceError`: you used a name that doesn't exist, often a typo (`buton` instead of `button`).
  - `TypeError`: you tried to do something with a value that it can't do. For example, you asked `null` for something; `null` has nothing.
- **`Cannot read properties of null (reading 'addEventListener')`** is the message. Here it says: "you wrote `something.addEventListener`, but `something` was `null`."
- **`script.js:4:8`** is where it happened: file `script.js`, line 4, character 8. **Click it** in the console and the browser jumps straight to that line.

When something doesn't work, check the console first. Each lesson has a "Common mistakes" section with the errors you're most likely to see and what they mean.

## 8. How to work through the lessons

- **Type the code yourself.** Don't copy-paste. Typing makes you read every character and notice details like brackets and quotes.
- **Test after every small step.** Save, refresh the browser, check the console. If something breaks, you know it was the last thing you changed.
- **Use `console.log` everywhere.** If you're not sure what a variable contains, print it. Professional programmers do this all day.
- **Experiment.** Change things to see what happens. Break things on purpose. You can always undo with `git`.
- **Don't move on until it makes sense.** Each lesson ends with "Check your understanding" questions. If you can't answer them, re-read the lesson or ask Claude.

---

## Check your understanding

Try to answer each question before opening the answer.

<details>
<summary>1. When your JavaScript changes the text of a button, does your <code>index.html</code> file change?</summary>

No. JavaScript changes the DOM, the tree of objects that the browser built from your file. The file stays the same, which is why refreshing the page undoes every change.
</details>

<details>
<summary>2. What is the difference between <code>134</code> and <code>"134"</code>?</summary>

`134` is a number; you can do maths with it. `"134"` is a string (text) that happens to contain the characters 1, 3 and 4.
</details>

<details>
<summary>3. You see <code>Uncaught SyntaxError: missing ) after argument list</code>. Will the rest of your script still run?</summary>

No. A SyntaxError means JavaScript couldn't understand the file, so none of it runs. Look for a missing `)` near the line number the error gives you.
</details>

<details>
<summary>4. In the DOM tree, what is the parent of Penny's <code>h2.nameText</code>?</summary>

`div.profileName`. It's the element directly around the `h2`.
</details>

---

[Next: Lesson 1, Make a button respond →](01-make-a-button-respond.md)
