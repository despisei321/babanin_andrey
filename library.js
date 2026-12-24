(() => {
 const query = document.getElementById('material-query');
 const category = document.getElementById('material-category');
 const grade = document.getElementById('material-grade');
 if (!query || !category || !grade) return;
 const cards = [...document.querySelectorAll('.material-card')];
 const status = document.getElementById('material-count');
 const empty = document.getElementById('material-empty');
 const normalize = value => value.toLocaleLowerCase('ru').replace(/ё/g,'е').trim();
 const update = () => {
  const tokens = normalize(query.value).split(/\s+/).filter(Boolean);
  let count = 0;
  cards.forEach(card => {
   const text = normalize(card.dataset.search);
   const visible = tokens.every(token => text.includes(token)) &&
    (!category.value || card.dataset.category === category.value) &&
    (!grade.value || card.dataset.grade === grade.value);
   card.hidden = !visible;
   count += Number(visible);
  });
  status.textContent = 'Показано ' + count + ' из ' + cards.length;
  empty.hidden = count !== 0;
 };
 query.addEventListener('input', update);
 category.addEventListener('change', update);
 grade.addEventListener('change', update);
 document.getElementById('material-reset').addEventListener('click', () => {
  query.value = ''; category.value = ''; grade.value = ''; update(); query.focus();
 });
 update();
})();
