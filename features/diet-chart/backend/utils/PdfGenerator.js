const puppeteer = require("puppeteer");

async function generateDietPDF(diet) {
  const html = `
    <html>
    <head>
      <style>
        body {
          font-family: Arial;
          padding: 20px;
        }
        h1 {
          text-align: center;
        }
        .card {
          border: 1px solid #ddd;
          padding: 15px;
          margin: 10px 0;
          border-radius: 10px;
        }
      </style>
    </head>
    <body>

      <h1>Personalized Diet Plan</h1>

      <div class="card">
        <h3>Name: ${diet.name}</h3>
        <p>Calories: ${diet.calories}</p>
      </div>

      <div class="card">
        <h3>Meals</h3>
        <p><b>Breakfast:</b> ${diet.meals.breakfast}</p>
        <p><b>Lunch:</b> ${diet.meals.lunch}</p>
        <p><b>Dinner:</b> ${diet.meals.dinner}</p>
        <p><b>Snacks:</b> ${diet.meals.snacks}</p>
      </div>

    </body>
    </html>
  `;

  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.setContent(html, { waitUntil: "domcontentloaded" });

  const pdfBuffer = await page.pdf({
    format: "A4",
    printBackground: true,
  });

  await browser.close();

  return pdfBuffer;
}

module.exports = generateDietPDF;