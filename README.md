# SINEMA

[![GitHub Pages](https://img.shields.io/badge/demo-GitHub%20Pages-blue)](https://surgeon006.github.io/TEAM-STUDIO-X---SINEMA/)

SINEMA is a responsive entertainment streaming interface for browsing movies, live events, TV content, subscriptions, downloads, and user profiles. The project is built as a static multi-page website with HTML, CSS, and vanilla JavaScript.

## Live Demo

Visit the deployed project at:

**https://surgeon006.github.io/TEAM-STUDIO-X---SINEMA/**

## Features

- Landing page with featured titles and membership prompts
- Movie and TV browsing with category shelves and search
- Live and upcoming pay-per-view event listings
- Event checkout and payment UI demonstrations
- Sign-up, login, password reset, and account profile pages
- Local account registration and sign-in using Web Crypto PBKDF2
- Browser-based profile, subscription, download, and language preferences
- Internationalization across English, French, Spanish, Yoruba, Igbo, and Hausa
- Responsive navigation and mobile layouts
- Community posts, newsletters, downloads, and ticket views

## Pages

- `index.html` — public landing page
- `home.html` — authenticated-style content feed
- `movies.html` — movie catalog and genre browsing
- `live.html` — live and upcoming pay-per-view events
- `buy-access.html` — event checkout demo
- `signup.html` / `login.html` — account entry
- `password-reset.html` / `new-password.html` — password reset flow
- `you.html` — profile, subscriptions, downloads, and settings
- `subscription.html` — membership plans
- `downloads.html` — offline download management
- `Profile.html` — additional profile view

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- Web Crypto API
- Font Awesome
- Google Fonts
- GitHub Pages

No framework or build system is required.

## Getting Started

### View locally

Clone the repository:

```bash
git clone https://github.com/Surgeon006/TEAM-STUDIO-X---SINEMA.git
cd TEAM-STUDIO-X---SINEMA
```

The Web Crypto API used by account authentication requires a secure context. Open the site through HTTPS or localhost rather than opening HTML files directly.

With Python:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000/
```

Alternatively, use any static server or the **Live Server** extension in VS Code.

## Browser Storage

This is a front-end demo and stores several values in `localStorage`:

- `sinema.accounts` — locally registered account email, PBKDF2 salt, and password hash
- `sinemaPreferredLanguage` — selected interface language
- Profile, download, subscription, newsletter, and other preferences

Clearing browser site data resets the demo state.

## Authentication Notes

Account credentials are handled with browser-side PBKDF2-SHA-256 hashing, a random per-account salt, and 310,000 iterations. This provides a safer demo than storing plain-text passwords, but it is **not a production authentication system**.

A production deployment should use:

- A server-side authentication service
- Secure sessions or HTTP-only cookies
- Password recovery through a verified email provider
- Server-side validation and authorization
- Database-backed account and subscription data
- A secure payment and wallet integration

## Payments

`buy-access.html` and `buy-access.js` provide a simulated checkout experience. The card and bank flows are demos and do not process real charges. Wallet checkout requires configuration through `window.SINEMA_PAYMENT_CHECKOUT_ENDPOINT`; merchant credentials must remain on a server and never be committed to this repository.

## Project Structure

```text
.
├── index.html              # Landing page
├── home.html               # Main content feed
├── movies.html             # Movie catalog
├── live.html               # Live and PPV events
├── buy-access.html         # Event checkout UI
├── signup.html             # Account registration
├── login.html              # Account login
├── password-reset.html     # Password reset request
├── new-password.html       # New password form
├── you.html                # User profile and settings
├── subscription.html       # Subscription management
├── downloads.html          # Download management
├── i18n.js                 # Translation and language handling
├── auth-storage.js         # Browser account storage and verification
├── *.js                    # Page-specific interactions
├── *.css                   # Page-specific styles
└── *.png / *.jpeg          # Artwork and visual assets
```

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Make your changes and test them locally.
4. Commit and push the branch.
5. Open a pull request.

Please test across desktop and mobile viewport sizes and avoid adding secrets or real payment credentials.

## License

No license has been specified for this repository. All rights remain with the repository owner unless a license is added.

## Author

Created by [Surgeon006](https://github.com/Surgeon006).
