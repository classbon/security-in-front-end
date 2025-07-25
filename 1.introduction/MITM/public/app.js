async function sendData() {
  const response = await fetch("/api/data", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: "Hello from frontend via HTTPS" }),
  });

  const result = await response.json();
  document.getElementById("output").textContent = JSON.stringify(
    result,
    null,
    2
  );
}
