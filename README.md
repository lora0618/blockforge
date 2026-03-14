# BlockForge

**Advanced Gutenberg blocks for modern WordPress sites with full RTL Hebrew support**

A professional WordPress Gutenberg block plugin featuring pricing tables, business hours display with Shabbat support, and WhatsApp integration.

## Features

- ✅ **3 Professional Blocks** - Pricing Table, Business Hours, WhatsApp CTA
- ✅ **Full RTL Support** - Complete Hebrew language support with `.is-rtl` class
- ✅ **Mobile Responsive** - All blocks are fully responsive and mobile-optimized
- ✅ **WhatsApp Integration** - Direct integration with WhatsApp (wa.me/972549955666)
- ✅ **Modern CSS** - CSS variables with `--bf-` prefix, BEM naming convention
- ✅ **Shabbat Support** - Automatic closure times for Jewish holidays
- ✅ **WordPress 6.5+** - Built with latest Gutenberg API (apiVersion 3)
- ✅ **PHP 8.1+** - Modern PHP with type safety

## Requirements

- **WordPress**: 6.5 or higher
- **PHP**: 8.1 or higher
- **Node.js**: 18.x or higher (for development)
- **npm**: 9.x or higher (for development)

## Installation

### From Source

1. Clone or download this repository to your WordPress plugins directory:
   ```bash
   cd wp-content/plugins/
   git clone <repository-url> blockforge
   cd blockforge
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the blocks:
   ```bash
   npm run build
   ```

4. Activate the plugin in WordPress Admin → Plugins

### Development Mode

For active development with hot reloading:

```bash
npm start
```

## Plugin Structure

```
blockforge/
├── blockforge.php                          # Main plugin file
├── includes/
│   └── class-blockforge-loader.php        # Auto-loader for blocks
├── src/
│   ├── pricing-table/                     # Pricing Table Block
│   │   ├── block.json
│   │   ├── index.js
│   │   ├── style.scss
│   │   └── editor.scss
│   ├── business-hours/                    # Business Hours Block
│   │   ├── block.json
│   │   ├── index.js
│   │   ├── style.scss
│   │   └── editor.scss
│   └── whatsapp-cta/                      # WhatsApp CTA Block
│       ├── block.json
│       ├── index.js
│       ├── style.scss
│       └── editor.scss
├── build/                                 # Compiled assets (auto-generated)
├── package.json                           # Node dependencies
└── README.md                              # This file
```

## Blocks Documentation

### 1. Pricing Table Block

A modern, responsive pricing table with 3 plans and WhatsApp integration.

**Block Name**: `blockforge/pricing-table`

**Features**:
- 3 pre-configured plans (Basic ₪4000, Business ₪7500, Premium ₪12000)
- RTL/LTR toggle for Hebrew/English
- Customizable plan features
- WhatsApp CTA buttons with pre-filled messages
- Highlighted "recommended" plan option
- Customizable colors (background, accent)
- Show/hide currency and period text
- Hover effects and animations

**Usage**:
1. Add "Pricing Table" block from the widgets category
2. Configure plans in InspectorControls (right sidebar)
3. Toggle RTL for Hebrew display
4. Customize WhatsApp number and messages
5. Adjust colors to match your brand

**CSS Variables**:
- `--bf-pricing-bg`: Background color
- `--bf-pricing-accent`: Accent/primary color
- `--bf-pricing-border`: Border color
- `--bf-pricing-highlight`: Highlighted plan background
- `--bf-pricing-shadow`: Shadow color
- `--bf-pricing-text`: Text color
- `--bf-pricing-text-light`: Secondary text color
- `--bf-pricing-radius`: Border radius
- `--bf-pricing-spacing`: Internal spacing

**BEM Classes**:
- `.blockforge-pricing-table`
- `.blockforge-pricing-table__grid`
- `.blockforge-pricing-table__plan`
- `.blockforge-pricing-table__plan--highlighted`
- `.blockforge-pricing-table__badge`
- `.blockforge-pricing-table__header`
- `.blockforge-pricing-table__title`
- `.blockforge-pricing-table__price`
- `.blockforge-pricing-table__currency`
- `.blockforge-pricing-table__amount`
- `.blockforge-pricing-table__period`
- `.blockforge-pricing-table__features`
- `.blockforge-pricing-table__feature`
- `.blockforge-pricing-table__checkmark`
- `.blockforge-pricing-table__cta`

---

### 2. Business Hours Block

Display business hours with automatic Shabbat support and real-time open/closed status.

**Block Name**: `blockforge/business-hours`

**Features**:
- 7-day weekly schedule
- Hebrew day names with RTL support
- Automatic Shabbat closure (Friday evening to Saturday evening)
- Real-time open/closed status indicator
- Customizable opening/closing times per day
- Individual day closure toggle
- Current day highlighting
- Pulse animation for "open" status
- Customizable text labels (English/Hebrew)

**Usage**:
1. Add "Business Hours" block from the widgets category
2. Configure hours for each day in InspectorControls
3. Enable Shabbat support and set times
4. Toggle RTL for Hebrew display
5. Customize status text and colors

**Shabbat Support**:
- Automatically closes business from Friday evening (default: 18:00)
- Remains closed through Saturday
- Reopens after Shabbat ends (default: 19:00 Saturday)
- Customizable Shabbat start/end times

**CSS Variables**:
- `--bf-hours-accent`: Accent color
- `--bf-hours-bg`: Background color
- `--bf-hours-border`: Border color
- `--bf-hours-text`: Text color
- `--bf-hours-text-light`: Secondary text color
- `--bf-hours-radius`: Border radius
- `--bf-hours-spacing`: Internal spacing
- `--bf-hours-open`: Open status color (green)
- `--bf-hours-closed`: Closed status color (red)

**BEM Classes**:
- `.blockforge-business-hours`
- `.blockforge-business-hours__status`
- `.blockforge-business-hours__status--open`
- `.blockforge-business-hours__status--closed`
- `.blockforge-business-hours__status-indicator`
- `.blockforge-business-hours__status-text`
- `.blockforge-business-hours__list`
- `.blockforge-business-hours__row`
- `.blockforge-business-hours__row.is-today`
- `.blockforge-business-hours__day`
- `.blockforge-business-hours__time`
- `.blockforge-business-hours__shabbat-note`

---

### 3. WhatsApp CTA Block

A floating WhatsApp button with pulse animation and position control.

**Block Name**: `blockforge/whatsapp-cta`

**Features**:
- Floating button (fixed position)
- Pulse animation (can be disabled)
- Position selector (bottom-left for RTL, bottom-right for LTR)
- 3 size options (small, medium, large)
- Custom pre-filled WhatsApp message
- Hover tooltip
- Mobile/desktop visibility toggles
- Customizable offsets (bottom, side)
- Customizable button color
- Single instance per page (multiple: false)

**Usage**:
1. Add "WhatsApp CTA" block (only one per page)
2. Set WhatsApp number (with country code)
3. Configure pre-filled message (English & Hebrew)
4. Choose position and size
5. Toggle pulse animation
6. Set visibility (mobile/desktop)
7. Adjust position offsets

**Position Options**:
- `bottom-right`: Best for LTR sites (English)
- `bottom-left`: Best for RTL sites (Hebrew)

**CSS Variables**:
- `--bf-whatsapp-bg`: Button background color
- `--bf-whatsapp-hover`: Hover background color
- `--bf-whatsapp-shadow`: Shadow color
- `--bf-whatsapp-bottom`: Bottom offset
- `--bf-whatsapp-side`: Side offset
- `--bf-whatsapp-size-small`: Small button size
- `--bf-whatsapp-size-medium`: Medium button size
- `--bf-whatsapp-size-large`: Large button size
- `--bf-whatsapp-z-index`: Z-index (default: 9999)

**BEM Classes**:
- `.blockforge-whatsapp-cta`
- `.blockforge-whatsapp-cta--bottom-right`
- `.blockforge-whatsapp-cta--bottom-left`
- `.blockforge-whatsapp-cta--small`
- `.blockforge-whatsapp-cta--medium`
- `.blockforge-whatsapp-cta--large`
- `.blockforge-whatsapp-cta--pulse`
- `.blockforge-whatsapp-cta__button`
- `.blockforge-whatsapp-cta__tooltip`

---

## Development

### Available Scripts

```bash
# Start development server with hot reload
npm start

