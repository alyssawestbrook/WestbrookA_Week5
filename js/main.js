(() => {
	// Data for songs — replace `src` with your files if needed
	const songs = [
			{
				id: 1,
				title: 'Sparks Fly',
				artist: 'Taylor Swift',
				img: 'Images/SparksFlyAlbumCover_Week4.webp',
				src: 'Audio/SparksFlyAudio_Week4.mp3'
			},
			{
				id: 2,
				title: 'Legends',
				artist: 'Kelsea Ballerini',
				img: 'Images/LegendsAlbumCover_Week4.webp',
				src: 'Audio/LegendsAudio_Week4.mp3'
			},
			{
				id: 3,
				title: 'Play it Again',
				artist: 'Luke Bryan',
				img: 'Images/PlayItAgain_Week4.webp',
				src: 'Audio/PlayItAgainAudio_Week4.mp3'
			}
	];

	const container = document.getElementById('tracks-container');
	if (!container) return;

	// Render song cards
	songs.forEach(song => {
		const article = document.createElement('article');
		article.className = 'track-card';
		article.dataset.trackId = song.id;

		article.innerHTML = `
			<img class="cover" src="${song.img}" alt="${song.title} album cover">
			<div class="track-info">
				<h2 class="title">${song.title}</h2>
				<p class="artist">${song.artist}</p>
			</div>
			<button class="play-btn" data-src="${song.src}" aria-pressed="false">Play</button>
		`;

		container.appendChild(article);
	});

	// Player logic (single Audio instance)
	const buttons = document.querySelectorAll('.play-btn');
	const audio = new Audio();
	let currentBtn = null;

	function setPlaying(btn, playing) {
		btn.setAttribute('aria-pressed', String(playing));
		btn.textContent = playing ? 'Pause' : 'Play';
		const card = btn.closest('.track-card');
		if (card) {
			if (playing) card.classList.add('playing'); else card.classList.remove('playing');
		}
	}

	buttons.forEach(btn => {
		btn.addEventListener('click', () => {
			const src = btn.dataset.src;
			if (!src) return;

			if (currentBtn === btn) {
				if (!audio.paused) {
					audio.pause();
					setPlaying(btn, false);
				} else {
					audio.play();
					setPlaying(btn, true);
				}
				return;
			}

			if (currentBtn) setPlaying(currentBtn, false);
			currentBtn = btn;
			audio.src = src;
			audio.play().then(() => setPlaying(btn, true)).catch(err => {
				console.error('Playback failed', err);
			});
		});
	});
    
	audio.addEventListener('ended', () => {
		if (currentBtn) setPlaying(currentBtn, false);
		currentBtn = null;
	});
})();

