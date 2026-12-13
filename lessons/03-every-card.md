# Lesson 3: Make it work on every card

[← Lesson 2](02-count-and-toggle.md) · [Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 4 →](04-headpats.md)

**What you'll build:** all three **Be Friends** buttons work. Each card has its own count and its own friend status, so befriending Penny doesn't change Fatty. Friended buttons turn green.

**What you'll learn:** `querySelectorAll`, lists, loops with `forEach`, arrow functions, searching inside an element, scope, and `classList`.

**Start from:** [your code at the end of Lesson 2](02-count-and-toggle.md#your-code-at-the-end-of-this-lesson). If you wrote practice code that only works for Penny (like the pat counter), delete it now; you'll build better versions in the next lessons.

---

## Part 1: How it works

### 3.1 The problem

`document.querySelector(".friendsButton")` only ever finds the **first** match: Penny's button. Fatty's and Manuel's buttons are never found, so they never get a click listener.

You could copy your code three times and change it for each cat, but that would be a bad idea: three copies means fixing every bug three times, and a fourth cat would need a fourth copy. Programmers have a name for avoiding this: **DRY**, "Don't Repeat Yourself". Instead, you'll write the code **once** and run it **for each card**.

### 3.2 `querySelectorAll`: find every match

```js
const cards = document.querySelectorAll(".profileCard");
```

`querySelectorAll` works like `querySelector`, but returns **all** the matching elements, in page order, as a **list** (its official name is `NodeList`). Try these in the console:

```js
const names = document.querySelectorAll(".nameText");
names.length              // 3 (how many items are in the list)
names[0]                  // Penny's h2
names[0].textContent      // "Penny"
names[1].textContent      // "Fatty"
names[2].textContent      // "Manuel"
names[3]                  // undefined (there's no fourth item)
```

- **`.length`** is how many items the list has.
- **`[0]`, `[1]`, `[2]`** get one item by its position, called its **index**.
- **Indexes start at 0, not 1.** Think of the index as "how many steps from the start": the first item is 0 steps from the start. So the last item's index is always `length - 1`.

If nothing matches, you get an empty list (with `length` 0), not `null`.

### 3.3 `forEach`: do something for every item

A **loop** runs the same code several times. The simplest loop over a list is **`forEach`**:

```js
names.forEach(function (nameElement) {
  console.log(nameElement.textContent);
});
```

This prints:

```
Penny
Fatty
Manuel
```

Here's what happens:

- You hand `forEach` a function (a callback, just like with `addEventListener`).
- `forEach` calls your function **once for each item in the list**, in order. Here, three times.
- Each time, it **gives the current item to your function**. Your function receives it in its **parameter**: the name between the parentheses, `nameElement`. The first time `nameElement` is Penny's `h2`, the second time Fatty's, the third time Manuel's.

**Parameters** are a new idea: they're variables that a function receives from whoever calls it. You choose the name. Writing `function (nameElement)` means "this function expects to be given one value, and inside the function I'll call it `nameElement`." Choose a name that describes one item: for a list of cards, call it `card`.

### 3.4 Arrow functions

From now on you'll write a lot of small functions to hand to other functions. There's a shorter way to write them, called an **arrow function**. These two do the same thing:

```js
function (card) {
  console.log(card);
}

(card) => {
  console.log(card);
}
```

Drop the word `function`, and put an arrow `=>` (equals sign + greater-than sign) between the parameters and the body. Read it as "card *goes to* ...".

With an arrow function, the forEach loop looks like this:

```js
names.forEach((nameElement) => {
  console.log(nameElement.textContent);
});
```

Arrow functions and `function` functions behave a bit differently in some advanced situations, but for everything in these lessons they're the same. Most modern JavaScript uses arrow functions for callbacks, so the rest of the lessons will too.

### 3.5 Searching inside an element

`document.querySelector` searches the **whole page**. But every element also has its own `querySelector`, which only searches **inside that element**:

```js
const fattyCard = document.querySelectorAll(".profileCard")[1];
fattyCard.querySelector(".nameText").textContent   // "Fatty"
```

Even though Penny's `.nameText` comes first on the page, `fattyCard.querySelector` only looks inside Fatty's card, so it finds Fatty's.

That's the key to this lesson: **for each card, look for the button and the count inside that card.**

### 3.6 Scope: each card gets its own variables

Every function call gets its own, private set of the variables created inside it. They exist only inside that function (this is called the variable's **scope**), and they are separate for every call.

`forEach` calls your function three times, once per card. So if you create `friendCount` and `isFriend` *inside* the forEach function, you get **three separate pairs** of variables, one for each card:

```
forEach call 1 (Penny's card):   friendCount = 134, isFriend = false
forEach call 2 (Fatty's card):   friendCount = 12,  isFriend = false
forEach call 3 (Manuel's card):  friendCount = 40,  isFriend = false
```

Each card's click listener is also created inside its own forEach call, so it **remembers the variables of the call it was created in**. Penny's click listener uses Penny's `friendCount`; it can't even see Fatty's. A function that remembers the variables from where it was created is called a **closure**. It's one of JavaScript's most important features, and you've already used it in Lesson 2 without knowing its name.

> Notice the difference with Lesson 2. There, `isFriend` was *outside* the click function so that it would survive between clicks. Now it's *inside the forEach function* (once per card) but still *outside the click function* (so it survives between clicks). Where you create a variable decides who shares it.

### 3.7 `classList`: changing classes

To make friended buttons green, you could change `button.style.backgroundColor` directly. But it's better to let CSS stay in charge of how things look, and have JavaScript only add or remove a class. Then all your styling stays in `style.css`.

Every element has a `classList` with these methods:

```js
element.classList.add("isFriend");           // add the class
element.classList.remove("isFriend");        // remove it
element.classList.toggle("isFriend");        // add it if missing, remove it if present
element.classList.toggle("isFriend", true);  // always add it
element.classList.toggle("isFriend", false); // always remove it
element.classList.contains("isFriend");      // true or false: does it have the class?
```

The other classes on the element stay as they are. `add` doesn't replace `friendsButton`; the button then has both classes.

**`toggle` with two arguments** is especially useful: `toggle("isFriend", isFriend)` means "the button should have the class exactly when `isFriend` is true". That keeps the class in step with your variable, however many times you click.

---

## Part 2: Build it step by step

### Step 1: Rename `button` to `friendButton`

Soon each card will have three buttons in your code, so `button` is too vague. Rename it to `friendButton` everywhere it appears in your code. (In VS Code: put the cursor on the name and press **F2** to rename it everywhere at once.)

### Step 2: Loop over the cards

Find all the cards and loop over them. For now, just print each card, to check it works:

```js
const cards = document.querySelectorAll(".profileCard");

cards.forEach((card) => {
  console.log(card);
});
```

Refresh: you should see three `div.profileCard` elements in the console.

### Step 3: Move your Lesson 2 code into the loop

Cut all your Lesson 2 code and paste it inside the forEach function, in place of the `console.log(card);`. Then change the two searches so they look **inside the card** instead of the whole page:

```js
const friendButton = card.querySelector(".friendsButton");
const countText = card.querySelector(".fCountText");
```

The `let` lines and the `addEventListener` part stay exactly as they were.

Save, refresh, and test: befriend Penny, then Fatty. Each count should change on its own.

### Step 4: Make friended buttons green

Add this at the **end** of `style.css`:

```css
.friendsButton.isFriend {
    background-color: rgb(46, 160, 67);
}
```

`.friendsButton.isFriend` (no space) means "an element with *both* classes". It needs to be at the end of the file: your `.friendsButton:hover` rule is equally specific, and when two rules are equally specific, the later one wins.

Then add this as the last line of the click function:

```js
    friendButton.classList.toggle("isFriend", isFriend);
```

It comes after `isFriend = !isFriend;`, so it uses the *new* value.

---

## Part 3: The finished code, explained

```js
// Find every card on the page
const cards = document.querySelectorAll(".profileCard");

// Run this function once for each card
cards.forEach((card) => {
  // Search INSIDE this card, so we get this card's button and count
  const friendButton = card.querySelector(".friendsButton");
  const countText = card.querySelector(".fCountText");

  // This card's own state (every card gets its own copies)
  let friendCount = parseInt(countText.textContent);
  let isFriend = false;

  friendButton.addEventListener("click", () => {
    if (isFriend) {
      friendCount -= 1;
      friendButton.textContent = "🐈 Be Friends";
    } else {
      friendCount += 1;
      friendButton.textContent = "💔 Unfriend";
    }

    isFriend = !isFriend;
    countText.textContent = `${friendCount} Friends`;
    friendButton.classList.toggle("isFriend", isFriend);
  });
});
```

### What happens, in order

**When the page loads:**

1. `querySelectorAll` finds the three cards and stores the list in `cards`.
2. `forEach` calls your function with **Penny's card**:
   - it finds Penny's button and count (searching only inside her card),
   - creates `friendCount = 134` and `isFriend = false`, Penny's own variables,
   - registers a click listener on Penny's button. This listener remembers Penny's variables.
3. `forEach` calls your function again with **Fatty's card**: it finds his elements, creates a *new* pair of variables (`12` and `false`), and registers a listener on Fatty's button that remembers *those*.
4. The same again for **Manuel's card**.
5. The script ends. There are now three click listeners, each with its own memory.

**When you click Fatty's button:** only Fatty's listener runs. It changes Fatty's `friendCount` (12 → 13) and Fatty's `isFriend`, and updates Fatty's count and button. Penny's and Manuel's variables are untouched.

---

## Common mistakes

**`TypeError: cards.addEventListener is not a function`**
`cards` is a list, not an element. Lists can't listen for clicks; only elements can. Use `forEach` to reach each element.

**Clicking Fatty's or Manuel's button changes Penny's count.**
Inside the loop, you used `document.querySelector` instead of `card.querySelector`. `document` searches the whole page and always finds Penny's elements first.

**Befriending one cat affects the others (the counts get mixed up).**
`let friendCount` and `let isFriend` are *outside* the forEach function, so all three cards share one pair. Move them inside.

**The friended button isn't green.**
- Check that the CSS rule is at the end of `style.css`, after the `:hover` rules.
- Check the spelling: the class in JavaScript (`"isFriend"`) has to match the CSS (`.isFriend`) exactly.
- In the Elements tab, select the button and check whether it has the class.

**`SyntaxError: Unexpected token ')'`** (or similar) after moving code into the loop.
The brackets got mixed up. The forEach ends with `});`, and the addEventListener inside it also ends with `});`. So the end of your file should look like this:

```js
  });   // ← end of addEventListener
});     // ← end of forEach
```

---

## Practice

### Practice 1: Count your cat friends

Add a paragraph under your page subtitle: `<p class="friendTotal">You have 0 cat friends</p>`. Keep it up to date: it should say how many cats you're currently friends with.

<details>
<summary>Hint</summary>

This number is about *all* the cards together, so all three click listeners must share one variable. Where do you have to create it, so that it's shared?
</details>

<details>
<summary>Solution, explained</summary>

Add the paragraph to `index.html`, inside the `<header>` after `.pageSubtitle`. Then, in `script.js`, **above** the forEach:

```js
const friendTotalText = document.querySelector(".friendTotal");
let totalFriends = 0;
```

And inside the click function, after `isFriend = !isFriend;`:

```js
    if (isFriend) {
      totalFriends += 1;
    } else {
      totalFriends -= 1;
    }
    friendTotalText.textContent = `You have ${totalFriends} cat friends`;
```

- `totalFriends` is created **outside** the forEach, so there's only one of it, and all three listeners change the same variable. Compare that with `friendCount`, which is created *inside* the forEach, so each card has its own.
- The check comes after the flip, so `isFriend` being `true` means "we just became friends" (+1), and `false` means "we just unfriended" (-1).

(Your header is a flex row, so the new paragraph appears next to the others. Adjust the CSS however you like.)
</details>

### Practice 2: Click a name to see the description in the console

When you click any cat's name, print its description in the console.

<details>
<summary>Solution, explained</summary>

Inside the forEach:

```js
  const nameText = card.querySelector(".nameText");
  const description = card.querySelector(".profileText");

  nameText.addEventListener("click", () => {
    console.log(description.textContent);
  });
```

It's the same pattern: inside the loop, find the elements *in this card*, then add the listener. Each name's listener remembers its own card's description.
</details>

---

## Check your understanding

<details>
<summary>1. What does <code>querySelectorAll</code> return when nothing matches? And <code>querySelector</code>?</summary>

`querySelectorAll` returns an empty list (`length` 0). `querySelector` returns `null`.
</details>

<details>
<summary>2. A list has 5 items. What is the index of the last one?</summary>

4. Indexes start at 0, so the last index is always `length - 1`.
</details>

<details>
<summary>3. Why does each card have its own <code>friendCount</code>?</summary>

Because `let friendCount` is inside the function passed to `forEach`. `forEach` calls that function once per card, and every call creates its own new variables.
</details>

<details>
<summary>4. What does <code>card.querySelector(".fCountText")</code> do differently from <code>document.querySelector(".fCountText")</code>?</summary>

It only searches inside `card`, so it finds that card's count. The `document` version searches the whole page and always finds Penny's.
</details>

<details>
<summary>5. Why use <code>classList</code> instead of changing the colour with <code>style</code>?</summary>

So that all the styling stays in the CSS file. JavaScript only says "this button is now a friend button", and CSS decides what that looks like. If you want to change the colour later, you only edit the CSS.
</details>

---

## Your code at the end of this lesson

```js
const cards = document.querySelectorAll(".profileCard");

cards.forEach((card) => {
  const friendButton = card.querySelector(".friendsButton");
  const countText = card.querySelector(".fCountText");

  let friendCount = parseInt(countText.textContent);
  let isFriend = false;

  friendButton.addEventListener("click", () => {
    if (isFriend) {
      friendCount -= 1;
      friendButton.textContent = "🐈 Be Friends";
    } else {
      friendCount += 1;
      friendButton.textContent = "💔 Unfriend";
    }

    isFriend = !isFriend;
    countText.textContent = `${friendCount} Friends`;
    friendButton.classList.toggle("isFriend", isFriend);
  });
});
```

And at the end of `style.css`:

```css
.friendsButton.isFriend {
    background-color: rgb(46, 160, 67);
}
```

Commit: `git add .` then `git commit -m "Lesson 3: all cards work"`.

[Next: Lesson 4, Floating headpats →](04-headpats.md)
