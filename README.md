# Webflow Lightbox

A modern, lightweight JavaScript library for handling YouTube and Vimeo video lightboxes in Webflow projects.

## Features

- 🚀 **Modern JavaScript** - ES6+ features, no jQuery dependency
- 🛡️ **Error Handling** - Comprehensive error handling and validation
- 📱 **Responsive** - Works on all devices and screen sizes
- ⚡ **Lightweight** - Minimal footprint, optimized for performance
- 🔧 **Easy Integration** - Simple setup with Webflow
- 🎥 **Multi-Platform** - Supports both YouTube and Vimeo videos
- 🔄 **Backward Compatible** - Maintains compatibility with existing YouTube implementations

## Installation

### CDN (Recommended)

```html
<script src="https://cdn.jsdelivr.net/gh/studio-starum/webflow-lightbox/script.js"></script>
```

### Manual Installation

1. Download `script.js`
2. Include it in your HTML:

```html
<script src="path/to/script.js"></script>
```

## Usage

The script automatically initializes when the DOM is ready. No additional configuration needed!

### HTML Structure

#### YouTube Example
```html
<div class="w-json" data-src="https://www.youtube.com/watch?v=VIDEO_ID" data-img="path/to/thumbnail.jpg">
  <!-- Your lightbox content with placeholders -->
  <div class="w-lightbox">
    <iframe src="https://www.youtube.com/embed/{YOUTUBE}" data-img="{IMG}"></iframe>
  </div>
</div>
```

#### Vimeo Example
```html
<div class="w-json" data-src="https://vimeo.com/VIDEO_ID" data-img="path/to/thumbnail.jpg">
  <!-- Your lightbox content with placeholders -->
  <div class="w-lightbox">
    <iframe src="https://player.vimeo.com/video/{VIMEO}" data-img="{IMG}"></iframe>
  </div>
</div>
```

#### Universal Example (Works with both platforms)
```html
<div class="w-json" data-src="https://vimeo.com/VIDEO_ID" data-img="path/to/thumbnail.jpg">
  <!-- Your lightbox content with placeholders -->
  <div class="w-lightbox">
    <iframe src="{EMBED_URL}" data-img="{IMG}"></iframe>
  </div>
</div>
```

### Manual Initialization

If you need to manually trigger the lightbox:

```javascript
// Re-initialize lightbox
WebflowLightbox.init();
```

## API

### WebflowLightbox

Global object exposed for manual control.

#### Methods

- `init()` - Manually initialize the lightbox
- `version` - Current version string

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

MIT License - see LICENSE file for details.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
