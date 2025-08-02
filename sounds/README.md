# Sound Files for Ambient Sound Mixer

This directory should contain the following royalty-free ambient sound files:

## Required Sound Files

1. **rain.mp3** - Gentle rainfall sounds (loopable)
2. **thunder.mp3** - Distant thunder and lightning (loopable)
3. **fireplace.mp3** - Crackling fire sounds (loopable)
4. **ocean.mp3** - Calming ocean waves (loopable)
5. **birds.mp3** - Morning bird songs (loopable)
6. **wind.mp3** - Gentle wind through trees (loopable)
7. **forest.mp3** - Peaceful forest sounds (loopable)

## Audio Requirements

- **Format**: MP3 or OGG (MP3 recommended for compatibility)
- **Quality**: 128-320 kbps
- **Duration**: 30-60 seconds (will be looped seamlessly)
- **Loop**: Must be designed to loop seamlessly without gaps
- **License**: Royalty-free or Creative Commons licensed

## Where to Find Sound Files

### Free Sources:
- **Freesound.org** - Large collection of free sounds
- **Zapsplat.com** - Free sound effects library
- **BBC Sound Effects** - Free ambient sounds
- **YouTube Audio Library** - Free music and sound effects

### Paid Sources:
- **AudioJungle** - Professional sound effects
- **Pond5** - High-quality audio library
- **PremiumBeat** - Royalty-free music and sounds

## Adding New Sounds

To add a new sound:

1. Place the audio file in this directory
2. Update the `soundConfig` array in `script.js`
3. Add the corresponding icon and description

Example addition to `script.js`:
```javascript
{
    id: 'cafe',
    name: 'Cafe Ambiance',
    description: 'Busy cafe background sounds',
    icon: '☕',
    file: 'sounds/cafe.mp3'
}
```

## File Naming Convention

- Use lowercase letters
- Use hyphens for spaces
- Keep names descriptive but short
- Example: `ocean-waves.mp3`, `forest-night.mp3`

## Testing Your Sounds

1. Ensure files are properly looped
2. Test volume levels (should be similar across all sounds)
3. Verify seamless looping in the application
4. Check for any audio artifacts or clicks at loop points

## Troubleshooting

- **No sound**: Check file path and format
- **Clicks/pops**: Ensure seamless loop points
- **Volume issues**: Normalize audio levels
- **Loading errors**: Verify file integrity and format support 