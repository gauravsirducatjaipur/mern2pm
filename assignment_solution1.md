# JavaScript DOM Assignment – Solutions
## All 30 Questions with HTML and JavaScript Code

**Technology:** HTML, CSS, JavaScript  
**Level:** Beginner to Intermediate

---

# Part 1: Button Click Events

### Q1. Change Background Color

```html
<h1>JavaScript DOM</h1>
<button onclick="changeColor()">Change Background</button>

<script>
    function changeColor() {
        document.body.style.backgroundColor = "lightblue";
    }
</script>
```

### Q2. Multiple Background Colors

```html
<button onclick="changeColor('red')">Red</button>
<button onclick="changeColor('green')">Green</button>
<button onclick="changeColor('blue')">Blue</button>

<script>
    function changeColor(color) {
        document.body.style.backgroundColor = color;
    }
</script>
```

### Q3. Hide Heading

```html
<h1 id="heading">Welcome to JavaScript</h1>

<button onclick="hideHeading()">Hide Heading</button>

<script>
    function hideHeading() {
        document.getElementById("heading").style.display = "none";
    }
</script>
```

### Q4. Show Heading

```html
<h1 id="heading" style="display:none">
    Welcome to JavaScript
</h1>

<button onclick="showHeading()">Show Heading</button>

<script>
    function showHeading() {
        document.getElementById("heading").style.display = "block";
    }
</script>
```

### Q5. Change Text

```html
<h1 id="heading">Hello Students</h1>

<button onclick="changeText()">Change Text</button>

<script>
    function changeText() {
        document.getElementById("heading").innerText =
            "Welcome to JavaScript";
    }
</script>
```

---

# Part 2: Radio Buttons

### Q6. Gender Selection

```html
<h2>Select Gender</h2>

<input type="radio" name="gender" value="Male"> Male
<input type="radio" name="gender" value="Female"> Female
<input type="radio" name="gender" value="Other"> Other

<button onclick="showGender()">Submit</button>

<h3 id="result"></h3>

<script>
    function showGender() {
        let gender = document.querySelector(
            'input[name="gender"]:checked'
        );

        if (gender) {
            document.getElementById("result").innerText =
                "Selected Gender: " + gender.value;
        } else {
            document.getElementById("result").innerText =
                "Please select gender";
        }
    }
</script>
```

### Q7. Background Color Selection

```html
<h2>Select Background Color</h2>

<input type="radio" name="color" value="red"> Red
<input type="radio" name="color" value="green"> Green
<input type="radio" name="color" value="blue"> Blue
<input type="radio" name="color" value="yellow"> Yellow

<button onclick="applyColor()">Apply</button>

<script>
    function applyColor() {
        let color = document.querySelector(
            'input[name="color"]:checked'
        );

        if (color) {
            document.body.style.backgroundColor = color.value;
        } else {
            alert("Please select a color");
        }
    }
</script>
```

### Q8. Course Selection

```html
<h2>Select Course</h2>

<input type="radio" name="course" value="Python"> Python
<input type="radio" name="course" value="Java"> Java
<input type="radio" name="course" value="PHP"> PHP
<input type="radio" name="course" value="JavaScript"> JavaScript

<button onclick="showCourse()">Submit</button>

<h3 id="result"></h3>

<script>
    function showCourse() {
        let course = document.querySelector(
            'input[name="course"]:checked'
        );

        if (course) {
            document.getElementById("result").innerText =
                "Selected Course: " + course.value;
        } else {
            alert("Please select a course");
        }
    }
</script>
```

### Q9. Payment Method Selection

```html
<h2>Select Payment Method</h2>

<input type="radio" name="payment" value="Cash"> Cash
<input type="radio" name="payment" value="UPI"> UPI
<input type="radio" name="payment" value="Card"> Card

<button onclick="showPayment()">Submit</button>

<h3 id="result"></h3>

<script>
    function showPayment() {
        let payment = document.querySelector(
            'input[name="payment"]:checked'
        );

        if (payment) {
            document.getElementById("result").innerText =
                "Payment Method: " + payment.value;
        } else {
            alert("Please select a payment method");
        }
    }
</script>
```

### Q10. Font Size Selection

