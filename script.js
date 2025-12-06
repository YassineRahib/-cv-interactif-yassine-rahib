document.addEventListener('DOMContentLoaded', function () {
	// Smooth scroll for nav links
	document.querySelectorAll('a[href^="#"]').forEach(function (link) {
		link.addEventListener('click', function (e) {
			const targetId = this.getAttribute('href');
			if (!targetId || targetId === '#') return;
			const target = document.querySelector(targetId);
			if (target) {
				e.preventDefault();
				target.scrollIntoView({ behavior: 'smooth', block: 'start' });
				history.replaceState(null, '', targetId);
			}
		});
	});

	// Active nav link on scroll
	const sections = document.querySelectorAll('main section, main article');
	const navLinks = document.querySelectorAll('#navList a');
	const obsOptions = { root: null, rootMargin: '0px', threshold: 0.5 };
	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				const id = entry.target.id;
				navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
			}
		});
	}, obsOptions);
	sections.forEach(s => observer.observe(s));

	// Animate skills when visible
	const skills = document.querySelectorAll('.progress.skill');
	const skillsObserver = new IntersectionObserver((entries, obs) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				const bars = entry.target.querySelectorAll('.progress-bar');
				bars.forEach((bar, i) => {
					const parent = bar.closest('.progress.skill');
					const pct = parent ? parent.getAttribute('data-percent') : bar.getAttribute('data-percent');
					bar.style.width = pct + '%';
					bar.setAttribute('aria-valuenow', pct);
				});
				obs.unobserve(entry.target);
			}
		});
	}, { threshold: 0.25 });
	skills.forEach(s => skillsObserver.observe(s));

	// Portfolio modal fill
	const modal = document.getElementById('modalProject');
	if (modal) {
		modal.addEventListener('show.bs.modal', function (e) {
			const button = e.relatedTarget;
			const title = button.getAttribute('data-title') || 'Projet';
			const desc = button.getAttribute('data-desc') || '';
			modal.querySelector('.modal-title').textContent = title;
			modal.querySelector('#modalDesc').textContent = desc;
		});
	}

	// Contact form (simulation)
	const contactForm = document.getElementById('contactForm');
	if (contactForm) {
		contactForm.addEventListener('submit', function (e) {
			e.preventDefault();
			const alert = document.getElementById('contactAlert');
			alert.classList.remove('d-none');
			setTimeout(() => {
				alert.classList.add('d-none');
				contactForm.reset();
			}, 2200);
		});
	}

});