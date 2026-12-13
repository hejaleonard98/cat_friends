# Learning JavaScript with Cat Friends

You built Cat Friends with HTML and CSS. In these lessons you'll turn it into a working app with JavaScript, one feature at a time. By the end, the cards are built from data, all the buttons work, friendships are saved, you can add your own cats, and new cats load from the internet.

No JavaScript knowledge is needed: every new idea is explained before you use it.

## The lessons

| # | Lesson | What you build | What you learn |
|---|---|---|---|
| 0 | [How JavaScript works with your page](lessons/00-how-javascript-works.md) | Nothing yet: the basics everything else builds on | The DOM, the console, reading code, types, reading error messages |
| 1 | [Make a button respond](lessons/01-make-a-button-respond.md) | Clicking **Be Friends** changes the text | Connecting a script, `console.log`, `const`, `querySelector`, functions, events, `textContent` |
| 2 | [Count friends and toggle](lessons/02-count-and-toggle.md) | The count goes up and down; the button toggles | `let`, numbers vs. strings, `parseInt`, template strings, booleans, `if`/`else`, state |
| 3 | [Make it work on every card](lessons/03-every-card.md) | All three cards work on their own | `querySelectorAll`, `forEach`, arrow functions, scope, `classList` |
| 4 | [Floating headpats](lessons/04-headpats.md) | A 😻 floats up from the picture | `createElement`, `append`/`remove`, `Math.random`, `setTimeout`, CSS animations |
| 5 | [Meows](lessons/05-meows.md) | Each cat plays its own meow | Objects, dot vs. bracket notation, `undefined`, `new`, `Audio` |
| 6 | [Keyboard controls](lessons/06-keyboard.md) | Escape and the arrow keys control the lightbox | Keyboard events, the event object, arrays, `indexOf`, `%`, `&&`, early `return` |
| 7 | [Build the cards from data](lessons/07-cards-from-data.md) | The HTML cards are generated from a list of cats | Arrays of objects, `return`, `map`, `join`, `innerHTML` |
| 8 | [One source of truth](lessons/08-one-source-of-truth.md) | One click listener for every button | Bubbling, delegation, `closest`, `dataset`, `find`, the ternary, "change the data, then render" |
| 9 | [Remember friendships](lessons/09-remember-friendships.md) | Friendships survive a refresh | `localStorage`, JSON, `null`, `try`/`catch` |
| 10 | [Add your own cats](lessons/10-add-your-own-cats.md) | A form for adding cats | Forms, `submit`, `preventDefault`, `FormData`, validation, XSS and escaping |
| 11 | [Find new friends on the internet](lessons/11-find-new-friends.md) | Random cats load from an online API | APIs, `fetch`, promises, `async`/`await`, error handling, loading states |
| 12 | [Final challenges](lessons/12-final-challenges.md) | Stats, search, sort, delete, dark mode, a `<dialog>` lightbox, modules | Putting it all together on your own |

## How each lesson works

Every lesson has the same parts:

1. **How it works**: every new concept, explained with small examples you can try in the console.
2. **Build it step by step**: the feature is built in small steps. After each step, you save, refresh and check that it works.
3. **The finished code, explained**: the complete code with comments, and a walkthrough of what happens, in order, when the page loads and when you click.
4. **Common mistakes**: the errors you're most likely to see, what they mean, and how to fix them.
5. **Practice**: small exercises to do on your own, with explained solutions hidden until you click.
6. **Check your understanding**: questions to test yourself before moving on.
7. **Your code at the end of this lesson**: so you can compare, or catch up.

## Tips

- **Go in order.** Each lesson builds on the code from the one before.
- **Type the code yourself** instead of copy-pasting. You'll notice the details (brackets, quotes, capitals) and remember much more.
- **Keep the console open** (F12 → Console). Red text tells you what went wrong and on which line.
- **Commit after every lesson** so you can always go back and compare:
  ```
  git add .
  git commit -m "Lesson 2: friend toggle"
  ```
- **Ask for a review.** When you finish a lesson, or get stuck, ask Claude to read your `script.js`.
- **Live Server (recommended, needed for Lesson 12's modules challenge):** install the **Live Server** extension in VS Code, right-click `index.html`, and choose *Open with Live Server*. The page reloads automatically every time you save.

## Cheat sheet

| Concept | Example | Lesson |
|---|---|---|
| Print to the console | `console.log("count is", count)` | 1 |
| Variables | `const x = 1;` (never changes) / `let y = 2;` (can change) | 1, 2 |
| Find one element / all of them | `document.querySelector(".a")` / `document.querySelectorAll(".a")` | 1, 3 |
| Search inside an element | `card.querySelector(".nameText")` | 3 |
| React to events | `el.addEventListener("click", () => { ... })` | 1 |
| Change text | `el.textContent = "Hi"` | 1 |
| Functions | `function name(input) { return output; }` | 1, 7 |
| Text → number | `parseInt("134 Friends")` → `134` | 2 |
| Template strings | `` `${name} has ${count} friends` `` | 2 |
| Conditions | `if (a === b) { } else if (...) { } else { }` | 2 |
| Combine conditions | `a && b` (and), `a \|\| b` (or), `!a` (not) | 2, 6 |
| Short if/else | `isFriend ? "Unfriend" : "Be Friends"` | 8 |
| Loop over a list | `list.forEach((item) => { ... })` | 3 |
| CSS classes | `el.classList.add / remove / toggle / contains` | 3 |
| Create / add / remove elements | `document.createElement("span")`, `parent.append(el)`, `el.remove()` | 4 |
| One style | `el.style.left = "50%"` | 4 |
| Random | `Math.random()`, `Math.floor(Math.random() * n)` | 4 |
| Later | `setTimeout(() => { ... }, 1000)` | 4 |
| Objects | `cat.name`, `cat["name"]`, `lookup[variable]` | 5 |
| Keys | `event.key === "Escape"` | 6 |
| Arrays | `arr[0]`, `arr.length`, `arr.push(x)`, `arr.indexOf(x)` | 6, 7 |
| Array methods | `arr.map(fn)`, `arr.filter(fn)`, `arr.find(fn)`, `arr.sort(fn)`, `arr.join("")` | 7, 8, 12 |
| Build HTML | `el.innerHTML = "<h2>Hi</h2>"` (escape user data!) | 7, 10 |
| Walk up the tree | `el.closest("article")` | 8 |
| Data attributes | `<div data-id="x">` → `el.dataset.id` | 8 |
| Save in the browser | `localStorage.setItem(key, JSON.stringify(data))` | 9 |
| Load from the browser | `JSON.parse(localStorage.getItem(key))` | 9 |
| Handle errors | `try { } catch (error) { } finally { }`, `throw new Error("...")` | 9, 11 |
| Forms | `event.preventDefault()`, `new FormData(form).get("name")` | 10 |
| Download data | `const res = await fetch(url); const data = await res.json();` | 11 |
