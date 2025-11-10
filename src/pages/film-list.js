import '../components/header.js';
import '../components/film-list.js';
// web component
class FilmListPage extends HTMLElement {
	get films() {
		return fetch(`https://www.omdbapi.com/?apikey=337f28a9&s=batman`)
			.then(response => response.json())
			.then(data => data.Search)
			.catch(error => console.error('Error fetching films:', error));
	}

	// connect component
	async connectedCallback() {
		const films = await this.films;

		this.innerHTML = `
		<header-site></header-site>
		<main>
			<h1>Film List Page!</h1>
			<input type="text" id="search" placeholder="Search for a film">
			<film-list films="${encodeURIComponent(JSON.stringify(films))}"></film-list>
		</main>
	  `;
	}
}

// register component
customElements.define('film-list-page', FilmListPage);
