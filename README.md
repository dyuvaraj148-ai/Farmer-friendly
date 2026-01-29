# Indian Agricultural Lands & Crops Website

A comprehensive web application showcasing Indian agricultural lands (soil types) and the crops grown in each region, differentiated by growing season.

## Features

✨ **7 Types of Indian Land**
- Alluvial Soil (Most fertile)
- Black Soil (Regur)
- Red Soil
- Laterite Soil
- Desert Soil (Sandy)
- Mountain Soil
- Peaty & Marshy Soil

✨ **Crops by Season**
- **MONSOON** (Monsoon crops - June to October)
- **WINTER** (Winter crops - October to March)
- **SUMMER** (Summer crops - March to June)

✨ **Comprehensive Information**
- High-quality images of each soil type
- Crop images for visual identification
- Detailed descriptions of each land type
- Crop characteristics and growing information
- Interactive navigation system

## How to Use the Website

### Starting the Website

1. **Using Python (Recommended)**
   ```bash
   cd c:\Users\dyuva\OneDrive\Desktop\Project
   python -m http.server 8000
   ```
   Then open your browser and go to: `http://localhost:8000`

2. **Using Node.js http-server**
   ```bash
   npm install -g http-server
   http-server
   ```

3. **Direct File Access**
   - Simply open `index.html` in your web browser
   - Note: Some features may work better when served through a web server

### Navigation Guide

**Step 1: Home Page**
- View all 7 types of Indian soil/land
- Each land type shows a preview image and description
- Click on any land card to explore crops

**Step 2: Land Detail Page**
- View detailed information about the selected soil type
- See a large image of the soil type
- Read comprehensive description of soil characteristics

**Step 3: Select Season**
- Choose from three growing seasons:
  - **MONSOON**: Monsoon season crops
  - **WINTER**: Winter season crops
  - **SUMMER**: Summer season crops
- Season tabs update the crop list automatically

**Step 4: Crop Selection**
- View all crops available for selected land type and season
- Each crop card shows:
  - Crop image
  - Crop name
  - Brief cultivation details
- Click on any crop to view full details

**Step 5: Crop Detail Page**
- Comprehensive information about selected crop
- Crop image (high resolution)
- Growing season badge
- Detailed description including:
  - Crop characteristics
  - Growing requirements
  - Harvest information
  - Nutritional/commercial importance
  - Land type suitability

### Quick Navigation Tips

- **Home Button**: Located in top-right corner - returns to home page anytime
- **Breadcrumbs**: Shows your current location in the site
  - Click breadcrumb items to go back to previous pages
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Hover Effects**: Cards have smooth hover animations for better UX

## File Structure

```
Project/
├── index.html          # Main HTML file with page structure
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript for navigation and interactivity
├── data.js             # Crop and land data with descriptions
├── images/             # All crop and land type images
│   ├── Alluvail-Soil.jpg
│   ├── Black-Soil.jpg
│   ├── Red-Soil.jpg
│   ├── Lateral-Soil.webp
│   ├── mountain-Soil.jpg
│   ├── Sand-Soil.jpg
│   ├── peaty-Soil.jpg
│   ├── [crop images...]
└── data/               # Original data files (for reference)
```

## Data Organization

### Land Types
Each land type includes:
- **Name**: Official soil type name
- **Image**: Visual representation
- **Description**: Characteristics and suitability
- **Crops**: Organized by season (MONSOON, WINTER, SUMMER)

### Crops
Each crop entry contains:
- **Name**: Common crop name
- **Image**: Visual identification
- **Details**: Growing characteristics
- **Description**: Full details including uses and requirements

## Image References

All images used are from the `/images` folder in your project. The website automatically handles missing images by displaying a placeholder.

### Land Type Images:
- Alluvail-Soil.jpg → Alluvial Soil
- Black-Soil.jpg → Black Soil
- Red-Soil.jpg → Red Soil
- Lateral-Soil.webp → Laterite Soil
- Sand-Soil.jpg → Desert Soil
- mountain-Soil.jpg → Mountain Soil
- peaty-Soil.jpg → Peaty & Marshy Soil

### Crop Images:
Multiple crop images including:
- rice(paddy).webp
- Cotton crop.jpg
- wheat.jpg
- Sugarcane crops.jpg
- And 40+ more crop images

## Customization

### Adding New Crops
1. Open `data.js`
2. Find the land type in `landData` object
3. Add crop to desired season array:
   ```javascript
   { name: "Crop Name", image: "images/crop.jpg", details: "..." }
   ```
4. Add crop description to `cropDescriptions` object

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2d5016;      /* Main green color */
    --secondary-color: #f4a261;    /* Orange accent */
    --accent-color: #e76f51;       /* Red accent */
    --light-bg: #f8f7f2;           /* Background color */
}
```

### Adding New Land Types
1. Add new land object to `landData` in `data.js`
2. Ensure all seasons (MONSOON, WINTER, SUMMER) have crop arrays
3. Add soil image to `/images` folder
4. Website automatically includes new land type

## Features Detail

### Responsive Design
- Mobile-friendly layout
- Tablet optimized
- Desktop experience
- Touch-friendly buttons and navigation

### Accessibility
- Semantic HTML structure
- Alt text for all images
- Clear navigation breadcrumbs
- Readable color contrast
- Keyboard-friendly navigation

### Performance
- Lightweight CSS and JavaScript
- Optimized image handling
- No external dependencies required
- Fast page transitions

## Troubleshooting

**Images not loading?**
- Ensure image files are in the `/images` folder
- Check file names match exactly (case-sensitive on some systems)
- Verify relative paths in data.js

**Page not displaying correctly?**
- Clear browser cache (Ctrl+Shift+Delete)
- Try different browser
- Ensure JavaScript is enabled

**Season tabs not working?**
- Verify script.js is loaded
- Check browser console for errors (F12)
- Ensure data.js loads before script.js

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Educational Uses

This website can be used for:
- Agricultural education in schools
- Farmers learning about land types
- Students studying Indian agriculture
- Training programs for farming
- Agricultural extension services

## Data Source

Crop information is based on:
- Indian agricultural best practices
- Government agricultural statistics
- Regional crop suitability data
- Climate and soil science

## Future Enhancements

Possible additions:
- Weather information integration
- Crop yield statistics
- Soil nutrient charts
- Seasonal rainfall data
- Farmer contact information
- Marketplace integration
- Mobile app version

## Support

For issues or suggestions:
1. Check all files are in correct locations
2. Verify image files exist
3. Clear browser cache
4. Try different browser
5. Check browser console (F12) for errors

## License

This educational project is free to use and modify for learning purposes.

---

**Happy Exploring! 🌾** 

Learn about India's diverse agricultural landscape and the crops that grow in different soil types and seasons!
