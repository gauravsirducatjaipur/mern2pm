# JavaScript DOM Manipulation – Practice Assignment

**Level:** Beginner  
**Total Questions:** 15  
**Suggested Time:** 30–40 Minutes

## Topics Covered

1. `document`
2. `getElementById()`
3. `getElementsByTagName()`
4. `innerText`
5. `onclick` Event
6. Function Calling
7. Accessing HTML Elements
8. Changing HTML Content
9. `setAttribute()`

---

## Part 1: Targeting HTML Elements

**Q1.** Create an HTML page with an H1 heading having ID `heading1`. Target this element using `document.getElementById()` and display it in the console.

**Q2.** Create three H1 headings. Target all H1 elements using `document.getElementsByTagName()` and display them in the console.

**Q3.** Create a paragraph with ID `para1`. Display its text using JavaScript.

**Q4.** Create two paragraphs and target them using `getElementsByTagName("p")`. Display the collection in the console.

---

## Part 2: Changing HTML Content

**Q5.** Create an H1 heading:

`Welcome to JavaScript`

Change its text to:

`JavaScript DOM Manipulation`

Use `innerText`.

**Q6.** Create two H1 headings with IDs `heading1` and `heading2`.

Change their text using JavaScript:

- Heading 1 → Welcome Students
- Heading 2 → Welcome to Ducat Jaipur

**Q7.** Create a paragraph with ID `para1` and a button.

When the button is clicked, change the paragraph text to:

`JavaScript is an interesting language.`

---

## Part 3: Button onclick and Function Calling

**Q8.** Create a button with the text `Click Me`.

When the button is clicked, call a function named `showMessage()`.

Display this message in the console:

`Button has been clicked successfully.`

**Q9.** Create two buttons:

- Change Heading
- Reset Heading

On clicking the first button, change the H1 text to `Data Has Been Changed`.

On clicking the second button, restore the original heading.

**Q10.** Create three buttons:

- Red
- Green
- Blue

When a button is clicked, change the text of an H1 heading to the corresponding color name.

---

## Part 4: Accessing and Changing Values

**Q11.** Create an H1 heading with ID `heading1` and two buttons:

- Show Text
- Change Text

Requirements:

1. Show Text should display the current heading text in the console.
2. Change Text should change the heading to `Hello Students`.

**Q12.** Create an image with ID `img1` and two buttons:

- Switch ON
- Switch OFF

Use `setAttribute()` to change the image source between `bulbon.gif` and `bulboff.gif`.

**Q13.** Create an image and three buttons:

- Image 1
- Image 2
- Image 3

On clicking each button, change the image source to the corresponding image.

---

## Part 5: Small Practical Tasks

**Q14. Student Welcome Page**

Create an HTML page containing:

- One H1 heading: `Welcome Student`
- One paragraph: `Your course is JavaScript`
- One button: `Click to Start`

When the button is clicked:

1. Change the H1 heading to `Welcome to Ducat Jaipur`.
2. Change the paragraph to `Let's Learn JavaScript`.
3. Display `Learning Started` in the console.

**Q15. Bulb ON/OFF Application**

Create a small application containing:

- One H1 heading: `Bulb Control System`
- One bulb image
- One ON button
- One OFF button

Requirements:

1. ON button should call `switchOn()`.
2. OFF button should call `switchOff()`.
3. `switchOn()` should change the image to `bulbon.gif`.
4. `switchOff()` should change the image to `bulboff.gif`.
5. Display an appropriate message in the console whenever a button is clicked.

---

## Instructions for Students

1. Create separate HTML and JavaScript files.
2. Write all JavaScript code inside the external `script.js` file.
3. Link the JavaScript file with HTML using the `<script>` tag.
4. Use the `onclick` event for button clicks.
5. Create separate functions wherever required.
6. Use `console.log()` to display output in the browser console.
7. Use JavaScript to change HTML content instead of directly modifying the HTML.



Common HTML structure for practice
Students can use this basic structure for Q1–Q14 and modify it according to the question.

```
<html>
<head>
    <title>JavaScript Practice</title>
</head>
<body>

    <h1 id="heading1">Welcome to JavaScript</h1>

    <p id="para1">This is my first paragraph.</p>

    <button onclick="changeText()">Change Text</button>

    <script src="script.js"></script>

</body>
</html>
```