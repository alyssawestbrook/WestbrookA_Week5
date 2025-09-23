(() => {
	const buttons = document.querySelectorAll('.play-btn');
	const audio = new Audio();
	let currentBtn = null;

	function setPlaying(btn, playing) {
		btn.setAttribute('aria-pressed', String(playing));
		btn.textContent = playing ? 'Pause' : 'Play';
		const card = btn.closest('.track-card');
		if (playing) card.classList.add('playing'); else card.classList.remove('playing');
	}

	buttons.forEach(btn => {
		btn.addEventListener('click', () => {
			const src = btn.dataset.src;
			// If clicking the currently playing button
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

			// Switch to a new track
			if (currentBtn) setPlaying(currentBtn, false);
			currentBtn = btn;
			audio.src = src;
			audio.play().then(() => setPlaying(btn, true)).catch(err => {
				console.warn('Playback failed', err);
			});
		});
	});

	// When track ends, reset button
	audio.addEventListener('ended', () => {
		if (currentBtn) setPlaying(currentBtn, false);
		currentBtn = null;
	});
})();

