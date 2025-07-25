const encoder = new TextEncoder();
const data = encoder.encode("Hello");
console.log(data);

const decoder = new TextDecoder();
const text = decoder.decode(data);
console.log(text);
