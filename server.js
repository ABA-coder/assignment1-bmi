const express = require('express');
const fs = require('node:fs');
const app = express();
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + '/public'));

function showForm(weight = '', height = '', result = '') {
  return html.replace('{weight}', weight).replace('{height}', height).replace('{result}', result);
}

function measurement(input) {
  if (typeof input !== 'string') return '';
  const number = Number(input.replace(',', '.'));
  return Number.isFinite(number) && number > 0 ? number : '';
}

function category(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

app.get('/', (req, res) => {
  res.send(showForm());
});

app.post('/calculate-bmi', (req, res) => {
  const weight = measurement(req.body?.weight);
  const height = measurement(req.body?.height);

  if (!weight || !height) {
    const error = '<p role="alert">Enter a weight and height greater than zero.</p>';
    return res.status(400).send(showForm(weight, height, error));
  }

  // Remove floating-point noise at boundaries such as 64 / 1.6² = 25.
  const bmi = Number((weight / (height * height)).toPrecision(14));
  if (!Number.isFinite(bmi) || bmi <= 0) {
    return res.status(400).send(showForm('', '', '<p role="alert">Check both measurements.</p>'));
  }

  const label = category(bmi);
  const rounded = bmi.toFixed(2);
  const value = category(Number(rounded)) === label && rounded !== '0.00' ? rounded : bmi;
  const result = `<p data-category="${label}">Your BMI is <b>${value}</b> · ${label}</p>`;
  res.send(showForm(weight, height, result));
});

app.listen(3000, () => {
  console.log('BMI Calculator is running at http://localhost:3000');
});
