/**
 * Front-end JavaScript
 *
 * The JavaScript code you place here will be processed by esbuild. The output
 * file will be created at `../theme/js/script.min.js` and enqueued in
 * `../theme/functions.php`.
 *
 * For esbuild documentation, please see:
 * https://esbuild.github.io/
 */

import { initAlpineJS } from './modules/alpine';
import { smoothScroll } from './modules/smoothScroll';
import { pageScrollTransition } from './modules/pageScrollTransition';
import { ajaxPagePasswordForm, ajaxPageEntryCta } from './modules/ajaxPageIntro';
import {
	introAnimation,
	floatingImagesEffect,
	heroRevealAnimation,
	heroScrollAnimation,
	footerTextFit,
	footerPin,
	horizontalScrollGallery,
} from './modules/animations';
import { menuAnimation, subpageMenuAnimation } from './modules/menu';
import { block6Swiper, cardSwipers, block17Swiper, navigationSwiper, anchorSwiper } from './modules/swipers';
import { navScrollTransition } from './modules/navScrollTransition';
import gsap from 'gsap';

// GSAP contexts of pages in the DOM: [current page, appended next page]
const pageContexts = [];

// These functions will be called again on pageLoaded event (scroll transition)
function initPageLoaded(container = document.querySelector('[data-scroll-transition="content"]')) {
	// Intro page for example
	if (!container) return;

	// Context collects the page's animations, ScrollTriggers and matchMedia so they can be killed when the page is removed
	const ctx = gsap.context(() => {
		heroScrollAnimation(container);
		block6Swiper(container);
		cardSwipers(container);
		block17Swiper(container);
		footerTextFit(container);
		footerPin(container);
		horizontalScrollGallery(container);
		anchorSwiper(container);

		// Swiper isn't GSAP, so destroy its instances manually when the page is removed
		return () => container.querySelectorAll('[data-swiper]').forEach((el) => el.swiper?.destroy());
	});
	pageContexts.push(ctx);
}

document.addEventListener('DOMContentLoaded', () => {
	smoothScroll();
	initPageLoaded();
	initAlpineJS();
	pageScrollTransition();
	navScrollTransition();
	ajaxPagePasswordForm();
	ajaxPageEntryCta();
	introAnimation();
	floatingImagesEffect();
	menuAnimation();
	subpageMenuAnimation();
	heroRevealAnimation();
	navigationSwiper();
});

document.addEventListener('pageLoaded', (e) => {
	// Pass new page's container
	initPageLoaded(e.detail.newContent);
});

// Kill animations and ScrollTriggers of the removed page
document.addEventListener('pageSwitched', () => {
	pageContexts.shift()?.revert();
});
