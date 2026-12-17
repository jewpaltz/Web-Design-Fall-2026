function showImage(selector) {
  function render() {
    var target = document.querySelector(selector);
    var src = decodeURIComponent(location.hash.slice(1));
    if (!target || !src) return;
    var img = document.createElement('img');
    img.src = src;
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'contain';
    target.replaceChildren(img);
  }
  render();
  window.addEventListener('hashchange', render);
}
