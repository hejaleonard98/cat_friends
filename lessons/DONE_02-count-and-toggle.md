# Lesson 2: Count friends and toggle

[← Lesson 1](01-make-a-button-respond.md) · [Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 3 →](03-every-card.md)

**What you'll build:** clicking **Be Friends** adds 1 to Penny's real count and changes the button to **"💔 Unfriend"**. Clicking **Unfriend** takes the 1 away and changes it back. It works no matter how many times you click.

**What you'll learn:** `let`, numbers vs. strings, maths, `parseInt`, template strings, booleans, comparisons, `if`/`else`, and keeping track of *state*.

**Start from:** [your code at the end of Lesson 1](01-make-a-button-respond.md#your-code-at-the-end-of-this-lesson).

---

## Part 1: How it works

### 2.1 The problem with Lesson 1

Your Lesson 1 code always sets the text to "✓ Friends" and "135 Friends". There are two problems:

1. **It can't undo.** To toggle, the code needs to *remember* whether Penny is currently your friend, and do something different depending on the answer.
2. **The number is typed in by hand.** If Penny's starting count in the HTML were 200, your code would still say 135. The code should *read* the count from the page and *calculate* the new one.

Information that a program remembers and that changes over time is called **state**. In this lesson, the state is two things: *the current friend count* and *whether Penny is currently your friend*.

### 2.2 `let`: variables that can change

`const` boxes can't get a new value. For state that changes, use **`let`**:

```js
let pats = 0;      // create the box, put 0 in it
pats = 5;          // put 5 in it instead (no "let" the second time!)
pats = pats + 1;   // now 6
```

That last line looks strange if you read `=` as "equals". Read it as "pats *gets* pats + 1": JavaScript first works out the right side (the current value, 5, plus 1 = 6), then puts the result into the box.

You write `let` only once, when you create the variable. After that you use just the name. Writing `let pats` twice gives an error: `Identifier 'pats' has already been declared`.

**When to use which?** Use `const` by default. Use `let` only when you know the value will need to change. That way, when you read `const`, you know straight away that the value stays the same.

### 2.3 Numbers and maths

JavaScript does maths like a calculator:

```js
5 + 2    // 7
5 - 2    // 3
5 * 2    // 10   (* means multiply)
5 / 2    // 2.5  (/ means divide)
```

There are short ways to change a variable based on its own value:

```js
let count = 10;
count += 1;   // the same as: count = count + 1   → 11
count -= 3;   // the same as: count = count - 3   → 8
count++;      // adds exactly 1                   → 9
```

### 2.4 Strings and numbers don't mix well

This is the trap of this lesson. `textContent` always gives you a **string**, even when the text looks like a number. And `+` does two different jobs:

- With two numbers, `+` **adds**: `134 + 1` is `135`.
- If either side is a string, `+` **glues them together** (this is called *concatenation*): `"134" + 1` is `"1341"`.

Try it in the console:

```js
"134" + 1    // "1341"   ← a string, not a number!
134 + 1      // 135
```

So before you can do maths with text from the page, you have to turn it into a number.

### 2.5 `parseInt`: turning text into a number

```js
parseInt("134")           // 134
parseInt("134 Friends")   // 134
parseInt("Friends: 134")  // NaN
```

`parseInt` reads the string from the start, takes the digits, and stops at the first character that isn't a digit. (Spaces at the very beginning are skipped.) "134 Friends" starts with digits, so you get 134. That fits your page perfectly.

If the string *doesn't start* with a number, you get **`NaN`**, which stands for "Not a Number". It's a special number value meaning "this calculation made no sense". If you ever see "NaN Friends" on your page, `parseInt` was given the wrong text.

(The name means "parse integer": *parse* means "read and understand", and an *integer* is a whole number.)

### 2.6 Template strings: building text from values

You'll need to build text like "135 Friends" from the number in a variable. You can glue it with `+`:

```js
friendCount + " Friends"     // "135 Friends"
```

But there's a nicer way: a **template string**. It uses backticks `` ` `` instead of quotes (on most keyboards, the key under Esc), and anything inside `${ }` is calculated and put into the text:

```js
const name = "Penny";
const count = 134;

`${name} has ${count} friends`        // "Penny has 134 friends"
`Next week: ${count + 10} friends`    // "Next week: 144 friends"
```

Template strings are easier to read than lots of `+` and quotes, especially when you have several values.

### 2.7 Booleans and comparisons

A **boolean** has only two possible values: `true` and `false`. They're perfect for yes/no state, like "is Penny my friend?":

```js
let isFriend = false;
```

A good habit: name boolean variables like a yes/no question: `isFriend`, `isHungry`, `hasPats`.

**Comparisons** produce booleans. Try these in the console:

```js
5 > 3          // true
5 < 3          // false
5 >= 5         // true  (greater than or equal)
3 === 3        // true  (equal)
3 === 4        // false
3 !== 4        // true  (not equal)
"Penny" === "Penny"   // true
```

**Use `===` (three equals signs) to check if two things are equal.** JavaScript also has `==` (two), but it converts types in confusing ways (`"1" == 1` is `true`!). `===` checks that both the value *and* the type are the same. And remember that a single `=` is something else entirely: it puts a value into a variable.

**`!` (not)** turns `true` into `false` and `false` into `true`:

```js
!true    // false
!false   // true

let isFriend = false;
isFriend = !isFriend;   // now true
isFriend = !isFriend;   // false again
```

`isFriend = !isFriend` means "isFriend gets the opposite of what it is now". It's the standard way to flip a boolean.

### 2.8 `if` / `else`: making decisions

```js
if (isHungry) {
  console.log("Feed me!");
} else {
  console.log("Zzz...");
}
```

- **`if (...)`**: the condition goes in the parentheses. It's anything that gives `true` or `false`.
- **The first `{ ... }`** runs only if the condition is `true`.
- **`else { ... }`** runs only if the condition is `false`. It's optional; leave it out if there's nothing to do otherwise.

Exactly **one** of the two blocks runs, never both.

You can chain more checks with `else if`:

```js
if (count === 0) {
  console.log("No friends yet");
} else if (count === 1) {
  console.log("One friend");
} else {
  console.log("Lots of friends");
}
```

JavaScript checks the conditions from the top and runs the block of the **first one** that's true. If none are, it runs the `else`.

### 2.9 Where state lives: outside the function

The click function runs again from the beginning on every click. Any variable created *inside* it is created fresh each time, and thrown away when the function ends. So this does **not** work:

```js
button.addEventListener("click", function () {
  let isFriend = false;   // ← reset to false on EVERY click!
  // ...
});
```

Every click would start with `isFriend` being `false`, so the button would befriend every time and never unfriend.

To remember something **between clicks**, create the variable **outside** the function, once, when the script first runs. The function can still read and change it:

```js
let isFriend = false;     // created once, when the page loads

button.addEventListener("click", function () {
  isFriend = !isFriend;   // changes the SAME variable on every click
});
```

---

## Part 2: Build it step by step

Start with your code from the end of Lesson 1. You'll replace it piece by piece.

### Step 1: Read the starting count from the page

You already have `countText` (Penny's count paragraph). Under it, add:

```js
let friendCount = parseInt(countText.textContent);
console.log(friendCount, typeof friendCount);
```

- `countText.textContent` is the string `"134 Friends"`.
- `parseInt(...)` turns it into the number `134`.
- It's stored in a `let` variable, because the count will change.

Save and refresh. The console should show `134 'number'`. If it shows `NaN`, check that `countText` really is the count paragraph.

You can delete the `console.log` line once it works.

### Step 2: Remember whether you're friends

Below that, add:

```js
let isFriend = false;
```

Penny starts out not being your friend.

### Step 3: Decide what to do on each click

Replace the inside of your click function with an `if`/`else` that checks `isFriend`:

```js
button.addEventListener("click", function () {
  if (isFriend) {
    // You ARE friends, and you clicked "Unfriend"
    friendCount = friendCount - 1;
    button.textContent = "🐈 Be Friends";
  } else {
    // You are NOT friends, and you clicked "Be Friends"
    friendCount = friendCount + 1;
    button.textContent = "💔 Unfriend";
  }
});
```

Read it out loud: "*If* we're friends, lower the count and show 'Be Friends'. *Otherwise*, raise the count and show 'Unfriend'."

Notice the button shows the action that will happen **on the next click**: while you're friends, it offers to unfriend.

### Step 4: Flip the state

After the `if`/`else` (but still inside the function), flip `isFriend`, so the next click goes the other way:

```js
  isFriend = !isFriend;
```

It goes *after* the `if`/`else`, because the decision above has to be made with the *old* value.

### Step 5: Show the new count on the page

Changing `friendCount` changes the variable, **not the page**. The page has no idea that your variable exists. You have to write the new value into the paragraph yourself. Add this as the last line of the function:

```js
  countText.textContent = `${friendCount} Friends`;
```

Save, refresh, and click several times. The count should go 134 → 135 → 134 → 135, and the button should switch between "💔 Unfriend" and "🐈 Be Friends".

> Setting `textContent` replaces everything inside the button, including the `<span aria-hidden="true">` around the emoji. So now the emoji is read out by screen readers too. That's fine for now; Lesson 8 brings the span back properly.

---

## Part 3: The finished code, explained

```js
const button = document.querySelector(".friendsButton");
const countText = document.querySelector(".fCountText");

// State: things that change over time, created once, outside the click function
let friendCount = parseInt(countText.textContent);  // "134 Friends" → 134
let isFriend = false;

button.addEventListener("click", function () {
  if (isFriend) {
    friendCount = friendCount - 1;
    button.textContent = "🐈 Be Friends";
  } else {
    friendCount = friendCount + 1;
    button.textContent = "💔 Unfriend";
  }

  isFriend = !isFriend;
  countText.textContent = `${friendCount} Friends`;
});
```

### What happens, in order

**When the page loads:** the script finds the button and the count paragraph, reads "134 Friends" and stores the number `134` in `friendCount`, sets `isFriend` to `false`, and registers the click function.

**Then on each click**, follow the values in this table:

| Click | `isFriend` at the start | Which block runs | `friendCount` after | Button text | `isFriend` at the end | Count on page |
|---|---|---|---|---|---|---|
| 1st | `false` | `else` | 135 | 💔 Unfriend | `true` | 135 Friends |
| 2nd | `true` | `if` | 134 | 🐈 Be Friends | `false` | 134 Friends |
| 3rd | `false` | `else` | 135 | 💔 Unfriend | `true` | 135 Friends |

This kind of table is called a **trace**. Making one with pen and paper is one of the best ways to understand (and debug) code.

---

## Common mistakes

**The page shows "1341 Friends".**
You did maths with a string: `"134" + 1`. Use `parseInt` on `textContent` before adding.

**The page shows "NaN Friends".**
`parseInt` was given text that doesn't start with a number. Check with `console.log(countText.textContent)` that you selected the right element.

**`TypeError: Assignment to constant variable.`**
You made `friendCount` or `isFriend` with `const`. Values that change need `let`.

**The button always befriends and never unfriends.**
Either `let isFriend = false;` is *inside* the click function (so it resets on every click), or you forgot `isFriend = !isFriend;`.

**The count variable changes, but the page doesn't.**
You forgot the line that writes the count to the page: `countText.textContent = ...`. Variables and the page are separate; the page only changes when you change the DOM.

**`if (isFriend = true)` is always true.**
A single `=` *puts* `true` into `isFriend` instead of comparing. Use `===` to compare. Even better, since `isFriend` is already a boolean, just write `if (isFriend)`.

**The template string shows `${friendCount} Friends` literally.**
You used normal quotes `"..."` instead of backticks `` `...` ``. Only backticks understand `${ }`.

---

## Practice

### Practice 1: Log a message on every click

After each click, print a message like "Penny now has 135 friends" in the console. Use a template string.

<details>
<summary>Solution, explained</summary>

Add this as the last line inside the click function:

```js
  console.log(`Penny now has ${friendCount} friends`);
```

It has to come *after* `friendCount` has been changed, or you'd print the old number.
</details>

### Practice 2: "1 Friend", not "1 Friends"

When the count is exactly 1, the page should say "1 Friend". To test it, temporarily change Penny's count in `index.html` to `0 Friends`.

<details>
<summary>Solution, explained</summary>

Replace the line that writes the count with an `if`/`else`:

```js
  if (friendCount === 1) {
    countText.textContent = `${friendCount} Friend`;
  } else {
    countText.textContent = `${friendCount} Friends`;
  }
```

- `friendCount === 1` compares the number with 1, and gives `true` or `false`.
- Only one of the two lines runs.

Don't forget to change Penny's count in the HTML back to 134.

(In Lesson 8 you'll learn a shorter way to write this kind of either-or choice.)
</details>

### Practice 3: Count the headpats

Make Penny's **Send a headpat** button count how many times it was clicked, and show the number on the button: "😻 Pats: 1", "😻 Pats: 2", ...

<details>
<summary>Solution, explained</summary>

```js
const patButton = document.querySelector(".patButton");
let pats = 0;

patButton.addEventListener("click", function () {
  pats += 1;
  patButton.textContent = `😻 Pats: ${pats}`;
});
```

- `pats` is state: it changes, so it's a `let`, and it lives *outside* the function, so it survives between clicks.
- It starts at `0`, because nothing on the page tells you the starting number this time.
- `pats += 1` adds 1 each time. Then the template string builds the button text from the new number.
</details>

---

## Check your understanding

<details>
<summary>1. What's the result of <code>"5" + 5</code>? And of <code>parseInt("5") + 5</code>?</summary>

`"5" + 5` is the string `"55"`: because one side is a string, `+` glues. `parseInt("5") + 5` is the number `10`.
</details>

<details>
<summary>2. Why is <code>let isFriend = false;</code> outside the click function?</summary>

Variables created inside the function are made fresh on every click and forgotten when it ends. To remember something between clicks, the variable has to exist outside the function.
</details>

<details>
<summary>3. If <code>isFriend</code> is <code>true</code>, what does <code>isFriend = !isFriend</code> do?</summary>

It sets `isFriend` to `false`: the opposite of its current value.
</details>

<details>
<summary>4. What's the difference between <code>=</code> and <code>===</code>?</summary>

`=` puts a value into a variable. `===` compares two values and gives `true` or `false`.
</details>

<details>
<summary>5. You change <code>friendCount</code> to 135. Why doesn't the page update by itself?</summary>

A variable is just a value in your program; the page doesn't know about it. The page only changes when you change the DOM, for example by setting `countText.textContent`.
</details>

---

## Your code at the end of this lesson

```js
const button = document.querySelector(".friendsButton");
const countText = document.querySelector(".fCountText");

let friendCount = parseInt(countText.textContent);
let isFriend = false;

button.addEventListener("click", function () {
  if (isFriend) {
    friendCount = friendCount - 1;
    button.textContent = "🐈 Be Friends";
  } else {
    friendCount = friendCount + 1;
    button.textContent = "💔 Unfriend";
  }

  isFriend = !isFriend;
  countText.textContent = `${friendCount} Friends`;
});
```

Commit: `git add .` then `git commit -m "Lesson 2: friend toggle"`.

[Next: Lesson 3, Make it work on every card →](03-every-card.md)
