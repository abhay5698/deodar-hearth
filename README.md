# Deodar Hearth — Artisanal Sourdough & Mountain Café

A clean, responsive, human-crafted website built for **Deodar Hearth**, a small-batch sourdough bakery and specialty coffee café on Rajpur Road, Dehradun, Uttarakhand. Created as a Web Development Final Project using pure semantic HTML5, modern CSS3, and Vanilla JavaScript.

## Live Demo
Once hosted on GitHub Pages, your live site will be available at:
`https://<your-github-username>.github.io/<repository-name>/`

## Features
- **Responsive Mobile-First Layout**: Fluid CSS Grid & Flexbox architecture tested across mobile, tablet, and desktop viewports.
- **No-Logo Typographic Branding**: Uses an editorial serif wordmark (`Deodar Hearth`) to respect the business owner's preference and project guidelines.
- **Interactive Daily Menu**: Live category tabs (Sourdough & Breads, Viennoiserie, Seasonal Cakes, Coffee & Tea) combined with dietary filters (Eggless, Vegan, Wholegrain).
- **Pre-Order Tray Drawer**: Customers can add bakes, adjust quantities, view live INR (`₹`) subtotals, and transfer their selection directly into the pickup inquiry form.
- **Editorial Photo Gallery & Lightbox**: Keyboard-accessible (`Esc`, `←`, `→`) photo viewer showcasing daily bakes and the café interior.
- **Validated Inquiry & Custom Cake Form**: Client-side JavaScript validation with inline error states and instant reference ID confirmation.

## Project Structure
```text
deodar-hearth-website/
├── index.html          # Semantic HTML5 markup
├── css/
│   └── styles.css      # Responsive editorial stylesheet & CSS custom properties
├── js/
│   └── main.js         # Menu filtering, pre-order tray, lightbox & form validation
├── images/
│   ├── hero-bakery.jpg
│   ├── cafe-interior.jpg
│   └── patisserie-spread.jpg
└── README.md
```

## Deploying to GitHub Pages
1. Create a new public repository on GitHub (e.g., `deodar-hearth`).
2. Upload all files and folders (`index.html`, `css/`, `js/`, `images/`, `README.md`) to the repository root.
3. Open **Settings → Pages** in your repository.
4. Under **Build and deployment → Source**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
5. Wait 1–2 minutes for GitHub Pages to publish your live URL.