```html
<h1 id="heading">Welcome to JavaScript</h1>

<input type="radio" name="size" value="20px"> Small
<input type="radio" name="size" value="30px"> Medium
<input type="radio" name="size" value="40px"> Large

<button onclick="changeSize()">Apply</button>

<script>
    function changeSize() {
        let size = document.querySelector(
            'input[name="size"]:checked'
        );

        if (size) {
            document.getElementById("heading").style.fontSize =
                size.value;
        }
    }
</script>
```

---

# Part 3: Checkboxes

### Q11. Skills Selection

```html
<h2>Select Skills</h2>

<input type="checkbox" name="skills" value="HTML"> HTML
<input type="checkbox" name="skills" value="CSS"> CSS
<input type="checkbox" name="skills" value="JavaScript"> JavaScript

<button onclick="showSkills()">Submit</button>

<h3 id="result"></h3>

<script>
    function showSkills() {
        let skills = document.querySelectorAll(
            'input[name="skills"]:checked'
        );

        let result = [];

        skills.forEach(function(item) {
            result.push(item.value);
        });

        document.getElementById("result").innerText =
            "Selected Skills: " + result.join(", ");
    }
</script>
```

### Q12. Hobbies Selection

```html
<h2>Select Hobbies</h2>

<input type="checkbox" name="hobby" value="Reading"> Reading
<input type="checkbox" name="hobby" value="Playing"> Playing
<input type="checkbox" name="hobby" value="Travelling"> Travelling
<input type="checkbox" name="hobby" value="Dancing"> Dancing
<input type="checkbox" name="hobby" value="Singing"> Singing

<button onclick="showHobbies()">Submit</button>

<h3 id="result"></h3>

<script>
    function showHobbies() {
        let hobbies = document.querySelectorAll(
            'input[name="hobby"]:checked'
        );

        let result = [];

        hobbies.forEach(function(item) {
            result.push(item.value);
        });

        document.getElementById("result").innerText =
            "Selected Hobbies: " + result.join(", ");
    }
</script>
```

### Q13. Background Color Using Checkboxes

```html
<h2>Select Colors</h2>

<input type="checkbox" name="color" value="red"> Red
<input type="checkbox" name="color" value="green"> Green
<input type="checkbox" name="color" value="blue"> Blue
<input type="checkbox" name="color" value="yellow"> Yellow

<button onclick="changeColor()">Apply</button>

<script>
    function changeColor() {
        let colors = document.querySelectorAll(
            'input[name="color"]:checked'
        );

        if (colors.length > 0) {
            let lastColor = colors[colors.length - 1].value;

            document.body.style.backgroundColor = lastColor;
        } else {
            alert("Please select a color");
        }
    }
</script>
```

### Q14. Text Formatting

```html
<p id="paragraph">JavaScript DOM Manipulation</p>

<input type="checkbox" id="bold"> Bold
<input type="checkbox" id="italic"> Italic
<input type="checkbox" id="underline"> Underline

<button onclick="formatText()">Apply Formatting</button>

<script>
    function formatText() {
        let paragraph = document.getElementById("paragraph");

        if (document.getElementById("bold").checked) {
            paragraph.style.fontWeight = "bold";
        } else {
            paragraph.style.fontWeight = "normal";
        }

        if (document.getElementById("italic").checked) {
            paragraph.style.fontStyle = "italic";
        } else {
            paragraph.style.fontStyle = "normal";
        }

        if (document.getElementById("underline").checked) {
            paragraph.style.textDecoration = "underline";
        } else {
            paragraph.style.textDecoration = "none";
        }
    }
</script>
```

### Q15. Food Selection

```html
<h2>Select Food Items</h2>

<input type="checkbox" name="food" value="Pizza"> Pizza
<input type="checkbox" name="food" value="Burger"> Burger
<input type="checkbox" name="food" value="Sandwich"> Sandwich
<input type="checkbox" name="food" value="Pasta"> Pasta

<button onclick="showFood()">Submit</button>

<h3 id="result"></h3>

<script>
    function showFood() {
        let foods = document.querySelectorAll(
            'input[name="food"]:checked'
        );

        let result = [];

        foods.forEach(function(item) {
            result.push(item.value);
        });

        document.getElementById("result").innerText =
            "Selected Foods: " + result.join(", ") +
            "\nTotal Quantity: " + foods.length;
    }
</script>
```

