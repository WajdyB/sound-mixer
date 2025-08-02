// Ambient Sound Mixer - Main Application
class AmbientSoundMixer {
    constructor() {
        this.sounds = {};
        this.audioContext = null;
        this.masterGain = null;
        this.timer = null;
        this.timerInterval = null;
        this.isDarkTheme = false;
        
        // Sound configuration
        this.soundConfig = [
            {
                id: 'rain',
                name: 'Rain',
                description: 'Gentle rainfall sounds',
                icon: '🌧️',
                file: 'sounds/rain.mp3'
            },
            {
                id: 'thunder',
                name: 'Thunder',
                description: 'Distant thunder and lightning',
                icon: '⚡',
                file: 'sounds/thunder.mp3'
            },
            {
                id: 'fireplace',
                name: 'Fireplace',
                description: 'Crackling fire sounds',
                icon: '🔥',
                file: 'sounds/fireplace.mp3'
            },
            {
                id: 'ocean',
                name: 'Ocean Waves',
                description: 'Calming ocean waves',
                icon: '🌊',
                file: 'sounds/ocean.mp3'
            },
            {
                id: 'birds',
                name: 'Birds Chirping',
                description: 'Morning bird songs',
                icon: '🐦',
                file: 'sounds/birds.mp3'
            },
            {
                id: 'wind',
                name: 'Wind',
                description: 'Gentle wind through trees',
                icon: '💨',
                file: 'sounds/wind.mp3'
            },
            {
                id: 'forest',
                name: 'Forest Ambiance',
                description: 'Peaceful forest sounds',
                icon: '🌲',
                file: 'sounds/forest.mp3'
            }
        ];

        this.init();
    }

    async init() {
        try {
            // Initialize audio context
            await this.initAudioContext();
            
            // Load theme preference
            this.loadThemePreference();
            
            // Generate UI
            this.generateSoundCards();
            
            // Load saved volumes
            this.loadSavedVolumes();
            
            // Setup event listeners
            this.setupEventListeners();
            
            // Load saved mixes
            this.loadSavedMixes();
            
            // Preload sounds in background
            this.preloadSounds();
            
            console.log('Ambient Sound Mixer initialized successfully');
            this.showNotification('Ambient Sound Mixer ready! Click any sound to start.', 'success');
        } catch (error) {
            console.error('Failed to initialize Ambient Sound Mixer:', error);
            this.showNotification('Failed to initialize audio system', 'error');
        }
    }

    async initAudioContext() {
        // Create audio context with user interaction
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.audioContext.createGain();
        this.masterGain.connect(this.audioContext.destination);
        
        // Resume audio context on first user interaction
        document.addEventListener('click', () => {
            if (this.audioContext.state === 'suspended') {
                this.audioContext.resume();
            }
        }, { once: true });
        
        // Also resume on any user interaction
        const resumeAudio = () => {
            if (this.audioContext.state === 'suspended') {
                this.audioContext.resume();
            }
        };
        
        document.addEventListener('click', resumeAudio);
        document.addEventListener('touchstart', resumeAudio);
        document.addEventListener('keydown', resumeAudio);
    }

    generateSoundCards() {
        const soundsGrid = document.getElementById('soundsGrid');
        soundsGrid.innerHTML = '';

        this.soundConfig.forEach(config => {
            const soundCard = this.createSoundCard(config);
            soundsGrid.appendChild(soundCard);
        });
    }

    createSoundCard(config) {
        const card = document.createElement('div');
        card.className = 'sound-card';
        card.dataset.soundId = config.id;

        card.innerHTML = `
            <div class="sound-header">
                <div class="sound-icon">${config.icon}</div>
                <div class="sound-info">
                    <div class="sound-name">${config.name}</div>
                    <div class="sound-description">${config.description}</div>
                </div>
                <div class="sound-toggle" data-sound-id="${config.id}"></div>
            </div>
            <div class="volume-control">
                <div class="volume-label">
                    <span>Volume</span>
                    <span class="volume-value" data-sound-id="${config.id}">50%</span>
                </div>
                <input type="range" 
                       class="volume-slider" 
                       data-sound-id="${config.id}"
                       min="0" 
                       max="100" 
                       value="50"
                       step="1">
            </div>
        `;

        return card;
    }

