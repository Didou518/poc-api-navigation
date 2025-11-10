function shouldNotIntercept(navigationEvent) {
	return (
		!navigationEvent.canIntercept ||
		// If this is just a hashChange,
		// just let the browser handle scrolling to the content.
		navigationEvent.hashChange ||
		// If this is a download,
		// let the browser perform the download.
		navigationEvent.downloadRequest ||
		// If this is a form submission,
		// let that go to the server.
		navigationEvent.formData
	);
}

const appElement = document.querySelector('#app');

window.navigation.addEventListener('navigate', event => {
	console.log('navigate', event);
	if (shouldNotIntercept(event)) {
		return;
	}

	const url = new URL(event.destination.url);
	const path = url.pathname;

	if (path === '/') {
		event.intercept({
			handler: () => {
				appElement.innerHTML = '<home-page></home-page>';
			},
		});
	} else if (path === '/list') {
		event.intercept({
			handler: () => {
				appElement.innerHTML = '<film-list-page></film-list-page>';
			},
		});
	} else if (path.startsWith('/film/')) {
		event.intercept({
			handler: () => {
				appElement.innerHTML = `<film-page film="${encodeURIComponent(JSON.stringify(event.info))}"></film-page>`;
			},
		});
	}
});
