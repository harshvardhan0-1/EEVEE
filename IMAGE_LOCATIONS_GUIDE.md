# Image Placeholder Locations - Exact Code

## Where to Find & Edit Image Links

All image placeholders are in **`/js/data.js`** starting at line 20.

Each station object has this line:
```javascript
image: 'PASTE_YOUR_IMAGE_URL_HERE',
```

---

## Complete Template - All 10 Stations

Open `/js/data.js` and you'll see this structure:

```javascript
const stations = [
  // STATION 1
  {
    id: 1,
    name: 'Tata Power EV Charging Station',
    locality: 'BKC',
    address: 'G Block, Bandra Kurla Complex, Bandra East · Mumbai',
    lat: 19.0658,
    lng: 72.8683,
    pricePerKwh: 18,
    chargerType: 'DC Fast',
    totalSlots: 7,
    acSlots: 3,
    dcSlots: 4,
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=300&fit=crop',
    // ↑ REPLACE THIS URL WITH YOUR OWN IMAGE
  },

  // STATION 2
  {
    id: 2,
    name: 'Statiq Charging Station',
    locality: 'Andheri West',
    address: 'Lokhandwala Complex, Andheri West · Mumbai',
    lat: 19.1362,
    lng: 72.8296,
    pricePerKwh: 15,
    chargerType: 'AC',
    totalSlots: 6,
    acSlots: 4,
    dcSlots: 2,
    image: 'https://images.unsplash.com/photo-1619405399517-d4b2b2b2b2b2?w=400&h=300&fit=crop',
    // ↑ REPLACE THIS URL WITH YOUR OWN IMAGE
  },

  // STATION 3-10... (same pattern)
];
```

---

## How to Edit - 3 Simple Steps

### Step 1: Open the File
Open `/js/data.js` in VS Code (or any text editor)

### Step 2: Find the `image:` Line
Search for `image:` in the file (Ctrl+F)

### Step 3: Replace the URL

**Option A: Keep the Current URL**
- Leave it as-is (Unsplash images)
- App works immediately

**Option B: Replace with Your Own URL**

Find this line:
```javascript
image: 'https://images.unsplash.com/photo-XXX?w=400&h=300&fit=crop',
```

Replace with your URL:
```javascript
image: 'YOUR_IMAGE_URL_HERE',
```

---

## Image URL Examples

### Unsplash (Recommended - Free)
```javascript
image: 'https://images.unsplash.com/photo-1617469767537-b85461a1ffbb?w=400&h=300&fit=crop',
```

### Local File (In Folder)
Create `/images/` folder, then:
```javascript
image: './images/station-1.jpg',
```

### Google Drive
```javascript
image: 'https://drive.google.com/uc?export=view&id=YOUR_FILE_ID',
```

### Imgur
```javascript
image: 'https://i.imgur.com/abc123.jpg',
```

### Any Direct Link
```javascript
image: 'https://example.com/image.jpg',
```

---

## All 10 Stations - Line Numbers

| Station | Line | Property |
|---------|------|----------|
| 1. Tata Power BKC | 20 | `image: '...'` |
| 2. Statiq Andheri | 34 | `image: '...'` |
| 3. ChargeZone Powai | 48 | `image: '...'` |
| 4. Ather Grid Lower Parel | 62 | `image: '...'` |
| 5. BP Pulse Worli | 76 | `image: '...'` |
| 6. Tata Power Colaba | 90 | `image: '...'` |
| 7. Magniq Malad | 104 | `image: '...'` |
| 8. Statiq Vashi | 118 | `image: '...'` |
| 9. ChargeZone Thane | 132 | `image: '...'` |
| 10. Ather Grid Borivali | 146 | `image: '...'` |

---

## Quick Edit Template

Copy/paste this and modify each `image: ''` line:

```javascript
// STATION 1 - Tata Power BKC
{
  id: 1,
  name: 'Tata Power EV Charging Station',
  locality: 'BKC',
  address: 'G Block, Bandra Kurla Complex, Bandra East · Mumbai',
  lat: 19.0658,
  lng: 72.8683,
  pricePerKwh: 18,
  chargerType: 'DC Fast',
  totalSlots: 7,
  acSlots: 3,
  dcSlots: 4,
  image: 'PASTE_YOUR_IMAGE_URL_HERE',  // ← EDIT THIS LINE
},

// STATION 2 - Statiq Andheri
{
  id: 2,
  name: 'Statiq Charging Station',
  locality: 'Andheri West',
  address: 'Lokhandwala Complex, Andheri West · Mumbai',
  lat: 19.1362,
  lng: 72.8296,
  pricePerKwh: 15,
  chargerType: 'AC',
  totalSlots: 6,
  acSlots: 4,
  dcSlots: 2,
  image: 'PASTE_YOUR_IMAGE_URL_HERE',  // ← EDIT THIS LINE
},

// ... (repeat for stations 3-10)
```

---

## Testing Your Images

1. **Save the file** (Ctrl+S)
2. **Refresh browser** (Ctrl+Shift+R for hard refresh)
3. **Go to Map page**
4. **Station cards should show your images**

If images don't load:
- Check URL is correct
- Check internet connection (for CDN/cloud URLs)
- Check file path (for local files)
- Open console (F12) to see errors

---

## Image Size Tips

- **Recommended:** 400x300 pixels (or any 4:3 ratio)
- **Format:** JPG, PNG, WebP
- **File size:** < 500 KB each
- **Quality:** High-quality professional photos

The `?w=400&h=300&fit=crop` at end of Unsplash URLs automatically resizes images.

---

## Find & Replace (VS Code)

To quickly replace all Unsplash URLs with your own:

1. **Press Ctrl+H** (Find & Replace)
2. **Find:** `https://images.unsplash.com/photo-[^?]*`
3. **Replace with:** `YOUR_BASE_URL_`
4. **Replace All**

Then manually adjust each URL.

---

## Summary

- **File:** `/js/data.js`
- **Property:** `image: '...'`
- **Total stations:** 10
- **Lines:** 20, 34, 48, 62, 76, 90, 104, 118, 132, 146
- **Save & refresh** after editing

That's it! Your images are now customizable! 🎨

---

## Can't Find It?

Search for `"image":` in `/js/data.js` — you'll find all 10 image placeholders.

Each one looks like:
```javascript
image: 'URL_HERE',
```

Just replace `'URL_HERE'` with your own image link.
