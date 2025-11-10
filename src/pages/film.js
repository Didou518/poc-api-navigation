import '../components/header.js';
// web component
class FilmPage extends HTMLElement {
	constructor() {
		super();
		this.film = {};
	}

	static get observedAttributes() {
		return ['film'];
	}

	attributeChangedCallback(name, oldValue, newValue) {
		if (oldValue === newValue) return;
		this.film = JSON.parse(decodeURIComponent(newValue));
	}
	// connect component
	async connectedCallback() {
		this.innerHTML = `
		<header-site></header-site>
		<main class="filmPage">
			<h1>${this.film.Title}</h1>
			<p>${this.film.Year}</p>
			<img src="${this.film.Poster}" alt="${this.film.Title}">
		</main>
	`;
	}
}

// register component
customElements.define('film-page', FilmPage);