---

# Part 4: Input Fields

### Q16. Display Name

```html
<input type="text" id="username" placeholder="Enter Your Name">

<button onclick="showName()">Submit</button>

<h1 id="result"></h1>

<script>
    function showName() {
        let name = document.getElementById("username").value;

        document.getElementById("result").innerText =
            "Welcome " + name;
    }
</script>
```

### Q17. Addition of Two Numbers

```html
<input type="number" id="num1" placeholder="Enter First Number">
<input type="number" id="num2" placeholder="Enter Second Number">

<button onclick="addNumbers()">Add</button>

<h3 id="result"></h3>

<script>
    function addNumbers() {
        let a = Number(document.getElementById("num1").value);
        let b = Number(document.getElementById("num2").value);

        let sum = a + b;

        document.getElementById("result").innerText =
            "Sum: " + sum;
    }
</script>
```

### Q18. Voting Eligibility

```html
<input type="number" id="age" placeholder="Enter Your Age">

<button onclick="checkAge()">Check Eligibility</button>

<h3 id="result"></h3>

<script>
    function checkAge() {
        let age = Number(document.getElementById("age").value);

        if (document.getElementById("age").value === "" || age < 0) {
            document.getElementById("result").innerText =
                "Please enter a valid age";
        }
        else if (age >= 18) {
            document.getElementById("result").innerText =
                "You are eligible to vote";
        }
        else {
            document.getElementById("result").innerText =
                "You are not eligible to vote";
        }
    }
</script>
```

### Q19. Show/Hide Password

```html
<input type="password" id="password" placeholder="Enter Password">

<button onclick="togglePassword()">Show/Hide Password</button>

<script>
    function togglePassword() {
        let password = document.getElementById("password");

        if (password.type === "password") {
            password.type = "text";
        } else {
            password.type = "password";
        }
    }
</script>
```

### Q20. Welcome Message

```html
<input type="text" id="city" placeholder="Enter Your City">

<button onclick="welcome()">Submit</button>

<h1 id="heading"></h1>

<script>
    function welcome() {
        let city = document.getElementById("city").value;

        document.getElementById("heading").innerText =
            "Welcome to " + city;
    }
</script>
```

---

# Part 5: DOM Manipulation Challenges

### Q21. City Selection Using Dropdown

```html
<select id="city">
    <option value="">Select City</option>
    <option value="Jaipur">Jaipur</option>
    <option value="Delhi">Delhi</option>
    <option value="Mumbai">Mumbai</option>
    <option value="Pune">Pune</option>
    <option value="Kota">Kota</option>
</select>

<button onclick="showCity()">Submit</button>

<h3 id="result"></h3>

<script>
    function showCity() {
        let city = document.getElementById("city").value;

        if (city === "") {
            alert("Please select a city");
        } else {
            document.getElementById("result").innerText =
                "Selected City: " + city;
        }
    }
</script>
```

### Q22. Background Color Using Dropdown

```html
<select id="color">
    <option value="">Select Color</option>
    <option value="red">Red</option>
    <option value="green">Green</option>
    <option value="blue">Blue</option>
    <option value="yellow">Yellow</option>
    <option value="pink">Pink</option>
</select>

<button onclick="changeBackground()">Apply</button>

<script>
    function changeBackground() {
        let color = document.getElementById("color").value;

        if (color !== "") {
            document.body.style.backgroundColor = color;
        }
    }
</script>
```

### Q23. Increase Font Size

```html
<p id="paragraph" style="font-size:20px">
    JavaScript is an interesting programming language.
</p>

<button onclick="increaseSize()">Increase Font Size</button>

<script>
    function increaseSize() {
        let paragraph = document.getElementById("paragraph");

        let currentSize = parseInt(paragraph.style.fontSize);

        paragraph.style.fontSize = (currentSize + 2) + "px";
    }
</script>
```

### Q24. Decrease Font Size

```html
<p id="paragraph" style="font-size:20px">
    JavaScript is an interesting programming language.
</p>

<button onclick="decreaseSize()">Decrease Font Size</button>

<script>
    function decreaseSize() {
        let paragraph = document.getElementById("paragraph");

        let currentSize = parseInt(paragraph.style.fontSize);

        if (currentSize > 10) {
            paragraph.style.fontSize = (currentSize - 2) + "px";
        }
    }
</script>
```

