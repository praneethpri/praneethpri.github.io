class footer extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
        return ['page-name'];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const year = new Date().getFullYear()
        const pageUrl = this.getAttribute("page-name") || 'home';
        const path = window.location.pathname;
        const base = "";
        this.shadowRoot.innerHTML = `
        <style>
         :host {
             display: flow-root;
         }

         footer {
             width: 100%;
             height: auto;
             background: linear-gradient(180deg, #BCD9F6 0%, #1F6CB9 100%);
             margin-top: 3em;
         }

         .footer-div {
             display: flex;
             flex-direction: row;
             height: inherit;
             width: inherit;
             padding: 2em 0 3em 0;
         }

         .footer-links {
             display: grid;
             grid-template-columns: repeat(2, minmax(0, 1fr));
             gap: 1em;
         }

         .footer-links > a {
             display: flex;
             justify-content: center;
             align-items: center;
             text-decoration: none;
             font-family: "Inter", monospace;
             font-size: 0.9em;
             font-weight: bold;
             padding: 0.1em 0.6em;
             min-width: 0;
             text-align: center;
             overflow-wrap: anywhere;
             min-height: 2.5em;
             border: 1px solid white;
             border-radius: calc(2.5em / 2);
             color: #FBFAFE;
             background-color: #1D0087;
         }

         .footer-links > a.active {
             background-color: #0045D9;
         }

         .footer-links-wrapper {
             display: flex;
             justify-content: center;
             align-items: center;
             height: inherit;
             padding: 0 clamp(1rem, 4vw, 3rem);
             flex: 0 0 min(34%, 22rem);
         }

         .footer-text-wrapper {
             display: flex;
             justify-content: center;
             align-items: center;
         }

         .footer-text {
             display: flex;
             flex-direction: column;
             margin: 0.4em clamp(1rem, 4vw, 2em);
             overflow-wrap: anywhere;
         }

         .name > h4 {
             font-family: "Epilogue", serif;
             font-size: 2em;
             font-weight: normal;
             margin: 0.1em 0;
         }

         .site-description > p {
             font-family: "Epilogue", serif;
             font-weight: normal;
             font-size: 1em;
             line-height: 1.3em;
         }

         .profession-description > p {
             font-family: "Epilogue", serif;
             font-weight: normal;
             font-size: 0.8em;
             color: #313131;
         }
         @media (max-width: 44rem) {
             .footer-div {
                 flex-direction: column;
                 gap: 1rem;
             }

             .footer-links-wrapper {
                 flex: 0 0 auto;
             }

             .footer-links {
                 width: min(100%, 24rem);
             }
         }
        </style>
        <footer>
            <div class="footer-div">
                <div class="footer-text-wrapper">
                    <div class="footer-text">
                        <div class="name">
                            <h4>Praneeth Priyankara</h4>
                        </div>
                        <div class="site-description">
                            <p>Built with HTML, CSS, JavaScript & Web Components without any frameworks and Hugo as the backend.</p>
                        </div>
                        <div class="profession-description">
                            <p>&copy; ${year}, Web & Software Developer • 100% bespoke SVGs. Zero external icon libraries.</p>
                        </div>
                    </div>
                </div>
                <div class="footer-links-wrapper">
                    <div class="footer-links">
                        <a href="${base}/" class="${path === '/' ? 'active' : ''}">Home</a>
                        <a href="${base}/about" class="${path.includes('/about') ? 'active' : ''}">About Me</a>
                        <a href="${base}/projects" class="${path.includes('/projects') ? 'active' : ''}">Projects</a>
                        <a href="${base}/certifications" class="${path.includes('/certifications') ? 'active' : ''}">Certifications</a>
                        <a href="${base}/resume" class="${path.includes('/resume') ? 'active' : ''}">CV / Resume</a>
                        <a href="${base}/contacts" class="${path.includes('/contacts') ? 'active' : ''}">Contacts</a>
                    </div>
                </div>
            </div>
        </footer>
`
    }
}

customElements.define('site-footer', footer);
