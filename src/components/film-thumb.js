// web component
class FilmThumb extends HTMLElement {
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
	connectedCallback() {
		const film = document.createElement('div');
		film.classList.add('film');
		film.innerHTML = `
			<h2>${this.film.Title}</h2>
			<p>${this.film.Year}</p>
			<img src="${this.film.Poster}" alt="${this.film.Title}">
		`;
		this.appendChild(film);
		film.addEventListener('click', () => {
			navigation.navigate(`/film/${this.film.Title}`, {
				info: this.film,
			});
		});
	}
}

// register component
customElements.define('film-thumb', FilmThumb);