### Q25. Random Background Color

```html
<button onclick="randomColor()">Change Random Color</button>

<script>
    function randomColor() {
        let red = Math.floor(Math.random() * 256);
        let green = Math.floor(Math.random() * 256);
        let blue = Math.floor(Math.random() * 256);

        let color = `rgb(${red}, ${green}, ${blue})`;

        document.body.style.backgroundColor = color;
    }
</script>
```

---

# Part 6: Mixed DOM Practice

### Q26. Gender and Hobbies Form

```html
<h2>Select Gender</h2>

<input type="radio" name="gender" value="Male"> Male
<input type="radio" name="gender" value="Female"> Female
<input type="radio" name="gender" value="Other"> Other

<h2>Select Hobbies</h2>

<input type="checkbox" name="hobby" value="Reading"> Reading
<input type="checkbox" name="hobby" value="Playing"> Playing
<input type="checkbox" name="hobby" value="Dancing"> Dancing

<br><br>

<button onclick="submitForm()">Submit</button>

<div id="result"></div>

<script>
    function submitForm() {
        let gender = document.querySelector(
            'input[name="gender"]:checked'
        );

        let hobbies = document.querySelectorAll(
            'input[name="hobby"]:checked'
        );

        if (!gender) {
            alert("Please select gender");
            return;
        }

        let hobbyList = [];

        hobbies.forEach(function(item) {
            hobbyList.push(item.value);
        });

        document.getElementById("result").innerHTML =
            "Gender: " + gender.value +
            "<br>Hobbies: " + hobbyList.join(", ");
    }
</script>
```

### Q27. Student Information Form

```html
<h2>Student Information</h2>

<input type="text" id="name" placeholder="Enter Name">

<br><br>

Gender:
<input type="radio" name="gender" value="Male"> Male
<input type="radio" name="gender" value="Female"> Female

<br><br>

Skills:
<input type="checkbox" name="skill" value="HTML"> HTML
<input type="checkbox" name="skill" value="CSS"> CSS
<input type="checkbox" name="skill" value="JavaScript"> JavaScript
<input type="checkbox" name="skill" value="Python"> Python

<br><br>

<button onclick="showStudent()">Submit</button>

<div id="result"></div>

<script>
    function showStudent() {
        let name = document.getElementById("name").value;

        let gender = document.querySelector(
            'input[name="gender"]:checked'
        );

        let skills = document.querySelectorAll(
            'input[name="skill"]:checked'
        );

        if (name.trim() === "" || !gender) {
            alert("Please enter name and select gender");
            return;
        }

        let skillList = [];

        skills.forEach(function(item) {
            skillList.push(item.value);
        });

        document.getElementById("result").innerHTML =
            "<h3>Student Details</h3>" +
            "Name: " + name +
            "<br>Gender: " + gender.value +
            "<br>Skills: " + skillList.join(", ");
    }
</script>
```

### Q28. Student Registration Form

```html
<h2>Student Registration</h2>

<input type="text" id="name" placeholder="Enter Name">
<br><br>

<input type="number" id="age" placeholder="Enter Age">
<br><br>

Gender:
<input type="radio" name="gender" value="Male"> Male
<input type="radio" name="gender" value="Female"> Female
<br><br>

<select id="city">
    <option value="">Select City</option>
    <option value="Jaipur">Jaipur</option>
    <option value="Delhi">Delhi</option>
    <option value="Mumbai">Mumbai</option>
</select>

<br><br>

<select id="course">
    <option value="">Select Course</option>
    <option value="Python">Python</option>
    <option value="Java">Java</option>
    <option value="MERN">MERN Stack</option>
</select>

<br><br>

<button onclick="registerStudent()">Register</button>

<div id="result"></div>

<script>
    function registerStudent() {
        let name = document.getElementById("name").value;
        let age = document.getElementById("age").value;

        let gender = document.querySelector(
            'input[name="gender"]:checked'
        );

        let city = document.getElementById("city").value;
        let course = document.getElementById("course").value;

        if (
            name.trim() === "" ||
            age === "" ||
            !gender ||
            city === "" ||
            course === ""
        ) {
            alert("Please fill all fields");
            return;
        }

        document.getElementById("result").innerHTML =
            "<h3>Registration Details</h3>" +
            "Name: " + name +
            "<br>Age: " + age +
            "<br>Gender: " + gender.value +
            "<br>City: " + city +
            "<br>Course: " + course;
    }
</script>
```

