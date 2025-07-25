const text = "hello";
const bytes = new TextEncoder().encode(text); // Uint8Array

const hex = Array.from(bytes)
  .map((b) => b.toString(16).padStart(2, "0"))
  .join("");

console.log(hex); // "68656c6c6f"

const hexString = "68656c6c6f";
const byteArray = new Uint8Array(
  hexString.match(/.{1,2}/g).map((byte) => parseInt(byte, 16))
);
const decoded = new TextDecoder().decode(byteArray);

console.log(decoded); // "hello"
