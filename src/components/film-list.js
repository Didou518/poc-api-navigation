import '../components/film-thumb.js';

// web component
class FilmList extends HTMLElement {
	constructor() {
		super();
		this.films = [];
	}

	static get observedAttributes() {
		return ['films'];
	}

	attributeChangedCallback(name, oldValue, newValue) {
		if (oldValue === newValue) return;
		this.films = JSON.parse(decodeURIComponent(newValue));
	}

	buildFilmThumbs(films) {
		return films
			.map(
				film =>
					`<li><film-thumb film="${encodeURIComponent(JSON.stringify(film))}"></film-thumb></li>`
			)
			.join('');
	}

	// connect component
	connectedCallback() {
		this.innerHTML = `
			<ul class="filmList">
				${this.buildFilmThumbs(this.films)}
			</ul>
		`;
	}
}

// register component
customElements.define('film-list', FilmList);