### Q29. Shopping Billing Form

```html
<h2>Select Products</h2>

<input type="checkbox" name="product" value="Laptop" data-price="50000">
Laptop - ₹50000

<br>

<input type="checkbox" name="product" value="Mouse" data-price="500">
Mouse - ₹500

<br>

<input type="checkbox" name="product" value="Keyboard" data-price="1000">
Keyboard - ₹1000

<br>

<input type="checkbox" name="product" value="Monitor" data-price="10000">
Monitor - ₹10000

<br><br>

<button onclick="calculateBill()">Calculate Bill</button>

<div id="result"></div>

<script>
    function calculateBill() {
        let products = document.querySelectorAll(
            'input[name="product"]:checked'
        );

        let total = 0;
        let productList = [];

        products.forEach(function(item) {
            let price = Number(item.getAttribute("data-price"));

            total = total + price;

            productList.push(item.value + " - ₹" + price);
        });

        document.getElementById("result").innerHTML =
            "<h3>Shopping Bill</h3>" +
            "Products:<br>" + productList.join("<br>") +
            "<br><br>Total Amount: ₹" + total;
    }
</script>
```

### Q30. Theme Selection Form

```html
<h1>Welcome to My Website</h1>

<p id="paragraph">
    Select a theme to change the complete webpage appearance.
</p>

<input type="radio" name="theme" value="light"> Light
<input type="radio" name="theme" value="dark"> Dark
<input type="radio" name="theme" value="blue"> Blue

<button onclick="changeTheme()">Apply Theme</button>

<script>
    function changeTheme() {
        let theme = document.querySelector(
            'input[name="theme"]:checked'
        );

        if (!theme) {
            alert("Please select a theme");
            return;
        }

        if (theme.value === "light") {
            document.body.style.backgroundColor = "white";
            document.body.style.color = "black";
        }
        else if (theme.value === "dark") {
            document.body.style.backgroundColor = "#222222";
            document.body.style.color = "white";
        }
        else if (theme.value === "blue") {
            document.body.style.backgroundColor = "lightblue";
            document.body.style.color = "darkblue";
        }
    }
</script>
```

---

# Important Concepts Used in These Solutions

| Concept | Example |
|---|---|
| Get element by ID | `document.getElementById("name")` |
| Get element by name | `document.getElementsByName("gender")` |
| Get element by tag | `document.getElementsByTagName("h1")` |
| Select one element | `document.querySelector("input")` |
| Select multiple elements | `document.querySelectorAll("input")` |
| Get input value | `element.value` |
| Check selection | `element.checked` |
| Get attribute | `element.getAttribute("data-price")` |
| Change text | `element.innerText` |
| Change HTML | `element.innerHTML` |
| Change CSS | `element.style.color` |
| Change background | `element.style.backgroundColor` |
| Hide element | `element.style.display = "none"` |
| Show element | `element.style.display = "block"` |
| Click event | `onclick="functionName()"` |
| Loop through elements | `forEach()` |
| Convert string to number | `Number()` |
| Generate random number | `Math.random()` |
| Round down | `Math.floor()` |

---

## Important Learning Notes

**1. Radio Buttons**

Radio buttons with the same `name` allow the user to select only one option.

```javascript
let gender = document.querySelector(
    'input[name="gender"]:checked'
);

console.log(gender.value);
```

**2. Checkboxes**

Checkboxes allow the user to select multiple options.

```javascript
let hobbies = document.querySelectorAll(
    'input[name="hobby"]:checked'
);

hobbies.forEach(function(item) {
    console.log(item.value);
});
```

**3. Input Fields**

Use `.value` to access the value entered by the user.

```javascript
let name = document.getElementById("name").value;
```

**4. Dropdown**

Use `.value` to access the selected option.

```javascript
let city = document.getElementById("city").value;
```

**5. Changing CSS Using JavaScript**

```javascript
document.body.style.backgroundColor = "red";

document.body.style.color = "white";

document.getElementById("heading").style.fontSize = "30px";
```

---

**End of Assignment Solutions**