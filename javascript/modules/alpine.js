import Alpine from 'alpinejs';
import { collapse } from '@alpinejs/collapse';

export function initAlpineJS() {
	Alpine.plugin(collapse);

	window.Alpine = Alpine;

	Alpine.data('copyColor', () => ({
		copied: false,
		copiedTimer: null,

		copy(colorCode) {
			// Copy the text inside the text field
			navigator.clipboard.writeText(colorCode);
			this.copied = true;

			// Restart timer on repeated clicks
			clearTimeout(this.copiedTimer);
			this.copiedTimer = setTimeout(() => {
				this.copied = false;
			}, 2000);
		},
	}));

	Alpine.start();
}
