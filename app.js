fetch('assets/text.json')
  .then(response => response.json())
  .then(data => {
    document.getElementById('titleName').textContent = data.title_name;
  })
  .catch(error => console.error('Error loading JSON:', error));