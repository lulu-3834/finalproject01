// 全域滿版網頁流暢切換開關
function switchPage(pageId) {
  const pages = document.querySelectorAll('.page-section');
  pages.forEach(page => page.classList.remove('active'));

  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  // 自動平滑推回最頂端
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}