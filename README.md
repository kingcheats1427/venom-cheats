# VENOM CHEATS - Premium Gaming Products Website

A modern, premium gaming-themed website built with HTML, CSS, and JavaScript.

## Features

✨ **Modern Design**
- Dark, futuristic aesthetic with neon blue/purple accents
- Glassmorphism effects and smooth animations
- Fully responsive (desktop, tablet, mobile)
- Premium spacing and typography

🎮 **Product Showcase**
- 13 Phone Panel products
- 11 PC Panel products
- Interactive product cards with hover effects
- Product detail modal popup
- Easy-to-edit product configuration

📱 **Navigation**
- Sticky navbar with smooth scrolling
- Mobile hamburger menu
- Quick navigation to all sections

❓ **FAQ Section**
- Expandable FAQ items
- Smooth toggle animations
- Easy to customize questions and answers

📧 **Contact Integration**
- Discord integration
- Contact section with easy-to-configure links
- Call-to-action buttons throughout

## Getting Started

### Installation

1. Clone the repository:
```bash
git clone https://github.com/kingcheats1427/venom-cheats.git
```

2. Navigate to the project directory:
```bash
cd venom-cheats
```

3. Open `index.html` in your web browser or use a local server:
```bash
python -m http.server 8000
# or
npx http-server
```

## Customization

### Update Products

Edit `config.js` to add/remove products:

```javascript
CONFIG.products.phonePanels = [
    { name: "Product Name", description: "Product description", category: "Mobile" },
    // Add more products...
];
```

### Update Discord & Contact Info

Edit `config.js`:

```javascript
CONFIG.discord.invite = "https://discord.gg/your-link";
CONFIG.contact.email = "your-email@example.com";
```

### Update FAQ

Edit `config.js`:

```javascript
CONFIG.faq = [
    {
        question: "Your question here?",
        answer: "Your answer here."
    },
    // Add more FAQ items...
];
```

### Customize Colors

Edit `styles.css` root variables:

```css
:root {
    --bg-dark: #0a0e27;
    --primary-blue: #00d4ff;
    --primary-purple: #8b5cf6;
    /* ... more variables */
}
```

## File Structure

```
venom-cheats/
├── index.html       # Main HTML file
├── styles.css       # Styling and animations
├── script.js        # JavaScript functionality
├── config.js        # Configuration file (products, FAQ, etc.)
└── README.md        # Documentation
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Lightweight and fast loading
- Optimized animations
- No external dependencies (except Font Awesome icons)
- Responsive images and lazy loading ready

## License

This project is proprietary. All rights reserved.

## Contact

For questions or support, please reach out through Discord or email.

---

**VENOM CHEATS** - Premium Gaming Products
