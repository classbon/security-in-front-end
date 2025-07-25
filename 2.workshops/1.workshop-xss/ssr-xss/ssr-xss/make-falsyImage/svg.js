const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100">
  <rect width="100" height="100" style="fill:green;" />
  <script>alert("we did it ! ");</script>
</svg>`;

const base64 = Buffer.from(svg).toString("base64");
console.log("data:image/svg+xml;base64," + base64);
