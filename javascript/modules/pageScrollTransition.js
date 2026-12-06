import { ScrollTrigger } from 'gsap/ScrollTrigger';

const TITLE = '[data-header-nav-transition="main-title"]';
const currentPath = () => window.location.pathname + window.location.search;

export function pageScrollTransition() {
	let lastPath = currentPath();

	// Back/forward to another page (not just a hash): reload, since previous pages are no longer in the DOM
	window.addEventListener('popstate', () => {
		if (currentPath() !== lastPath) window.location.reload();
	});

	const content = document.querySelector('[data-scroll-transition="content"]');
	if (!content) return;

	// Append all content to this container
	const transitionContainer = content.parentElement;

	// Fetch next page and append its content below the current one
	async function loadPage(url) {
		const response = await fetch(url);
		if (!response.ok) throw new Error(`Response status: ${response.status}`);

		const newDoc = new DOMParser().parseFromString(await response.text(), 'text/html');
		const newContent = newDoc.querySelector('[data-scroll-transition="content"]');
		if (!newContent) throw new Error('Next container not found');

		// Passed as detail of pageLoaded and pageSwitched events
		const page = {
			url,
			title: newDoc.title,
			newDoc,
			newContent,
			parentPageChanged: document.querySelector(TITLE)?.textContent.trim() !== newDoc.querySelector(TITLE)?.textContent.trim(),
		};

		transitionContainer.append(newContent);

		// Safari doesn't (re)start loading videos parsed by DOMParser once they're moved into the page
		newContent.querySelectorAll('video').forEach((video) => video.load());

		// Re-init JS for new elements
		document.dispatchEvent(new CustomEvent('pageLoaded', { detail: page }));

		watchFooter(newContent);
		return page;
	}

	// Old page's footer has scrolled out, so the new page is at the top of the viewport
	function switchPage(oldContent, page) {
		oldContent.remove();
		window.lenis.scrollTo(0, { immediate: true, force: true });

		history.pushState(null, '', page.url);
		lastPath = currentPath();
		document.title = page.title;

		document.dispatchEvent(new CustomEvent('pageSwitched', { detail: page }));

		// Re-measure once layout has settled without the old page
		requestAnimationFrame(() => ScrollTrigger.refresh());
	}

	function watchFooter(content) {
		const footer = content.querySelector('[data-next-page]');
		if (!footer) return;

		const url = footer.dataset.nextPage;
		let nextPage;

		ScrollTrigger.create({
			trigger: footer,
			start: 'top bottom',
			end: 'bottom top',
			once: true,
			onEnter: () => {
				nextPage = loadPage(url);
			},
			onLeave: async () => {
				try {
					// Fetch may still be running (slow network, fast scroll). Load now if onEnter was skipped.
					switchPage(content, await (nextPage ?? loadPage(url)));
				} catch (error) {
					console.error(error.message);
					// Fall back to a normal navigation instead of leaving an empty page
					window.location.href = url;
				}
			},
		});
	}

	watchFooter(content);
}
