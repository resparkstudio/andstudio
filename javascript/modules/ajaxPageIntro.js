// POST to admin-ajax.php, returns parsed JSON response
async function postAjax(action, data) {
	// Localized in functions.php
	const { ajax_url, nonce } = window.andstudioAjaxData;

	const formData = new FormData();
	formData.append('action', action);
	formData.append('nonce', nonce);
	Object.entries(data).forEach(([key, value]) => formData.append(key, value));

	const response = await fetch(ajax_url, {
		method: 'POST',
		body: formData,
	});

	if (!response.ok) {
		throw new Error(`Response status: ${response.status}`);
	}

	return response.json();
}

export function ajaxPagePasswordForm() {
	const form = document.querySelector('[data-page-password-form]');

	if (!form) return;

	const passwordFieldWrap = form.querySelector('[data-page-password-input-wrap]');
	const passwordField = form.querySelector('[name="page_password"]');
	const pageID = form.querySelector('[name="page_id"]').value;

	passwordField.addEventListener('input', () => {
		passwordFieldWrap.classList.remove('error');
	});

	form.addEventListener('submit', async (e) => {
		e.preventDefault();

		try {
			const data = await postAjax('andstudio_page_password_auth', {
				password: passwordField.value,
				page_id: pageID,
			});

			if (data.success) {
				window.location.reload();
			} else {
				passwordFieldWrap.classList.add('error');
			}
		} catch (error) {
			console.error(error.message);
		}
	});
}

export function ajaxPageEntryCta() {
	const entryBtn = document.querySelector('[data-intro-enter-btn]');

	if (!entryBtn) return;

	entryBtn.addEventListener('click', async () => {
		try {
			const data = await postAjax('andstudio_unprotected_page_entry_cookie', {
				page_id: entryBtn.dataset.introEnterBtn,
			});

			if (data.success) {
				window.location.reload();
			}
		} catch (error) {
			console.error(error.message);
		}
	});
}
