// selecting the body tag with the index number
const body = document.getElementsByTagName("body")[0];
body.style.backgroundColor = tomato;

// function for the changing color by click
function setColor(name) {
  body.style.backgroundColor = name;
}
function randomColor() {
  const violet = Math.round(Math.random() * 255);
  const lightGreen = Math.round(Math.random() * 255);
  const lightBlue = Math.round(Math.random() * 255);

  const color = `rgb(${violet}, ${lightGreen}, ${lightBlue})`;
  body.style.backgroundColor = color;
}


// <!DOCTYPE html>
// <html lang="en">
// <head>
// <meta charset="UTF-8">
// <title>Ultimate Color Changer</title>

// <style>
//   body {
//     margin: 0;
//     font-family: Arial, sans-serif;
//     background: tomato;
//     transition: background-color 0.6s ease, background 0.6s ease;
//   }

//   .container {
//     text-align: center;
//     margin-top: 60px;
//   }

//   h1 {
//     color: white;
//     text-shadow: 2px 2px 6px #000;
//   }

//   /* Fancy glowing buttons */
//   button {
//     background: #222;
//     color: white;
//     border: none;
//     padding: 14px 30px;
//     margin: 8px;
//     font-size: 17px;
//     border-radius: 8px;
//     cursor: pointer;
//     transition: 0.25s;
//     box-shadow: 0 0 6px rgba(255,255,255,0.3);
//   }

//   button:hover {
//     transform: scale(1.07);
//     box-shadow: 0 0 15px rgba(255,255,255,0.7);
//   }

//   /* Dark mode styles */
//   .dark {
//     background: #111 !important;
//     color: white;
//   }

//   .dark h1 {
//     color: #f0f0f0;
//   }

//   /* Color history boxes */
//   .history {
//     margin-top: 30px;
//     display: flex;
//     justify-content: center;
//     gap: 10px;
//   }

//   .history div {
//     width: 40px;
//     height: 40px;
//     border-radius: 6px;
//     border: 2px solid #333;
//     cursor: pointer;
//     transition: transform 0.2s;
//   }

//   .history div:hover {
//     transform: scale(1.15);
//   }
// </style>
// </head>

// <body>

// <div class="container">
//   <h1>Ultimate Color Changer</h1>

//   <!-- Buttons -->
//   <button onclick="setColor('red')">Red</button>
//   <button onclick="setColor('green')">Green</button>
//   <button onclick="setColor('blue')">Blue</button>
//   <button onclick="randomColor()">Random RGB</button>
//   <button onclick="randomGradient()">Random Gradient</button>

//   <br><br>

//   <!-- Color picker -->
//   <input type="color" id="colorPicker" onchange="pickColor()" style="width:80px; height:40px;">

//   <br><br>

//   <!-- Auto change mode -->
//   <button id="autoBtn" onclick="toggleAuto()">Start Auto Mode</button>

//   <br><br>

//   <!-- Dark/light mode toggle -->
//   <button onclick="toggleDarkMode()">Dark/Light Mode</button>

//   <!-- History -->
//   <div class="history" id="historyBox"></div>
// </div>

// <script>
//   const body = document.body;
//   let autoMode = null;

//   /* Add to history */
//   function addHistory(color) {
//     const box = document.createElement("div");
//     box.style.background = color;
//     box.onclick = () => setColor(color);
//     const history = document.getElementById("historyBox");

//     // Limit to last 8 colors
//     if (history.children.length >= 8) {
//       history.removeChild(history.firstChild);
//     }

//     history.appendChild(box);
//   }

//   /* Set solid color */
//   function setColor(color) {
//     body.style.background = color;
//     addHistory(color);
//   }

//   /* Random RGB */
//   function randomColor() {
//     const r = Math.round(Math.random() * 255);
//     const g = Math.round(Math.random() * 255);
//     const b = Math.round(Math.random() * 255);

//     const color = `rgb(${r}, ${g}, ${b})`;
//     body.style.background = color;
//     addHistory(color);
//   }

//   /* Random gradient */
//   function randomGradient() {
//     const r1 = Math.round(Math.random() * 255);
//     const g1 = Math.round(Math.random() * 255);
//     const b1 = Math.round(Math.random() * 255);

//     const r2 = Math.round(Math.random() * 255);
//     const g2 = Math.round(Math.random() * 255);
//     const b2 = Math.round(Math.random() * 255);

//     const gradient = `linear-gradient(45deg, rgb(${r1},${g1},${b1}), rgb(${r2},${g2},${b2}))`;
//     body.style.background = gradient;
//     addHistory(gradient);
//   }

//   /* Color picker */
//   function pickColor() {
//     const color = document.getElementById("colorPicker").value;
//     setColor(color);
//   }

//   /* Auto mode */
//   function toggleAuto() {
//     const btn = document.getElementById("autoBtn");

//     if (autoMode === null) {
//       autoMode = setInterval(randomColor, 1000);
//       btn.textContent = "Stop Auto Mode";
//     } else {
//       clearInterval(autoMode);
//       autoMode = null;
//       btn.textContent = "Start Auto Mode";
//     }
//   }

//   /* Dark mode */
//   function toggleDarkMode() {
//     document.body.classList.toggle("dark");
//   }
// </script>

// </body>
// </html>

