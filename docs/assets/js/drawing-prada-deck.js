/**
 * Drawing Prada deck — blurred YouTube campaign film as full-screen backdrop.
 * Sequential seek: t_i = 54 + i * (54 / slideCount) seconds (start cue 0:54).
 * Opaque Reveal/pass-track fills used to hide this; CSS clears them.
 */
(() => {
	const YT_ID = 'jTiRRC-I1So';
	const BASE_START = 54;
	const body = document.body;
	if (!body.classList.contains('drawing-prada-deck')) return;

	const slidesRoot = document.getElementById('slides');
	if (!slidesRoot) return;

	const sections = [...slidesRoot.querySelectorAll(':scope > section')];
	const n = Math.max(1, sections.length);
	const step = BASE_START / n;

	sections.forEach((section, i) => {
		const start = Math.round(BASE_START + i * step);
		section.dataset.ytStart = String(start);
	});

	const backdrop = document.createElement('div');
	backdrop.className = 'dp-yt-backdrop';
	backdrop.setAttribute('aria-hidden', 'true');
	/* Poster always visible if the embed paints black (autoplay / privacy / automation). */
	const base = (body.dataset.baseUrl || '').replace(/\/$/, '');
	const poster = document.createElement('div');
	poster.className = 'dp-yt-backdrop__poster';
	poster.style.backgroundImage = `url(${base}/assets/images/master-lectures/drawing-prada/yt-poster.jpg)`;
	const iframe = document.createElement('iframe');
	iframe.className = 'dp-yt-backdrop__frame';
	iframe.title = 'Prada Holiday 2026 — Drawing Prada: Animated by Hand (fondo difuminado)';
	iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
	iframe.referrerPolicy = 'strict-origin-when-cross-origin';
	iframe.setAttribute('allowfullscreen', '');
	const veil = document.createElement('div');
	veil.className = 'dp-yt-backdrop__veil';
	backdrop.append(poster, iframe, veil);
	body.prepend(backdrop);

	const timecode = document.createElement('div');
	timecode.className = 'dp-timecode';
	timecode.setAttribute('aria-live', 'polite');
	body.append(timecode);

	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	let lastStart = -1;

	const format = (s) => {
		const m = Math.floor(s / 60);
		const r = s % 60;
		return `${m}:${String(r).padStart(2, '0')}`;
	};

	const seek = (start) => {
		if (start === lastStart) return;
		lastStart = start;
		timecode.textContent = `film · ${format(start)}`;
		const params = new URLSearchParams({
			start: String(start),
			autoplay: reduced ? '0' : '1',
			mute: '1',
			controls: '0',
			modestbranding: '1',
			rel: '0',
			playsinline: '1',
			loop: '1',
			playlist: YT_ID,
		});
		iframe.src = `https://www.youtube-nocookie.com/embed/${YT_ID}?${params.toString()}`;
	};

	const sync = () => {
		const current =
			typeof Reveal !== 'undefined' && Reveal.getCurrentSlide
				? Reveal.getCurrentSlide()
				: sections[0];
		const start = Number.parseInt(current?.dataset?.ytStart || String(BASE_START), 10);
		seek(Number.isFinite(start) ? start : BASE_START);
		const hasMetaphor = Boolean(current?.classList?.contains('dp-metaphor-slide'));
		backdrop.classList.toggle('dp-yt-backdrop--dimmed', hasMetaphor);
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
