async function initHome() {
  const data = await getText();

  document.getElementById('titleName').textContent = data.title_name;
}