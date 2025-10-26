const video = document.getElementById("scrollVideo");

video.addEventListener("loadedmetadata", () => {
  // 초기 스크롤 위치에 맞춰 비디오 시간 설정
  const scrollTop = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  const scrollFraction = scrollTop / maxScroll;
  video.currentTime = video.duration * scrollFraction;
});

// 스크롤 시마다 비디오 재생 시간 동기화
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  const scrollFraction = scrollTop / maxScroll;
  const duration = video.duration;

  if (!isNaN(duration)) {
    video.currentTime = duration * scrollFraction;
  }
});
