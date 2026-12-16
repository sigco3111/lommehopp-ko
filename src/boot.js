import('./main.js').catch(() => {
  const loading = document.getElementById('loading')
  if (loading.textContent.includes('산을 불러오는 중')) {
    loading.textContent = '산을 불러오지 못했습니다. 연결을 확인하고 다시 시도하세요.'
  }
  const retry = document.createElement('button')
  retry.textContent = '다시 불러오기'
  retry.onclick = () => location.reload()
  const guide = document.createElement('a')
  guide.href = 'spillguide.html'
  guide.textContent = '게임 가이드 보기'
  guide.className = 'guideLink'
  loading.append(retry, guide)
})
