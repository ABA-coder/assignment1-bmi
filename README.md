# Assignment 1 · BMI Calculator

**Abylay Yerkenov · SE-2513**

The goal is to practise GET and POST routes in Express by calculating body mass index (BMI) on the server.

## 1. Run the project

With Node.js installed, run these commands in the project folder. Express is the only dependency.

```sh
npm install
npm start
```

![Server running on port 3000](screenshots/start.png)

## 2. Enter the measurements

Open [localhost:3000](http://localhost:3000). `GET /` returns the form in [index.html](index.html). Enter weight in kilograms and height in metres. Both `1.75` and `1,75` work.

<img src="screenshots/form.png" width="500" alt="Weight and height fields on the calculator page">

## 3. Validate the input

The form sends `POST /calculate-bmi`. In [server.js](server.js), `express.urlencoded()` puts the fields in `req.body`. Both values must be present, finite and greater than zero. A weight of zero returns HTTP 400. The form keeps the valid height so only the weight needs correcting.

<img src="screenshots/invalid.png" width="500" alt="Error message after submitting zero as the weight">

## 4. Calculate and display BMI

The server divides weight by height squared. For 70 kg and 1.75 m, `70 / (1.75 * 1.75)` gives **22.86**, which falls in the normal weight range.

<img src="screenshots/result.png" width="500" alt="BMI of 22.86 with a green Normal weight label">

## 5. Check the colours and mobile layout

[style.css](public/style.css) adapts the form to the screen width. These examples use a height of 1.75 m. Each category starts exactly where the previous one ends.

| Weight | BMI | Range | Category | Colour |
| --- | --- | --- | --- | --- |
| 50 kg | 16.33 | BMI < 18.5 | Underweight | Blue |
| 70 kg | 22.86 | 18.5 ≤ BMI < 25 | Normal weight | Green |
| 85 kg | 27.76 | 25 ≤ BMI < 30 | Overweight | Yellow |
| 95 kg | 31.02 | BMI ≥ 30 | Obese | Red |

<img src="screenshots/phone.png" width="320" alt="Phone layout showing a yellow result for 85 kg at 1.75 m">

## Summary

The project started with the form and GET route. The next step was to validate POST requests and return the category on the same page. Testing the boundaries showed why the order matters. A BMI of 24.999 rounds to 25.00, so the server picks the category first and keeps the extra digits when rounding would change the result.