    setupEventListeners() {
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Global controls
        document.getElementById('randomMix').addEventListener('click', () => {
            this.createRandomMix();
        });

        document.getElementById('muteAll').addEventListener('click', () => {
            this.muteAllSounds();
        });

        document.getElementById('resetAll').addEventListener('click', () => {
            this.resetAllSounds();
        });

        // Timer controls
        document.getElementById('startTimer').addEventListener('click', () => {
            this.startTimer();
        });

        document.getElementById('stopTimer').addEventListener('click', () => {
            this.stopTimer();
        });

        // Favorites controls
        document.getElementById('saveMix').addEventListener('click', () => {
            this.saveCurrentMix();
        });

        document.getElementById('loadMix').addEventListener('change', (e) => {
            if (e.target.value) {
                this.loadMix(e.target.value);
            }
        });

        // Sound card event delegation
        document.getElementById('soundsGrid').addEventListener('click', (e) => {
            if (e.target.classList.contains('sound-toggle')) {
                const soundId = e.target.dataset.soundId;
                this.toggleSound(soundId);
            }
        });

        // Volume slider event delegation
        document.getElementById('soundsGrid').addEventListener('input', (e) => {
            if (e.target.classList.contains('volume-slider')) {
                const soundId = e.target.dataset.soundId;
                const volume = e.target.value;
                this.updateVolume(soundId, volume);
            }
        });
    }

