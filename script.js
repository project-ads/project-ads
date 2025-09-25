  fetch('data.json')
  .then((response) => response.json())
  .then((data) => {
    const player = document.getElementById('video-player');
    const skipBtn = document.getElementById('skip-btn');
    const status = document.getElementById('status');
    const title = document.getElementById('video-title');

    // Load Ad First
    title.textContent = data.ad.title;
    player.src = data.ad.url;
    status.textContent = 'Ad: ' + data.ad.title;

    let adDuration = 10; // seconds
    let skipTime = 5; // seconds
    let adSkipped = false;

    // Show skip button after 5 seconds
    const skipTimer = setTimeout(() => {
      skipBtn.style.display = 'block';
    }, skipTime * 1000);

    // When user clicks "Skip Ad"
    skipBtn.addEventListener('click', () => {
      adSkipped = true;
      playMainVideo();
    });

    // Automatically move to main video after ad ends (or 10s)
    player.addEventListener('timeupdate', () => {
      if (!adSkipped && player.currentTime >= adDuration) {
        playMainVideo();
      }
    });

    player.addEventListener('ended', () => {
      if (!adSkipped) playMainVideo();
    });

 function playMainVideo() {
  clearTimeout(skipTimer);
  skipBtn.style.display = 'none';
  adSkipped = true;

  title.textContent = data.main.title;
  player.src = data.main.url;
  player.controls = true;
  player.muted = false;
  player.play();
  status.textContent = 'Now Playing: ' + data.main.title;

  // Show promo image between 7s and 14s of the main video
  const promoLink = document.getElementById('promo-link');
  const showTime = 7; // when to show image
  const promoDuration = 8; // how long to show
  const promoInterval = setInterval(() => {
    const current = player.currentTime;

    if (current >= showTime && current < showTime + promoDuration) {
      promoLink.style.display = 'block';
    } else {
      promoLink.style.display = 'none';
    }

    if (current >= showTime + promoDuration) {
      clearInterval(promoInterval);
    }
  }, 300); // check every 300ms

    }
  })
  .catch((err) => {
    console.error('Failed to load video data:', err);
    document.getElementById('status').textContent = 'Failed to load videos.';
  });

  