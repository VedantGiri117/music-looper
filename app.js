// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. DOM ELEMENTS ---
    const audio = document.getElementById('audio');
    const playBtn = document.getElementById('play-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    const title = document.getElementById('title');
    const artist = document.getElementById('artist');
    const coverArt = document.getElementById('cover-art');
    
    const progressBar = document.getElementById('progress-bar');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    
    const songListEl = document.getElementById('song-list');

    // Loop Feature Elements
    const loopStartInput = document.getElementById('loop-start');
    const loopEndInput = document.getElementById('loop-end');
    const setLoopBtn = document.getElementById('set-loop-btn');
    const clearLoopBtn = document.getElementById('clear-loop-btn');
    const loopStatus = document.getElementById('loop-status');
    
    // --- 2. SONG DATABASE ---
    // ! IMPORTANT: Replace with your own song file paths and info
    const songs = [
        {
            title: 'aaja piya',
            artist: 'lata mangeshkar',
            src: 'music/song1.mp3',
            cover: 'img/cover1.jpg'
        },
        {
            title: 'time in a bottle',
            artist: 'jim corce',
            src: 'music/song2.mp3',
            cover: 'img/cover2.jpg'
        }
    ];

    // --- 3. PLAYER STATE ---
    let currentSongIndex = 0;
    let isPlaying = false;
    
    // Loop State
    let isLooping = false;
    let loopStartTime = 0;
    let loopEndTime = 0;
    
    // --- 4. CORE PLAYER FUNCTIONS ---
    
    /**
     * Loads a song by its index in the songs array
     * @param {number} songIndex - The index of the song to load
     */
    function loadSong(songIndex) {
        const song = songs[songIndex];
        title.textContent = song.title;
        artist.textContent = song.artist;
        audio.src = song.src;
        coverArt.src = song.cover;
        
        // Update active class in the song list
        updateSongListUI();
    }
    
    function playSong() {
        isPlaying = true;
        playBtn.innerHTML = '<i class="fas fa-pause"></i>'; // Change icon to pause
        audio.play();
    }
    
    function pauseSong() {
        isPlaying = false;
        playBtn.innerHTML = '<i class="fas fa-play"></i>'; // Change icon to play
        audio.pause();
    }
    
    function playPauseToggle() {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    }
    
    function nextSong() {
        currentSongIndex = (currentSongIndex + 1) % songs.length; // Wrap around to first song
        loadSong(currentSongIndex);
        playSong();
    }
    
    function prevSong() {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length; // Wrap around to last song
        loadSong(currentSongIndex);
        playSong();
    }

    // --- 5. PROGRESS BAR & TIME ---
    
    /**
     * Updates the progress bar and time display
     */
    function updateProgress() {
        const { duration, currentTime } = audio;
        
        // Update progress bar
        const progressPercent = (currentTime / duration) * 100;
        progressBar.value = isNaN(progressPercent) ? 0 : progressPercent;
        
        // Update time stamps
        currentTimeEl.textContent = formatTime(currentTime);
        
        // Update duration (only once when metadata is loaded)
        if (!isNaN(duration) && durationEl.textContent === '0:00') {
             durationEl.textContent = formatTime(duration);
        }

        // --- 🎵 CORE LOOP LOGIC 🎵 ---
        // This check runs every time the audio time updates
        if (isLooping && currentTime >= loopEndTime) {
            audio.currentTime = loopStartTime;
            audio.play(); // Ensure it continues playing
        }
        // --- 🎵 END OF LOOP LOGIC 🎵 ---
    }
    
    /**
     * Allows user to seek to a specific part of the song
     */
    function setProgress(e) {
        const width = this.clientWidth; // Width of the progress bar element
        const clickX = e.offsetX; // X coordinate of the click
        const duration = audio.duration;
        
        if (duration) {
            audio.currentTime = (clickX / width) * duration;
        }
    }

    /**
     * Formats time in seconds to a "m:ss" format
     * @param {number} seconds - The time in seconds
     * @returns {string} - The formatted time string
     */
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // --- 6. SONG LIST ---
    
    /**
     * Creates the song list in the HTML
     */
    function populateSongList() {
        songs.forEach((song, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${song.title}</span>
                <span>${song.artist}</span>
            `;
            li.dataset.index = index; // Store the index in a data attribute
            songListEl.appendChild(li);
        });
    }

    /**
     * Handles clicks on the song list
     */
    function playSongFromList(e) {
        const clickedLi = e.target.closest('li');
        if (clickedLi) {
            const index = parseInt(clickedLi.dataset.index, 10);
            if (index !== currentSongIndex) {
                currentSongIndex = index;
                loadSong(currentSongIndex);
            }
            playSong();
        }
    }

    /**
     * Updates the 'active' class on the song list
     */
    function updateSongListUI() {
        const listItems = songListEl.querySelectorAll('li');
        listItems.forEach((item, index) => {
            if (index === currentSongIndex) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // --- 7. LOOP FEATURE FUNCTIONS ---

    function setLoop() {
        const start = parseFloat(loopStartInput.value);
        const end = parseFloat(loopEndInput.value);

        if (isNaN(start) || isNaN(end)) {
            alert('Please enter valid start and end times.');
            return;
        }

        if (start >= end) {
            alert('End time must be after start time.');
            return;
        }

        if (end > audio.duration) {
            alert(`End time cannot be greater than song duration (${formatTime(audio.duration)}).`);
            return;
        }
        
        loopStartTime = start;
        loopEndTime = end;
        isLooping = true;
        
        loopStatus.textContent = `Loop ACTIVE (${loopStartTime}s - ${loopEndTime}s)`;
        loopStatus.style.color = '#1db954'; // Green
    }

    function clearLoop() {
        isLooping = false;
        loopStartInput.value = '';
        loopEndInput.value = '';
        loopStatus.textContent = 'Loop is OFF';
        loopStatus.style.color = '#b3b3b3'; // Grey
    }


    // --- 8. EVENT LISTENERS ---
    
    // Player Controls
    playBtn.addEventListener('click', playPauseToggle);
    nextBtn.addEventListener('click', nextSong);
    prevBtn.addEventListener('click', prevSong);
    
    // Audio Events
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextSong); // Go to next song when current one finishes
    audio.addEventListener('loadedmetadata', () => {
        // Set initial duration when song loads
        durationEl.textContent = formatTime(audio.duration);
    });

    // Progress Bar Seeking
    // 'click' works, but 'input' is better for live dragging
    progressBar.addEventListener('input', () => {
        audio.currentTime = (progressBar.value / 100) * audio.duration;
    });

    // Song List
    songListEl.addEventListener('click', playSongFromList);
    
    // Loop Controls
    setLoopBtn.addEventListener('click', setLoop);
    clearLoopBtn.addEventListener('click', clearLoop);

    // --- 9. INITIALIZATION ---
    populateSongList();
    loadSong(currentSongIndex);
});