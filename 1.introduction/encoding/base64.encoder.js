const txt = "Hello";
const encoded = btoa(txt);
console.log(encoded);
const decoded = atob(encoded);
console.log(decoded);
