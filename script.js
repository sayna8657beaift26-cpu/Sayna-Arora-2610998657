const practicals = [
{
 title:"Client–Server Architecture and HTTP",
 aim:"To understand the client–server model, the process of loading a web page, HTTP requests and responses, and how to inspect network activity using browser Developer Tools.",
 theory:`<h3>1. Client–Server Architecture</h3><p>A client, such as a web browser, requests a resource. A server receives the request, processes it and sends back a response. Both communicate over a network.</p><p><b>Flow:</b> Client → HTTP Request → Server → HTTP Response → Client.</p><h4>Advantages and limitations</h4><ul><li>Advantages: centralized data and control, easier updates and scalability.</li><li>Limitations: the server can become overloaded or become a single point of failure.</li></ul><h3>2. How a Web Page Loads</h3><ol><li>The browser reads the URL.</li><li>DNS finds the server IP address.</li><li>The browser opens a connection (TLS for HTTPS).</li><li>It sends a request and receives a response.</li><li>The browser downloads resources and renders the page.</li></ol><h3>3. HTTP Request</h3><p>A request contains a request line (method, path and version), headers and an optional body. GET reads data, POST submits data, PUT replaces data, PATCH partly updates data and DELETE removes data.</p><h3>4. HTTP Response</h3><p>A response contains a status line, headers and a body. Status classes: 1xx informational, 2xx success, 3xx redirection, 4xx client error and 5xx server error.</p><h3>5. Observing with Developer Tools</h3><ol><li>Open a browser and press F12 or Ctrl+Shift+I.</li><li>Select the Network tab.</li><li>Enter a website address or reload the page.</li><li>Click a request and inspect Headers, Response and Timing.</li></ol>`,
 code:"No separate webpage source code is required for this theory practical. Follow the Developer Tools procedure in the Theory tab.",
 output:"The Network panel displays the page's requests, HTTP methods, status codes, headers, response data and timing information.",
 pdf:true
},
{
 title:"Create a Basic Blog Webpage Using HTML",
 aim:"To create a basic blog webpage containing a header, paragraphs, ordered and unordered lists, an image, internal and external hyperlinks, and semantic HTML elements.",
 theory:`<h3>HTML elements used</h3><ul><li><b>header:</b> introductory content and page heading.</li><li><b>main:</b> the main content of the document.</li><li><b>article:</b> independent blog content.</li><li><b>section:</b> a group of related content.</li><li><b>footer:</b> closing information.</li><li><b>ul / ol:</b> unordered and ordered lists.</li><li><b>img:</b> embeds an image; alt describes it for accessibility.</li><li><b>a:</b> creates internal or external hyperlinks.</li></ul><h4>Internal and external links</h4><p>An internal link can point to an element on the same page, for example <b>#about</b>. An external link points to another website, such as the MDN HTML documentation.</p>`,
 code:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Learning Blog</title>
</head>
<body>
  <header>
    <h1>My Learning Blog</h1>
    <p>Ideas and notes from my web development journey.</p>
    <nav>
      <a href="#about">About</a> |
      <a href="#topics">Topics</a> |
      <a href="#resources">Resources</a>
    </nav>
  </header>
  <main>
    <article id="about">
      <h2>Welcome to My Blog</h2>
      <p>This blog records what I learn about the web.</p>
      <img src="https://placehold.co/600x250"
           alt="Blog banner" width="600">
    </article>
    <section id="topics">
      <h2>Topics I Am Learning</h2>
      <ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>
      <h3>My Learning Plan</h3>
      <ol><li>Learn HTML</li><li>Practice CSS</li><li>Build projects</li></ol>
    </section>
    <section id="resources">
      <h2>Useful Resource</h2>
      <a href="https://developer.mozilla.org/en-US/docs/Web/HTML"
         target="_blank" rel="noopener">MDN HTML Guide</a>
      <p><a href="#about">Return to About</a></p>
    </section>
  </main>
  <footer><p>&copy; 2026 My Learning Blog</p></footer>
</body>
</html>`,
 output:"The browser displays a blog page with a heading, paragraph, banner image, ordered and unordered lists, internal navigation, an external resource link and a footer."
},
{
 title:"Design an HTML Contact Form and Product Table",
 aim:"To create a contact form using text fields, radio buttons, checkboxes, a dropdown and a text area, and to display product information in an HTML table.",
 theory:`<h3>Form controls</h3><ul><li><b>text / email:</b> collect text and email addresses.</li><li><b>radio:</b> allows one choice in a group.</li><li><b>checkbox:</b> allows multiple selections.</li><li><b>select / option:</b> creates a dropdown.</li><li><b>textarea:</b> accepts longer messages.</li></ul><h3>HTML tables</h3><p>A table uses <b>table</b> as its container, <b>tr</b> for rows, <b>th</b> for heading cells and <b>td</b> for data cells. CSS properties such as border-collapse, padding and text-align improve readability.</p>`,
 code:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact Form and Products</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 30px; }
    form { max-width: 520px; padding: 18px; border: 1px solid #aaa; }
    label { display: block; margin-top: 12px; }
    input, select, textarea {
      padding: 8px; width: 100%; box-sizing: border-box;
    }
    input[type="radio"], input[type="checkbox"] { width: auto; }
    table { border-collapse: collapse; width: 100%; margin-top: 20px; }
    th, td { border: 1px solid #555; padding: 10px; text-align: left; }
  </style>
</head>
<body>
  <h1>Contact Form</h1>
  <form action="#" method="get">
    <label for="name">Full Name</label>
    <input id="name" name="name" type="text" required>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required>
    <p>Preferred Contact</p>
    <label><input type="radio" name="contact" value="email"> Email</label>
    <label><input type="radio" name="contact" value="phone"> Phone</label>
    <p>Interests</p>
    <label><input type="checkbox" name="interest" value="html"> HTML</label>
    <label><input type="checkbox" name="interest" value="css"> CSS</label>
    <label for="course">Course</label>
    <select id="course" name="course">
      <option value="">Select one</option>
      <option>HTML</option><option>CSS</option><option>JavaScript</option>
    </select>
    <label for="message">Message</label>
    <textarea id="message" name="message" rows="4"></textarea>
    <button type="submit">Submit</button>
  </form>
  <h2>Product Listing</h2>
  <table>
    <tr><th>Product</th><th>Category</th><th>Price</th></tr>
    <tr><td>Notebook</td><td>Stationery</td><td>₹80</td></tr>
    <tr><td>Pen Set</td><td>Stationery</td><td>₹120</td></tr>
    <tr><td>USB Drive</td><td>Electronics</td><td>₹450</td></tr>
  </table>
</body>
</html>`,
 output:"The page shows a contact form with all requested input controls, followed by a bordered product listing table."
},
{
 title:"Apply CSS Selectors and Demonstrate Specificity",
 aim:"To apply inline, internal and external CSS, use element, class and ID selectors, and observe how CSS cascade and specificity affect the final appearance.",
 theory:`<h3>Types of CSS</h3><ul><li><b>Inline CSS:</b> written in an element's style attribute.</li><li><b>Internal CSS:</b> written inside a style element in the HTML head.</li><li><b>External CSS:</b> written in a separate .css file and linked using link rel=\"stylesheet\".</li></ul><h3>CSS selectors</h3><ul><li>Element selector: targets HTML tags, for example <b>p</b>.</li><li>Class selector: starts with a dot, for example <b>.intro</b>.</li><li>ID selector: starts with #, for example <b>#main-title</b>.</li></ul><p>When declarations conflict, the CSS cascade considers importance, origin, specificity and source order. Inline styles normally outrank ordinary author stylesheet rules for the same property.</p>`,
 code:`<!-- Save this file as index.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CSS Methods Demo</title>
  <link rel="stylesheet" href="style.css">
  <style>
    body { font-family: Arial, sans-serif; background: #f5f5f5; }
    #main-title { color: darkred; }
    p { line-height: 1.6; }
  </style>
</head>
<body>
  <header class="site-header">
    <h1 id="main-title">My CSS Blog</h1>
  </header>
  <main class="content">
    <h2>About CSS</h2>
    <p class="intro">CSS controls the appearance of web pages.</p>
    <p style="color: purple;">This paragraph uses inline CSS.</p>
  </main>
</body>
</html>

/* Save the following in a separate file named style.css */
.site-header { background: #202b46; color: white; padding: 20px; }
.content { background: white; margin: 20px auto; padding: 20px; max-width: 700px; }
.intro { color: seagreen; font-weight: bold; }
p { color: #333; }`,
 output:"The page displays a dark header, a centered white content area, a green introductory paragraph and a purple inline-styled paragraph. Keep index.html and style.css in the same folder."
},
{
 title:"CSS Text Formatting and Box Model",
 aim:"To apply CSS text formatting, backgrounds, colors, borders and spacing, and to demonstrate the box model and CSS units such as em, rem, %, and px.",
 theory:`<h3>CSS box model</h3><p>Every HTML element is represented as a rectangular box made up of four layers:</p><ol><li><b>Content:</b> the text, image or other material.</li><li><b>Padding:</b> space between content and border.</li><li><b>Border:</b> the outline around padding and content.</li><li><b>Margin:</b> space outside the border.</li></ol><h3>CSS units</h3><ul><li><b>px:</b> CSS pixel unit.</li><li><b>em:</b> relative to the current element's font size.</li><li><b>rem:</b> relative to the root element's font size.</li><li><b>%:</b> relative to a reference value that depends on the property.</li></ul>`,
 code:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CSS Box Model Demo</title>
  <style>
    html { font-size: 16px; }
    body {
      font-family: Arial, sans-serif;
      background-color: #eef2f7;
      color: #243047;
      margin: 2rem;
    }
    h1 {
      color: #b5122b;
      text-align: center;
      text-decoration: underline;
    }
    .card {
      width: 70%;
      background: white;
      border: 3px solid #263653;
      padding: 1.5rem;
      margin: 2rem auto;
      box-sizing: border-box;
    }
    .card p { font-size: 1em; line-height: 1.6; }
    .small-note { font-size: 0.9rem; }
    .pixel-box {
      background: #f7dfe4;
      border: 2px dashed #b5122b;
      padding: 12px;
      margin-top: 16px;
      width: 240px;
    }
  </style>
</head>
<body>
  <h1>CSS Formatting and Box Model</h1>
  <div class="card">
    <h2>Understanding the Box Model</h2>
    <p>Every HTML element is represented as a rectangular box.</p>
    <p class="small-note">This note uses rem for its font size.</p>
    <div class="pixel-box">This box uses pixel-based spacing.</div>
  </div>
</body>
</html>`,
 output:"A centered heading and a white card appear on a light background. The card shows border, padding and margin, while a nested box demonstrates pixel-based sizing."
},
{
 title:"Responsive Navigation Bar Using Flexbox",
 aim:"To design a responsive navigation bar using Flexbox properties and media queries, adapting the layout to mobile and desktop screen sizes.",
 theory:`<h3>Flexbox properties</h3><ul><li><b>display: flex</b> creates a flexible layout.</li><li><b>justify-content</b> aligns items along the main axis.</li><li><b>align-items</b> aligns items along the cross axis.</li><li><b>flex-wrap</b> allows items to wrap onto another line.</li></ul><h3>Responsive design</h3><p>Media queries apply styles when screen conditions are met. The viewport meta tag tells mobile browsers to use the device width as the layout viewport. min-width and max-width can define responsive breakpoints and fluid sizing.</p>`,
 code:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Responsive Flexbox Navigation</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; }
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      background: #202b46;
      padding: 14px 5%;
    }
    .brand { color: white; font-size: 1.3rem; font-weight: bold; }
    .nav-links { display: flex; align-items: center; gap: 18px; }
    .nav-links a { color: white; text-decoration: none; }
    .content { padding: 30px 5%; }
    @media (max-width: 600px) {
      .navbar { flex-direction: column; gap: 12px; }
      .nav-links { flex-direction: column; gap: 10px; }
      .content { padding: 20px 4%; }
    }
  </style>
</head>
<body>
  <nav class="navbar">
    <div class="brand">MyWebsite</div>
    <div class="nav-links">
      <a href="#home">Home</a><a href="#about">About</a>
      <a href="#services">Services</a><a href="#contact">Contact</a>
    </div>
  </nav>
  <main class="content" id="home">
    <h1>Responsive Web Design</h1>
    <p>Resize the browser window to see the layout adapt.</p>
  </main>
</body>
</html>`,
 output:"On a wide screen, the brand and navigation links appear in a row. At a screen width of 600px or less, the navigation items stack vertically."
},
{
 title:"CSS Hover Effects, Pseudo-elements and Animation",
 aim:"To create interactive hover effects using :hover and :active, insert content using ::before and ::after, and develop a simple CSS animation.",
 theory:`<h3>Pseudo-classes</h3><ul><li><b>:hover</b> applies when the pointer is over an element.</li><li><b>:active</b> applies while an element is being activated or pressed.</li></ul><h3>Pseudo-elements</h3><p><b>::before</b> and <b>::after</b> insert generated content before or after an element's content without adding extra HTML elements. The content property is used with them.</p><h3>Transitions and animations</h3><p>transition makes property changes happen smoothly. @keyframes defines animation stages, which can animate properties such as opacity and transform.</p>`,
 code:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CSS Interactive Effects</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      text-align: center;
      padding: 50px 20px;
      background: #f3f5f8;
    }
    .action-button {
      border: 0; border-radius: 8px; padding: 14px 24px;
      background: #b5122b; color: white; font-size: 16px;
      cursor: pointer;
      transition: transform .25s, background .25s;
    }
    .action-button:hover {
      background: #202b46; transform: scale(1.08);
    }
    .action-button:active { transform: scale(.96); }
    .action-button::after { content: "  →"; font-weight: bold; }
    .notice {
      display: inline-block; margin-top: 35px; padding: 16px 22px;
      background: white; border-left: 4px solid #b5122b;
      animation: fadeIn 1.2s ease-in;
    }
    .notice::before {
      content: "Tip: "; font-weight: bold; color: #b5122b;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(15px); }
      to { opacity: 1; transform: translateY(0); }
    }
  </style>
</head>
<body>
  <h1>CSS Hover and Animation Demo</h1>
  <button class="action-button">Explore</button>
  <p class="notice">Move the pointer over the button to see the effect.</p>
</body>
</html>`,
 output:"The button changes color and grows on hover, then scales down while pressed. The notice fades in, and generated text is added using ::before and ::after."
},
{
 title:"Bootstrap Grid System and GitHub Pages Deployment",
 aim:"To create a responsive webpage using the Bootstrap grid system and utility classes, and to understand how to deploy a static website using GitHub Pages.",
 theory:`<h3>Bootstrap Grid System</h3><p>Bootstrap is a front-end framework with ready-made responsive styles. Its grid is based on containers, rows and columns. Column classes control layout at different breakpoints.</p><h3>Utility classes</h3><p>Utility classes quickly apply spacing, text, color, display, alignment and other styles. Examples include <b>p-4</b>, <b>my-4</b>, <b>bg-dark</b>, <b>text-white</b> and <b>text-center</b>.</p><h3>GitHub Pages deployment</h3><ol><li>Create a GitHub repository.</li><li>Upload the website files and name the homepage index.html.</li><li>Open repository Settings → Pages.</li><li>Choose Deploy from a branch.</li><li>Select the main branch and root folder, then save.</li><li>Wait for publishing and open the generated Pages address.</li></ol>`,
 code:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bootstrap Grid Website</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet">
</head>
<body>
  <header class="bg-dark text-white text-center py-4">
    <h1 class="mb-1">My Static Website</h1>
    <p class="mb-0">Built with Bootstrap Grid</p>
  </header>
  <main class="container my-4">
    <section class="row g-3">
      <div class="col-12 col-md-4">
        <div class="p-4 bg-light border rounded h-100">
          <h2 class="h4">HTML</h2>
          <p class="mb-0">HTML provides webpage structure.</p>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="p-4 bg-light border rounded h-100">
          <h2 class="h4">CSS</h2>
          <p class="mb-0">CSS controls appearance and layout.</p>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="p-4 bg-light border rounded h-100">
          <h2 class="h4">JavaScript</h2>
          <p class="mb-0">JavaScript adds interaction.</p>
        </div>
      </div>
    </section>
  </main>
  <footer class="bg-dark text-white text-center py-3">
    <p class="mb-0">My Static Website</p>
  </footer>
</body>
</html>`,
 output:"The three cards appear in one row on medium and larger screens. On small screens they stack vertically. Bootstrap styling requires an internet connection because it is loaded from a CDN."
}
];

