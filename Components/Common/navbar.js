class navBar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
        return ['page-name'];
    }

    connectedCallback() {
        this.render();
        this.setupEvents();
    }

    attributeChangedCallback() {
        this.render();
        this.setupEvents();
    }

    render() {
        const logoURL = this.getAttribute("logo-url") || '';
        const pageUrl = this.getAttribute("page-name") || 'home';
        const path = window.location.pathname;
        const base = "";
        this.shadowRoot.innerHTML = `
        <style>
         nav {
             --toggle-size: clamp(4.5rem, 16vw, 10rem);
             display: flex;
             align-items: flex-start;
             position: fixed;
             z-index: 3;
             inset: 0 0 auto;
             width: 100vw;
             max-width: 100%;
             pointer-events: none;
         }

         .navbar-name-tag {
             display: flex;
             background-color: #2707A9;
             color: #FFD700;
             margin-inline: clamp(0.5rem, 3vw, 3rem);
             width: 60em;
             min-width: 0;
             min-height: 4rem;
             align-self: flex-start;
             padding-inline: 0.25rem;
             text-align: center;
             justify-content: center;
             align-items: center;
             filter: drop-shadow(3px 3px 3px rgba(0, 0, 0, 0.3));
             visibility: visible;
         }

        .navbar-name-tag.is-closed {
             visibility: hidden;
         }

        .navbar-name-tag > h1 {
            margin: 0;
            font-family: "IBM Plex Sans", sans-serif;
            font-weight: normal;
            font-size: clamp(1.125rem, 5vw, 3rem);
            overflow-wrap: anywhere;
         }

         .navbar-circle {
             display: flex;
             flex: 0 0 auto;
             width: var(--toggle-size);
             aspect-ratio: 1;
             pointer-events: auto;
             padding: 0;
             appearance: none;
             border: 0;
             cursor: pointer;
             background-color: #2707A9;
             border-radius: 0 0 0 100%;
             margin-left: auto;
             box-shadow: -3px 3px 3px rgba(0, 0, 0, 0.3);
             z-index: 4;
         }

         .navbar-circle:focus {
             outline: none;
         }

         .navbar-circle:focus-visible {
             outline: 2px solid #FFD700;
             outline-offset: -2px;
         }

         .logo {
             display: block;
             width: 70%;
             height: 70%;
             margin: 5px auto 0;
             object-fit: contain;
         }

         .menu-bar-div {
             position: absolute;
             inset: 0 0 auto auto;
             width: 50vw;
             visibility: hidden;
             opacity: 0;
             transform: scale(0.98);
             transition: opacity 200ms ease, transform 200ms ease, visibility 200ms;
         }

        .menu-bar-div.is-open {
             opacity: 1;
             visibility: visible;
             transform: scale(1);
             pointer-events: auto;
        }

         .menu-bar {
             display: flex;
             flex-direction: column;
             box-sizing: border-box;
             height: 100vh;
             width: 100%;
             padding: clamp(2.875rem, calc(2rem + 2.5svh), 3.5rem) clamp(0.75rem, 4vw, 4rem) 1rem;
             padding-block-end: max(1rem, calc(100vh - 100dvh + 1rem));
             overflow-y: auto;
             overflow-wrap: anywhere;
             background-color: #2707A9;
         }

         .name-tag {
             margin-bottom: clamp(0.875rem, 2.5svh, 1.5rem);
             padding-inline-end: calc(var(--toggle-size) * 0.75);
         }

         .name-tag > h2 {
             font-family: "Epilogue", sans-serif;
             margin: 0;
             font-size: clamp(1.875rem, min(7.5vw, 9svh), 4.5rem);
             line-height: 1.1;
             color: white;
         }

         .name-tag-links {
             display: flex;
             flex-direction: column;
         }

         .name-tag-links > a {
             font-family: "IBM Plex Sans", sans-serif;
             font-size: clamp(1rem, min(3vw, 5svh), 2rem);
             line-height: 1.2;
             padding-block: clamp(0.25rem, 1svh, 0.5rem);
             color: white;
             text-decoration: none;
         }

         .name-tag-links > a.active {
             text-decoration: underline;
             text-decoration-style: wavy;
             text-underline-offset: 0.18em;
             color: #FFD700;
         }
         @media (width <= 48rem) {
             .name-tag {
                 padding-inline-end: calc(var(--toggle-size) * 0.55);
             }

             .name-tag > h2 {
                 font-size: clamp(1.5rem, min(6vw, 9svh), 2.625rem);
             }
         }

         @media (width <= 24rem) {
             .name-tag {
                 padding-inline-end: 0;
             }
         }

         @media (width <= 42rem) {
             nav {
                 --open-toggle-size: clamp(4.8rem, 19.2vw, 6.4rem);
             }

             .navbar-name-tag {
                 display: none;
             }

             .navbar-circle {
                 width: var(--mobile-navbar-toggle-size);
             }

             nav:has(.menu-bar-div.is-open) .navbar-circle {
                 width: var(--open-toggle-size);
             }

             .menu-bar {
                 padding-block-start: calc(var(--open-toggle-size) + 0.75rem);
             }

             .name-tag {
                 padding-inline-end: 0;
             }
         }

        </style>

        <nav aria-label="Main navigation">
            <div class="navbar-name-tag">
                <h1>Praneeth Priyankara</h1>
            </div>
            <button type="button" class="navbar-circle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="navigation-menu">
                <img class="logo" src="${logoURL}" alt="">
            </button>
            <div class="menu-bar-div" id="navigation-menu">
                <div class="menu-bar">
                    <div class="name-tag">
                        <h2>Praneeth</h2>
                        <h2>Priyankara</h2>
                    </div>
                    <div class="name-tag-links">
                        <a href="${base}/" class="${path === '/' ? 'active' : ''}">Home</a>
                        <a href="${base}/about" class="${path.includes('/about') ? 'active' : ''}">About Me</a>
                        <a href="${base}/projects" class="${path.includes('/projects') ? 'active' : ''}">Projects</a>
                        <a href="${base}/certifications" class="${path.includes('/certifications') ? 'active' : ''}">Certifications</a>
                        <a href="${base}/resume" class="${path.includes('/resume') ? 'active' : ''}">CV / Resume</a>
                        <a href="${base}/contacts" class="${path.includes('/contacts') ? 'active' : ''}">Contacts</a>
                    </div>
                </div>
            </div>
        </nav>
`
    }

    setupEvents() {
        const navBarCircle = this.shadowRoot.querySelector('.navbar-circle')
        const menuBarDiv = this.shadowRoot.querySelector('.menu-bar-div')
        const navBarNameTag = this.shadowRoot.querySelector('.navbar-name-tag')

        const setMenuOpen = (isOpen) => {
            menuBarDiv.classList.toggle('is-open', isOpen)
            navBarNameTag.classList.toggle('is-closed', isOpen)
            navBarCircle.setAttribute('aria-expanded', String(isOpen))
        }

        navBarCircle.addEventListener('click', () => setMenuOpen(!menuBarDiv.classList.contains('is-open')))

        document.addEventListener('click', (e) => {
            if (!this.contains(e.target) && !this.shadowRoot.contains(e.target)) {
                setMenuOpen(false)
            }
        })
    }
}

customElements.define('nav-bar', navBar);
