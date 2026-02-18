# Home Video Hero - Debugging Guide

## 🔍 Quick Diagnosis

Open this URL in your browser:
```
http://localhost:3002/test-home-video-hero.html
```

## ✅ What Should Happen

1. **Video**: Should autoplay, loop, and be muted
2. **Text Animation**: Letters should appear one-by-one on page load
3. **Timing**: 
   - "Crafted for Eyes." starts at 50ms
   - "Engineered for Air." starts at 100ms  
   - Subtitle starts at 50ms
   - Each letter appears with 10ms delay
4. **Styling**:
   - Font: Marcellus, 72px (40px on mobile)
   - Color: White (#ffffff)
   - Gradient overlay at bottom

## 🐛 Common Issues & Fixes

### Issue 1: Video Not Playing
**Symptoms**: Black screen or static image
**Causes**:
- Video file missing at `assets/img/videos/video.mp4`
- Browser autoplay policy blocking

**Fix**:
```bash
# Check if video exists
ls -lh assets/img/videos/video.mp4

# If missing, copy from Fanzart
cp /Users/mba12/Desktop/fanzart/fanzartfans-ui/src/assets/img/videos/video.mp4 \
   /Users/mba12/Desktop/component-collections/assets/img/videos/
```

### Issue 2: Text Not Animating
**Symptoms**: Text appears all at once, no letter-by-letter effect
**Causes**:
- JavaScript not executing
- CSS for `.letter` class missing

**Debug**:
1. Open browser console (F12)
2. Check for JavaScript errors
3. Verify CSS is loaded:
   ```javascript
   // In console
   document.querySelector('.letter')
   // Should return: <span class="letter visible">C</span>
   ```

**Fix**:
- Ensure `window.addEventListener('load')` is firing
- Check that component CSS is loaded in iframe

### Issue 3: Wrong Font/Styling
**Symptoms**: Text looks different from Fanzart
**Causes**:
- Marcellus font not loading
- Typography classes not applied

**Debug**:
```javascript
// In console
getComputedStyle(document.querySelector('.title72')).fontFamily
// Should return: "Marcellus", serif

getComputedStyle(document.querySelector('.title72')).fontSize
// Should return: "72px" (or "40px" on mobile)
```

**Fix**:
- Verify `app.css` is loaded
- Check font import in `app.css`:
  ```css
  @import url("https://fonts.googleapis.com/css2?family=Marcellus&display=swap");
  ```

### Issue 4: No Gradient Overlay
**Symptoms**: No dark gradient at bottom of video
**Causes**:
- Component CSS not loaded
- `::before` pseudo-element not rendering

**Debug**:
```javascript
// In console
getComputedStyle(document.querySelector('.banner__video__wrapper'), '::before').background
// Should include: linear-gradient
```

**Fix**:
- Ensure `assets/css/components/Banners/home-video-hero.css` is loaded
- Check network tab for 404 errors

### Issue 5: Wrong Height/Responsiveness
**Symptoms**: Component too tall/short
**Expected Heights**:
- Desktop: 714px
- Tablet (< 1024px): 100vh
- Mobile (< 768px): 640px

**Debug**:
```javascript
// In console
getComputedStyle(document.querySelector('.video_wrap')).height
```

**Fix**:
- Verify media queries in component CSS
- Check viewport meta tag is present

## 🔬 Step-by-Step Verification

### 1. Check File Structure
```bash
cd /Users/mba12/Desktop/component-collections

# Verify files exist
ls -lh components/Banners/home-video-hero.html
ls -lh assets/scss/components/Banners/_home-video-hero.scss
ls -lh assets/css/components/Banners/home-video-hero.css
ls -lh assets/img/videos/video.mp4
```

### 2. Verify CSS Compilation
```bash
# Recompile SCSS
node scripts/compile-components.js

# Check compiled CSS
cat assets/css/components/Banners/home-video-hero.css | grep "banner__video__wrapper"
```

### 3. Test in Isolation
Open `test-home-video-hero.html` - this loads the component standalone without the viewer iframe.

### 4. Test in Viewer
Open `viewer.html?comp=Banners/home-video-hero` - this loads the component in the viewer iframe.

### 5. Compare with Fanzart
Open Fanzart project:
```bash
cd /Users/mba12/Desktop/fanzart/fanzartfans-ui
npm run dev
# Then open http://localhost:XXXX/index.html
```

## 📊 Browser Console Checks

Run these in the browser console:

```javascript
// 1. Check if video element exists
document.querySelector('video')

// 2. Check if animation function exists
typeof animateText

// 3. Check if letters were created
document.querySelectorAll('.letter').length
// Should be > 0 after page load

// 4. Check if CSS classes are applied
document.querySelector('.title72').classList
// Should contain: title72, txtWhite

// 5. Check computed styles
const title = document.querySelector('.title72');
console.log({
    font: getComputedStyle(title).fontFamily,
    size: getComputedStyle(title).fontSize,
    color: getComputedStyle(title).color
});
```

## 🎯 Expected Console Output

After page loads, you should see:
```
// No errors
// Letters should be created as spans
// Animation should trigger on window load
```

## 🔄 If Still Not Working

1. **Clear browser cache**: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
2. **Check browser console** for errors
3. **Verify network tab** - all CSS/JS files should load (200 status)
4. **Compare HTML** between your component and Fanzart source
5. **Check timing** - animations might be too fast/slow to notice

## 📞 Specific Checks for Your Issue

Please check and report:

1. **Does the video play?** (Yes/No)
2. **Does text appear?** (Yes/No)
3. **Does text animate letter-by-letter?** (Yes/No)
4. **What font is being used?** (Check in DevTools)
5. **Any console errors?** (Copy exact error message)
6. **Network tab**: Are all files loading? (Check for 404s)

## 🛠️ Quick Fix Commands

```bash
# Recompile everything
cd /Users/mba12/Desktop/component-collections
node scripts/compile-components.js

# Restart dev server
# Press Ctrl+C to stop, then:
npm run dev

# Open test page
open http://localhost:3002/test-home-video-hero.html
```

---

**Last Updated**: 2026-02-03  
**Component**: Home Video Hero  
**Source**: Fanzart `/src/html/index.html` (lines 22-45, 948-987)