    async loadSound(soundId) {
        const config = this.soundConfig.find(s => s.id === soundId);
        if (!config) return null;

        try {
            // Add loading indicator
            const card = document.querySelector(`[data-sound-id="${soundId}"].sound-card`);
            if (card) {
                card.classList.add('loading');
            }

            const response = await fetch(config.file);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);
            
            // Remove loading indicator
            if (card) {
                card.classList.remove('loading');
            }
            
            console.log(`Successfully loaded sound: ${soundId}`);
            return audioBuffer;
        } catch (error) {
            console.error(`Failed to load sound ${soundId}:`, error);
            
            // Remove loading indicator
            const card = document.querySelector(`[data-sound-id="${soundId}"].sound-card`);
            if (card) {
                card.classList.remove('loading');
            }
            
            // Show error notification
            this.showNotification(`Failed to load ${config.name} sound`, 'error');
            
            // Create a silent buffer as fallback
            const silentBuffer = this.audioContext.createBuffer(1, 44100, 44100);
            return silentBuffer;
        }
    }

    async toggleSound(soundId) {
        const toggle = document.querySelector(`[data-sound-id="${soundId}"].sound-toggle`);
        const card = document.querySelector(`[data-sound-id="${soundId}"].sound-card`);
        
        if (!this.sounds[soundId]) {
            // Load and play sound
            const audioBuffer = await this.loadSound(soundId);
            if (audioBuffer) {
                this.sounds[soundId] = {
                    buffer: audioBuffer,
                    source: null,
                    gain: this.audioContext.createGain(),
                    isPlaying: false
                };
                
                this.sounds[soundId].gain.connect(this.masterGain);
                this.playSound(soundId);
            }
        } else {
            // Toggle existing sound
            if (this.sounds[soundId].isPlaying) {
                this.stopSound(soundId);
            } else {
                this.playSound(soundId);
            }
        }

        // Update UI
        this.updateSoundUI(soundId);
    }

    playSound(soundId) {
        const sound = this.sounds[soundId];
        if (!sound || sound.isPlaying) return;

        try {
            // Create new audio source
            sound.source = this.audioContext.createBufferSource();
            sound.source.buffer = sound.buffer;
            sound.source.loop = true;
            
            // Connect to gain node
            sound.source.connect(sound.gain);
            
            // Set volume with fade-in
            const volumeSlider = document.querySelector(`[data-sound-id="${soundId}"].volume-slider`);
            const volume = volumeSlider ? volumeSlider.value / 100 : 0.5;
            
            // Start with 0 volume and fade in
            sound.gain.gain.setValueAtTime(0, this.audioContext.currentTime);
            sound.gain.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.5);
            
            // Start playing
            sound.source.start(0);
            sound.isPlaying = true;
            
            // Update UI
            this.updateSoundUI(soundId);
            
            console.log(`Started playing: ${soundId}`);
        } catch (error) {
            console.error(`Error playing sound ${soundId}:`, error);
            this.showNotification(`Error playing ${soundId} sound`, 'error');
        }
    }

    stopSound(soundId) {
        const sound = this.sounds[soundId];
        if (!sound || !sound.isPlaying) return;

        // Fade out
        sound.gain.gain.setValueAtTime(sound.gain.gain.value, this.audioContext.currentTime);
        sound.gain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.5);
        
        // Stop after fade
        setTimeout(() => {
            if (sound.source) {
                sound.source.stop();
                sound.source = null;
            }
            sound.isPlaying = false;
            this.updateSoundUI(soundId);
        }, 500);
    }

    updateVolume(soundId, volume) {
        const sound = this.sounds[soundId];
        if (!sound) return;

        const volumeValue = volume / 100;
        sound.gain.gain.setValueAtTime(volumeValue, this.audioContext.currentTime);
        
        // Update UI
        const volumeDisplay = document.querySelector(`[data-sound-id="${soundId}"].volume-value`);
        if (volumeDisplay) {
            volumeDisplay.textContent = `${volume}%`;
        }
        
        // Save to localStorage
        this.saveVolume(soundId, volume);
    }

    updateSoundUI(soundId) {
        const sound = this.sounds[soundId];
        const toggle = document.querySelector(`[data-sound-id="${soundId}"].sound-toggle`);
        const card = document.querySelector(`[data-sound-id="${soundId}"].sound-card`);
        
        if (sound && sound.isPlaying) {
            toggle.classList.add('active');
            card.classList.add('playing');
        } else {
            toggle.classList.remove('active');
            card.classList.remove('playing');
        }
    }

    createRandomMix() {
        // Stop all sounds first
        this.stopAllSounds();
        
        // Select 2-4 random sounds
        const numSounds = Math.floor(Math.random() * 3) + 2; // 2-4 sounds
        const shuffled = [...this.soundConfig].sort(() => Math.random() - 0.5);
        const selectedSounds = shuffled.slice(0, numSounds);
        
        // Activate selected sounds with random volumes
        selectedSounds.forEach(config => {
            const randomVolume = Math.floor(Math.random() * 60) + 20; // 20-80%
            const volumeSlider = document.querySelector(`[data-sound-id="${config.id}"].volume-slider`);
            if (volumeSlider) {
                volumeSlider.value = randomVolume;
                this.updateVolume(config.id, randomVolume);
            }
            
            // Toggle sound on
            setTimeout(() => {
                this.toggleSound(config.id);
            }, Math.random() * 1000); // Stagger start times
        });
        
        this.showNotification(`Created random mix with ${numSounds} sounds`, 'success');
    }

    muteAllSounds() {
        Object.keys(this.sounds).forEach(soundId => {
            if (this.sounds[soundId].isPlaying) {
                this.stopSound(soundId);
            }
        });
        this.showNotification('All sounds muted', 'success');
    }

    stopAllSounds() {
        Object.keys(this.sounds).forEach(soundId => {
            if (this.sounds[soundId].isPlaying) {
                this.stopSound(soundId);
            }
        });
    }

    resetAllSounds() {
        this.stopAllSounds();
        
        // Reset all volume sliders to 50%
        this.soundConfig.forEach(config => {
            const volumeSlider = document.querySelector(`[data-sound-id="${config.id}"].volume-slider`);
            if (volumeSlider) {
                volumeSlider.value = 50;
                this.updateVolume(config.id, 50);
            }
        });
        
        this.showNotification('All sounds reset', 'success');
    }

    startTimer() {
        const timerInput = document.getElementById('timerInput');
        const minutes = parseInt(timerInput.value) || 30;
        
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        
        this.timer = minutes * 60; // Convert to seconds
        this.timerInterval = setInterval(() => {
            this.timer--;
            
            if (this.timer <= 0) {
                this.stopTimer();
                this.muteAllSounds();
                this.showNotification('Timer finished - all sounds stopped', 'success');
            }
        }, 1000);
        
        this.showNotification(`Timer started for ${minutes} minutes`, 'success');
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
            this.timer = null;
            this.showNotification('Timer stopped', 'success');
        }
    }

    saveCurrentMix() {
        const mixName = document.getElementById('mixName').value.trim();
        if (!mixName) {
            this.showNotification('Please enter a mix name', 'error');
            return;
        }

        const mix = {
            name: mixName,
            timestamp: Date.now(),
            sounds: {}
        };

        // Save current state of all sounds
        this.soundConfig.forEach(config => {
            const sound = this.sounds[config.id];
            const volumeSlider = document.querySelector(`[data-sound-id="${config.id}"].volume-slider`);
            
            mix.sounds[config.id] = {
                isPlaying: sound ? sound.isPlaying : false,
                volume: volumeSlider ? parseInt(volumeSlider.value) : 50
            };
        });

        // Save to localStorage
        const savedMixes = this.getSavedMixes();
        savedMixes[mixName] = mix;
        localStorage.setItem('ambientMixer_mixes', JSON.stringify(savedMixes));
        
        this.loadSavedMixes(); // Refresh dropdown
        this.showNotification(`Mix "${mixName}" saved successfully`, 'success');
        document.getElementById('mixName').value = '';
    }

    loadMix(mixName) {
        const savedMixes = this.getSavedMixes();
        const mix = savedMixes[mixName];
        
        if (!mix) {
            this.showNotification('Mix not found', 'error');
            return;
        }

        // Stop all current sounds
        this.stopAllSounds();

        // Apply saved mix
        Object.keys(mix.sounds).forEach(soundId => {
            const soundData = mix.sounds[soundId];
            const volumeSlider = document.querySelector(`[data-sound-id="${soundId}"].volume-slider`);
            
            if (volumeSlider) {
                volumeSlider.value = soundData.volume;
                this.updateVolume(soundId, soundData.volume);
            }
            
            if (soundData.isPlaying) {
                setTimeout(() => {
                    this.toggleSound(soundId);
                }, Math.random() * 500);
            }
        });
        
        this.showNotification(`Loaded mix "${mixName}"`, 'success');
    }

    getSavedMixes() {
        const saved = localStorage.getItem('ambientMixer_mixes');
        return saved ? JSON.parse(saved) : {};
    }

    loadSavedMixes() {
        const savedMixes = this.getSavedMixes();
        const select = document.getElementById('loadMix');
        
        // Clear existing options except the first one
        select.innerHTML = '<option value="">Load saved mix...</option>';
        
        // Add saved mixes
        Object.keys(savedMixes).forEach(mixName => {
            const option = document.createElement('option');
            option.value = mixName;
            option.textContent = mixName;
            select.appendChild(option);
        });
    }

    saveVolume(soundId, volume) {
        const volumes = this.getSavedVolumes();
        volumes[soundId] = volume;
        localStorage.setItem('ambientMixer_volumes', JSON.stringify(volumes));
    }

    loadSavedVolumes() {
        const volumes = this.getSavedVolumes();
        
        this.soundConfig.forEach(config => {
            const savedVolume = volumes[config.id];
            if (savedVolume !== undefined) {
                const volumeSlider = document.querySelector(`[data-sound-id="${config.id}"].volume-slider`);
                if (volumeSlider) {
                    volumeSlider.value = savedVolume;
                    this.updateVolume(config.id, savedVolume);
                }
            }
        });
    }

    getSavedVolumes() {
        const saved = localStorage.getItem('ambientMixer_volumes');
        return saved ? JSON.parse(saved) : {};
    }

    toggleTheme() {
        this.isDarkTheme = !this.isDarkTheme;
        document.documentElement.setAttribute('data-theme', this.isDarkTheme ? 'dark' : 'light');
        
        const themeIcon = document.querySelector('.theme-icon');
        themeIcon.textContent = this.isDarkTheme ? '☀️' : '🌙';
        
        // Save theme preference
        localStorage.setItem('ambientMixer_theme', this.isDarkTheme ? 'dark' : 'light');
    }

    loadThemePreference() {
        const savedTheme = localStorage.getItem('ambientMixer_theme');
        this.isDarkTheme = savedTheme === 'dark';
        
        if (this.isDarkTheme) {
            document.documentElement.setAttribute('data-theme', 'dark');
            const themeIcon = document.querySelector('.theme-icon');
            themeIcon.textContent = '☀️';
        }
    }

    async preloadSounds() {
        console.log('Preloading sounds...');
        const preloadPromises = this.soundConfig.map(async (config) => {
            try {
                await this.loadSound(config.id);
                console.log(`Preloaded: ${config.name}`);
            } catch (error) {
                console.warn(`Failed to preload ${config.name}:`, error);
            }
        });
        
        // Wait for all sounds to preload
        await Promise.allSettled(preloadPromises);
        console.log('Sound preloading completed');
    }

    validateSoundFile(soundId) {
        const config = this.soundConfig.find(s => s.id === soundId);
        if (!config) return false;
        
        // Check if file exists by trying to fetch it
        return fetch(config.file, { method: 'HEAD' })
            .then(response => response.ok)
            .catch(() => false);
    }

    getLoadedSoundsInfo() {
        const loadedSounds = Object.keys(this.sounds);
        const totalSounds = this.soundConfig.length;
        return {
            loaded: loadedSounds.length,
            total: totalSounds,
            percentage: Math.round((loadedSounds.length / totalSounds) * 100)
        };
    }

    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.className = `notification ${type} show`;
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AmbientSoundMixer();
});

// Handle page visibility changes to pause/resume audio
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden - could pause audio here if desired
    } else {
        // Page is visible again
    }
});

// Handle beforeunload to clean up audio context
window.addEventListener('beforeunload', () => {
    // Clean up any ongoing timers or audio
}); 