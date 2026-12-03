const username = document.getElementById("discord-username");
const copyButton = document.getElementById("copy-username");
const status = document.getElementById("copy-status");

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  status.textContent = "";
  try {
    await navigator.clipboard.writeText(username.value);
    status.textContent = "Copied!";
  } catch {
    username.focus();
    username.select();
    status.textContent = "Copy the selected username manually.";
  }
});
