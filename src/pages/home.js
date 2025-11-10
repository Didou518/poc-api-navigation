import '../components/header.js';

// web component
class HomePage extends HTMLElement {
	// connect component
	connectedCallback() {
		this.innerHTML = `
        <header-site></header-site>
        <main>
          <h1>Home Page!</h1>
        </main>
      `;
	}
}

// register component
customElements.define('home-page', HomePage);
