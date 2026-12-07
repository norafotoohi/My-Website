let textPromise = null;

function getText() {
  if (!textPromise) {
    textPromise = fetch('../assets/text.json').then(r => r.json());
  }
  return textPromise;
}

async function loadPage(name) {
  const html = await (await fetch('/pages/' + name + '.html')).text();
  document.getElementById('content-area').innerHTML = html;

  const init = window['init' + name[0].toUpperCase() + name.slice(1)];
  if (init) await init();
}

loadPage('home');