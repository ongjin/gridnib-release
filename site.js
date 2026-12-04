const choices = [...document.querySelectorAll('button[data-view]')];
for (const choice of choices) {
  choice.addEventListener('click', () => {
    for (const item of choices) {
      const selected = item === choice;
      item.setAttribute('aria-pressed', String(selected));
      document.getElementById(item.dataset.view).hidden = !selected;
    }
  });
}