let currentPractical = 0;
let currentTab = "aim";
const panel = document.getElementById("panel");

function escapeHtml(value) {
  return value.replace(/[&<>"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
}
function renderPanel() {
  const item = practicals[currentPractical];
  document.getElementById("practicalNumber").textContent = `PRACTICAL ${String(currentPractical+1).padStart(2,"0")}`;
  document.getElementById("practicalTitle").textContent = item.title;
  document.querySelectorAll(".nav-item").forEach((b,i)=>b.classList.toggle("active",i===currentPractical));
  document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===currentTab));
  if(currentTab==="aim"){
    panel.innerHTML = `<h3>Aim</h3><p>${item.aim}</p><div class="output-box"><h4>Practical Details</h4><p><b>Subject:</b> Introduction to Web Technologies<br><b>Student:</b> Sayna Arora<br><b>Roll Number:</b> 2610998657</p>${item.pdf?'<p><a href="practical1.pdf" target="_blank" rel="noopener">Open Practical 1 Theory PDF ↗</a></p>':''}</div>`;
  } else if(currentTab==="theory"){
    panel.innerHTML = item.theory;
  } else if(currentTab==="code"){
    panel.innerHTML = `<h3>Complete Source Code</h3><p>Copy the code and save it using the appropriate file extension.</p><div class="code-wrap"><div class="code-head"><span>HTML / CSS SOURCE</span><button class="copy-btn" id="copyCode">Copy Code</button></div><pre><code id="sourceCode">${escapeHtml(item.code)}</code></pre></div>`;
    document.getElementById("copyCode").addEventListener("click", async ()=>{
      try { await navigator.clipboard.writeText(item.code); document.getElementById("copyCode").textContent="Copied!"; }
      catch { document.getElementById("copyCode").textContent="Select and copy"; }
    });
  } } else {
    if (currentPractical === 0) {
      panel.innerHTML = `
        <h3>Output / Observation</h3>
        <div class="output-box">
          <h4>Result</h4>
          <p>${item.output}</p>
          <p>Open your browser's Developer Tools and select the Network tab to observe HTTP requests.</p>
        </div>
      `;
    } else {
      let previewHTML = item.code;

      // Practical 4: combine HTML and separate CSS for preview
      if (currentPractical === 3) {
        const marker = "/* Save the following in a separate file named style.css */";
        const splitAt = previewHTML.indexOf(marker);

        if (splitAt !== -1) {
          const css = previewHTML.slice(splitAt + marker.length);
          previewHTML = previewHTML.slice(0, splitAt);

          previewHTML = previewHTML.replace(
            "</head>",
            `<style>${css}</style></head>`
          );
        }
      }

      panel.innerHTML = `
        <h3>Live Website Preview</h3>
        <div class="output-box">
          <h4>Result</h4>
          <p>${item.output}</p>
        </div>

        <div style="margin-top:20px;">
          <iframe
            id="outputPreview"
            title="Practical website preview"
            sandbox="allow-scripts allow-forms"
            style="
              width:100%;
              height:480px;
              border:1px solid #ccc;
              border-radius:10px;
              background:white;
            ">
          </iframe>
        </div>

        <h4 style="margin-top:20px;">Conclusion</h4>
        <p>Thus, the objectives of Practical ${currentPractical+1} have been studied and demonstrated using the relevant web technologies.</p>
      `;

      document.getElementById("outputPreview").srcdoc = previewHTML;
    }
  }
}
document.querySelectorAll(".nav-item").forEach(button=>{
  button.addEventListener("click",()=>{
    currentPractical=Number(button.dataset.practical);
    currentTab="aim";
    renderPanel();
    document.getElementById("sidebar").classList.remove("open");
    window.scrollTo({top:0,behavior:"smooth"});
  });
});
document.querySelectorAll(".tab").forEach(button=>{
  button.addEventListener("click",()=>{currentTab=button.dataset.tab;renderPanel();});
});
document.getElementById("menuToggle").addEventListener("click",()=>{
  document.getElementById("sidebar").classList.toggle("open");
});
renderPanel();
