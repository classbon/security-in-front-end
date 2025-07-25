const secret = "abc123"; // 👎 hardcoded
const encrypted = AES.encrypt("some data", secret);
