(() => {
  const links = [...document.querySelectorAll('.award-card a')];
  if (!links.length || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'award-viewer';
  dialog.setAttribute('aria-label', 'Просмотр документа');
  dialog.innerHTML = '<div class="viewer-top"><span class="viewer-count" aria-live="polite"></span><button type="button" class="viewer-close">Закрыть</button></div><div class="viewer-stage"><img class="viewer-image" alt=""></div><p class="viewer-caption"></p><div class="viewer-bottom"><button type="button" class="viewer-prev">Предыдущая</button><button type="button" class="viewer-next">Следующая</button></div>';
  document.body.append(dialog);
  const image = dialog.querySelector('.viewer-image'), caption = dialog.querySelector('.viewer-caption'),
    count = dialog.querySelector('.viewer-count'), prev = dialog.querySelector('.viewer-prev'), next = dialog.querySelector('.viewer-next');
  let group = [], index = 0, opener = null;
  function show(i) {
    if (i < 0 || i >= group.length) return;
    index = i;
    const link = group[index], label = link.querySelector('img').alt;
    image.src = link.href;
    image.alt = label;
    caption.textContent = label;
    count.textContent = (index + 1) + ' из ' + group.length;
    prev.disabled = index === 0;
    next.disabled = index === group.length - 1;
  }
  links.forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    opener = link;
    group = [...link.closest('.award-grid').querySelectorAll('.award-card a')];
    show(group.indexOf(link));
    dialog.showModal();
  }));
  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  dialog.querySelector('.viewer-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });
  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
})();
