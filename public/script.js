async function fetchData() {
  const output = document.getElementById("output");
  output.textContent = "Loading...";

  try {
    const res = await fetch("/api/github");
    const data = await res.json();
    output.textContent = JSON.stringify(data, null, 2);
  } catch {
    output.textContent = "Error fetching data";
  }
}
