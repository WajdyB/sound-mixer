# 🌿 Ambient Sound Mixer

A beautiful, fully functional web application for mixing multiple relaxing ambient sounds with individual volume controls. Built with vanilla HTML, CSS, and JavaScript - no frameworks or libraries required.

![Ambient Sound Mixer](https://img.shields.io/badge/Status-Ready-brightgreen)
![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow)
![Responsive](https://img.shields.io/badge/Responsive-Yes-blue)
![Dark Mode](https://img.shields.io/badge/Dark%20Mode-Yes-purple)

## ✨ Features

### 🎵 Sound Management
- **7 Ambient Sounds**: Rain, Thunder, Fireplace, Ocean Waves, Birds Chirping, Wind, Forest Ambiance
- **Individual Volume Controls**: 0-100% volume sliders for each sound
- **Independent Playback**: Each sound plays independently with seamless looping
- **Smooth Fade Effects**: Gentle fade-in/out when toggling sounds
- **Visual Feedback**: Pulsing icons and visual indicators when sounds are playing

### 🎛️ Advanced Controls
- **Random Mix**: Automatically selects 2-4 sounds with random volumes
- **Mute All**: Instantly stop all playing sounds
- **Reset**: Reset all volumes to 50% and stop all sounds
- **Timer Function**: Auto-stop after a specified number of minutes
- **Theme Toggle**: Switch between light and dark themes

### 💾 Save & Load
- **Save Mixes**: Save your favorite combinations with custom names
- **Load Mixes**: Quickly restore previously saved mixes
- **Persistent Settings**: Volume levels and theme preference saved in localStorage

### 📱 Responsive Design
- **Mobile-First**: Optimized for touch devices
- **Responsive Grid**: Adapts to different screen sizes
- **Touch-Friendly**: Large touch targets for mobile users
- **Cross-Browser**: Works on all modern browsers

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation

1. **Clone or Download**
   ```bash
   git clone https://github.com/yourusername/ambient-sound-mixer.git
   cd ambient-sound-mixer
   ```

2. **Sound Files Included**
   - All required sound files are already included in the `sounds/` directory
   - Files: `rain.mp3`, `thunder.mp3`, `fireplace.mp3`, `ocean.mp3`, `birds.mp3`, `wind.mp3`, `forest.mp3`
   - See `sounds/README.md` for details about adding more sounds

3. **Open in Browser**
   ```bash
   # Using Python (if installed)
   python -m http.server 8000
   
   # Using Node.js (if installed)
   npx serve .
   
   # Or simply open index.html in your browser
   ```

4. **Start Mixing**
   - Click any sound toggle to start playing
   - Adjust volume with the sliders
   - Try the Random Mix button for instant ambiance


## 🛠️ Technical Details

### Architecture
- **Vanilla JavaScript**: ES6+ classes and modules
- **Web Audio API**: Professional audio processing
- **CSS Grid/Flexbox**: Modern responsive layout
- **CSS Custom Properties**: Dynamic theming
- **localStorage**: Persistent user preferences

### Browser Support
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

### Performance Features
- **Lazy Loading**: Sounds load only when first played
- **Audio Context Management**: Efficient audio processing
- **Event Delegation**: Optimized event handling
- **Smooth Animations**: Hardware-accelerated CSS transitions

## 📁 Project Structure

```
ambient-sound-mixer/
├── index.html          # Main HTML file
├── demo.html           # Demo version (no sound files needed)
├── style.css           # Complete styling with themes
├── script.js           # Main application logic
├── package.json        # Project configuration
├── sounds/             # Audio files directory
│   ├── README.md       # Sound file instructions
│   ├── rain.mp3        # Rain sound ✓
│   ├── thunder.mp3     # Thunder sound ✓
│   ├── fireplace.mp3   # Fireplace sound ✓
│   ├── ocean.mp3       # Ocean waves ✓
│   ├── birds.mp3       # Bird sounds ✓
│   ├── wind.mp3        # Wind sounds ✓
│   └── forest.mp3      # Forest ambiance ✓
└── README.md           # This file
```

## 🎵 Adding New Sounds

1. **Add Audio File**
   ```bash
   # Place your .mp3 file in the sounds directory
   cp your-sound.mp3 sounds/
   ```

2. **Update Configuration**
   ```javascript
   // In script.js, add to soundConfig array:
   {
       id: 'your-sound',
       name: 'Your Sound Name',
       description: 'Description of the sound',
       icon: '🎵', // Choose appropriate emoji
       file: 'sounds/your-sound.mp3'
   }
   ```

3. **Test**
   - Refresh the page
   - Your new sound should appear automatically
   - Test volume controls and looping

## 🌐 Deployment

### GitHub Pages
1. Push to GitHub repository
2. Go to Settings > Pages
3. Select source branch (usually `main`)
4. Your app will be available at `https://username.github.io/repository-name`

### Netlify
1. Connect your GitHub repository
2. Deploy automatically on push
3. Get a custom domain (optional)

### Vercel
1. Import your GitHub repository
2. Automatic deployment
3. Custom domain support

## 🔧 Customization

### Changing Colors
```css
/* In style.css, modify CSS variables */
:root {
    --accent-primary: #your-color;
    --bg-primary: #your-bg-color;
    /* ... other variables */
}
```

### Adding New Features
The modular architecture makes it easy to add features:
- New sound types
- Additional controls
- Different themes
- Export/import functionality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Sound Sources**: Freesound.org, BBC Sound Effects
- **Icons**: Emoji icons for simplicity
- **Fonts**: Inter font family from Google Fonts
- **Inspiration**: Nature sounds and ambient music

## 🐛 Troubleshooting

### Common Issues

**No Sound Playing**
- Check browser autoplay policies
- Ensure audio files are in correct location
- Verify file format (MP3 recommended)

**Volume Issues**
- Check browser volume settings
- Ensure audio files are properly normalized
- Try refreshing the page

**Mobile Issues**
- Test on different devices
- Check touch event handling
- Verify responsive design

**Performance Issues**
- Close other audio applications
- Check browser memory usage
- Restart browser if needed

## 📞 Support

- **Issues**: Create a GitHub issue
- **Questions**: Check the documentation
- **Feature Requests**: Submit via GitHub issues

---

**Enjoy creating your perfect ambient environment! 🌿✨** 