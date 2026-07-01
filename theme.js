// 다크모드 토글 — 버튼 클릭 시 테마 전환, localStorage에 저장/복원
(function () {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  render();

  btn.addEventListener('click', function () {
    const dark = root.getAttribute('data-theme') === 'dark';
    root.setAttribute('data-theme', dark ? 'light' : 'dark');
    try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch (e) {}
    render();
  });

  function render() {
    const dark = root.getAttribute('data-theme') === 'dark';
    btn.innerHTML = dark
      ? '<i class="bi bi-sun-fill" aria-hidden="true"></i>'
      : '<i class="bi bi-moon-stars-fill" aria-hidden="true"></i>';
  }
})();
