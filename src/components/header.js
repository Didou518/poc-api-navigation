// web component
class HeaderSite extends HTMLElement {
  
    // connect component
    connectedCallback() {
      this.innerHTML = `
        <nav class="header">
          <a href="/">Home</a>
          <a href="/list">List</a>
        </nav>
      `;
    }
    
  }
  
  // register component
  customElements.define( 'header-site', HeaderSite );