# Build production assets
npm run build

# Format code
npm run format

# Lint CSS
npm run lint:css

# Lint JavaScript
npm run lint:js

# Update WordPress packages
npm packages-update

# Create plugin ZIP file
npm run plugin-zip
```

### CSS Architecture

**BEM Naming Convention**:
- **Block**: `.blockforge-{block-name}`
- **Element**: `.blockforge-{block-name}__{element}`
- **Modifier**: `.blockforge-{block-name}--{modifier}`

**CSS Variables**:
All CSS variables are prefixed with `--bf-` for "BlockForge":
- `--bf-pricing-*` for Pricing Table
- `--bf-hours-*` for Business Hours
- `--bf-whatsapp-*` for WhatsApp CTA

### RTL Support

All blocks include full RTL support with `.is-rtl` and `.is-ltr` classes:

```scss
.blockforge-{block-name} {
  &.is-rtl {
    direction: rtl;
    // RTL-specific styles
  }

  &.is-ltr {
    direction: ltr;
    // LTR-specific styles
  }
}
```

### WordPress Dependencies

The plugin uses these WordPress packages:

- `@wordpress/scripts` - Build tooling
- `@wordpress/blocks` - Block registration
- `@wordpress/block-editor` - Block editor components
- `@wordpress/components` - UI components
- `@wordpress/i18n` - Internationalization
- `@wordpress/icons` - Icon library
- `@wordpress/element` - React wrapper

## Customization

### Override Block Styles

You can override any block styles in your theme:

```css
/* In your theme's style.css */
.blockforge-pricing-table {
  --bf-pricing-accent: #your-color;
}
```

### Filter Block Attributes

Use WordPress filters to modify block attributes:

```php
add_filter('render_block_blockforge/pricing-table', function($block_content, $block) {
  // Modify block output
  return $block_content;
}, 10, 2);
```

## Accessibility

All blocks are built with accessibility in mind:

- Semantic HTML5 elements
- ARIA labels where appropriate
- Keyboard navigation support
- Screen reader friendly
- Respects `prefers-reduced-motion`
- High contrast mode support

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Changelog

### Version 1.0.0
- Initial release
- Pricing Table block with 3 plans
- Business Hours block with Shabbat support
- WhatsApp CTA floating button
- Full RTL Hebrew support
- Mobile responsive design

## License

GPL v2 or later

## Author

**Petruskevich.com**
- Website: https://petruskevich.com
- WhatsApp: +972-54-995-5666

## Support

For support, bug reports, or feature requests, please contact through:
- WhatsApp: wa.me/972549955666
- Website: https://petruskevich.com

---

**Built with ❤️ for the WordPress community**
