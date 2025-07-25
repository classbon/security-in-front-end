import { Buffer } from "buffer";
import base32 from "hi-base32";

const text = "hello";
const encoded = base32.encode(text); // "NBSWY3DP"
const decoded = base32.decode(encoded); // "hello"

console.log(encoded, decoded);
