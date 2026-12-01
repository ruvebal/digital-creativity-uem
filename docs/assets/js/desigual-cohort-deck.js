/**
 * Desigual cohort deck — blurred YouTube backdrop(s).
 * Films: born = UboRjAfP1Rw, doll = gLb-wzolnqE; none = metaphor-only / withdrawn.
 * Per-film sequential seek from 0: t_i = i * (span / countInFilm).
 * Scroll-page opacity bug fixed in CSS (same as Drawing Prada).
 */
(() => {
	const FILMS = {
		born: {
			id: 'UboRjAfP1Rw',
			poster: 'yt-born-to-disobey.jpg',
			label: 'Born to Disobey',
		},
		doll: {
			id: 'gLb-wzolnqE',
			poster: 'yt-not-a-doll.jpg',
			label: 'Not a Doll',
		},
	};
	const SPAN = 54;

	const body = document.body;
	if (!body.classList.contains('desigual-cohort-deck')) return;

	const slidesRoot = document.getElementById('slides');
	if (!slidesRoot) return;

	const sections = [...slidesRoot.querySelectorAll('section[data-slide-id]')];
	const byFilm = { born: [], doll: [] };
	sections.forEach((section) => {
		const film = section.dataset.ytFilm || 'born';
		section.dataset.ytFilm = film;
		if (film === 'born' || film === 'doll') byFilm[film].push(section);
	});
	Object.keys(byFilm).forEach((key) => {
		const list = byFilm[key];
		const n = Math.max(1, list.length);
		const step = SPAN / n;
		list.forEach((section, i) => {
			section.dataset.ytStart = String(Math.round(i * step));
		});
	});

	const base = (body.dataset.baseUrl || '').replace(/\/$/, '');
	const posterDir = `${base}/assets/images/master-lectures/desigual-cohort`;

	const backdrop = document.createElement('div');
	backdrop.className = 'dq-yt-backdrop';
	backdrop.setAttribute('aria-hidden', 'true');
	const poster = document.createElement('div');
	poster.className = 'dq-yt-backdrop__poster';
	const iframe = document.createElement('iframe');
	iframe.className = 'dq-yt-backdrop__frame';
	iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
	iframe.referrerPolicy = 'strict-origin-when-cross-origin';
	iframe.setAttribute('allowfullscreen', '');
	const veil = document.createElement('div');
	veil.className = 'dq-yt-backdrop__veil';
	backdrop.append(poster, iframe, veil);
	body.prepend(backdrop);

	const timecode = document.createElement('div');
	timecode.className = 'dq-timecode';
	timecode.setAttribute('aria-live', 'polite');
	body.append(timecode);

	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	let lastKey = '';

	const format = (s) => {
		const m = Math.floor(s / 60);
		const r = s % 60;
		return `${m}:${String(r).padStart(2, '0')}`;
	};

	const applyFilm = (filmKey, start) => {
		const hasMetaphor = Boolean(
			typeof Reveal !== 'undefined' &&
				Reveal.getCurrentSlide &&
				Reveal.getCurrentSlide()?.classList?.contains('dq-metaphor-slide'),
		);
		backdrop.classList.toggle('dq-yt-backdrop--dimmed', hasMetaphor || filmKey === 'none');

		if (filmKey === 'none' || !FILMS[filmKey]) {
			const key = `none|${hasMetaphor}`;
			if (key === lastKey) return;
			lastKey = key;
			iframe.removeAttribute('src');
			poster.style.backgroundImage = '';
			timecode.textContent = 'film · retirado / metáfora';
			return;
		}

		const film = FILMS[filmKey];
		const key = `${film.id}|${start}`;
		if (key === lastKey) return;
		lastKey = key;
		poster.style.backgroundImage = `url(${posterDir}/${film.poster})`;
		iframe.title = `${film.label} (fondo difuminado)`;
		timecode.textContent = `${film.label} · ${format(start)}`;
		const params = new URLSearchParams({
			start: String(start),
			autoplay: reduced ? '0' : '1',
			mute: '1',
			controls: '0',
			modestbranding: '1',
			rel: '0',
			playsinline: '1',
			loop: '1',
			playlist: film.id,
		});
		iframe.src = `https://www.youtube-nocookie.com/embed/${film.id}?${params.toString()}`;
	};

	const sync = () => {
		const current =
			typeof Reveal !== 'undefined' && Reveal.getCurrentSlide
				? Reveal.getCurrentSlide()
				: sections[0];
		const filmKey = current?.dataset?.ytFilm || 'born';
		const start = Number.parseInt(current?.dataset?.ytStart || '0', 10);
		applyFilm(filmKey, Number.isFinite(start) ? start : 0);
		const hasMetaphor = Boolean(current?.classList?.contains('dq-metaphor-slide'));
		backdrop.classList.toggle('dq-yt-backdrop--dimmed', hasMetaphor || filmKey === 'none');
	};

	const boot = () => {
		sync();
		if (typeof Reveal !== 'undefined' && Reveal.on) {
			Reveal.on('slidechanged', sync);
		}
	};

	const whenRevealReady = () => {
		if (typeof Reveal === 'undefined') {
			setTimeout(whenRevealReady, 50);
			return;
		}
		if (Reveal.isReady && Reveal.isReady()) {
			boot();
			return;
		}
		Reveal.on('ready', boot);
	};

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', whenRevealReady);
	} else {
		whenRevealReady();
	}
})();
