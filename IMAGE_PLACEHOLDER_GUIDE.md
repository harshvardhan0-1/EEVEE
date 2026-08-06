# Image Placeholder Guide

## How to Add Your Own Station Images

All 10 stations have image placeholders. You can add images in 3 ways:

---

## Method 1: Unsplash URLs (Easiest)

1. Open `/js/data.js`
2. Find the `stations` array (line ~1)
3. Each station has an `image` property with a URL
4. Replace with your own Unsplash image URL:

**Example:**
```javascript
{
  id: 1,
  name: 'Tata Power EV Charging Station',
  // ... other properties ...
  image: 'https://images.unsplash.com/photo-YOUR_PHOTO_ID?w=400&h=300&fit=crop',
}
```

**How to find Unsplash URLs:**
1. Go to https://unsplash.com
2. Search "EV charging" or "charging station"
3. Right-click image → Open in new tab
4. Copy URL from address bar
5. Paste into data.js

---

## Method 2: Local Image Files

1. Create an `/images` folder in your `eevee/` directory:
```
eevee/
├── index.html
├── css/
├── js/
└── images/  ← Create this folder
    ├── station-1.jpg
    ├── station-2.jpg
    └── ...
```

2. Copy your station photos into this folder

3. Update `/js/data.js`:
```javascript
{
  id: 1,
  name: 'Tata Power EV Charging Station',
  // ... other properties ...
  image: './images/station-1.jpg',
}
```

---

## Method 3: External URLs (Google Drive, Imgur, etc.)

Use direct image links from any CDN or cloud storage:

```javascript
{
  id: 1,
  name: 'Tata Power EV Charging Station',
  // ... other properties ...
  image: 'https://lh3.google.com/d/YOUR_FILE_ID/view',  // Google Drive
}
```

**Note:** For Google Drive, use the shareable image link, not the folder link.

---

## Current Placeholder

When you open the app without custom images, stations show:
- Placeholder image (gray box with "Charging Station" text)
- Fallback background color (teal gradient)

---

## Complete Station List

Update these in `/js/data.js`:

```javascript
const stations = [
  {
    id: 1,
    name: 'Tata Power EV Charging Station',
    image: '← REPLACE THIS URL',
  },
  {
    id: 2,
    name: 'Statiq Charging Station',
    image: '← REPLACE THIS URL',
  },
  {
    id: 3,
    name: 'ChargeZone',
    image: '← REPLACE THIS URL',
  },
  {
    id: 4,
    name: 'Ather Grid',
    image: '← REPLACE THIS URL',
  },
  {
    id: 5,
    name: 'BP Pulse',
    image: '← REPLACE THIS URL',
  },
  {
    id: 6,
    name: 'Tata Power Charging Hub',
    image: '← REPLACE THIS URL',
  },
  {
    id: 7,
    name: 'Magniq EV Station',
    image: '← REPLACE THIS URL',
  },
  {
    id: 8,
    name: 'Statiq',
    image: '← REPLACE THIS URL',
  },
  {
    id: 9,
    name: 'ChargeZone',
    image: '← REPLACE THIS URL',
  },
  {
    id: 10,
    name: 'Ather Grid',
    image: '← REPLACE THIS URL',
  },
];
```

---

## Image Requirements

**Recommended specifications:**
- **Format:** JPG, PNG, WebP
- **Size:** 400x300 pixels (or any aspect ratio - will be fitted)
- **File size:** < 500 KB each
- **Style:** Professional, real charging station photos

---

## Testing Images

After updating `/js/data.js`:

1. Save the file
2. Refresh browser (Ctrl+Shift+R for hard refresh)
3. Go to Map page
4. Station cards should display your images

---

## Troubleshooting

**Images not showing?**

1. Check browser console (F12) for errors
2. Verify image URL is correct
3. Make sure images are accessible (not blocked by CORS)
4. For local files, check path is correct relative to index.html

**Local files not loading?**

- Use web server (Live Server) instead of opening HTML directly
- Local file:// URLs have security restrictions

**Image quality poor?**

- Use higher resolution images (800x600 or larger)
- Compress but don't reduce quality
- Consider WebP format for smaller file sizes

---

## Example: Adding Unsplash Images

1. Open https://unsplash.com
2. Search "ev charging station"
3. Click on an image
4. Copy the image URL (ends with `.jpg`)
5. Add query params: `?w=400&h=300&fit=crop`
6. Paste into data.js

**Full example:**
```javascript
image: 'https://images.unsplash.com/photo-1617469767537-b85461a1ffbb?w=400&h=300&fit=crop'
```

---

## Bulk Replace (All Stations at Once)

**If using Unsplash photo ID collection:**

Find → Replace in VS Code:
- Find: `image: 'https://images.unsplash.com/photo-[0-9a-zA-Z]*`
- Replace: `image: 'https://images.unsplash.com/photo-YOUR_NEW_ID`

Then update each ID individually.

---

## Notes

- Images load from CDN/cloud → needs internet connection for first load
- localhost works fine
- Vercel deployment needs accessible URLs
- Local files in `/images/` folder work with any deployment

---

**That's it! Your station photos are now personalized.** 🎨
