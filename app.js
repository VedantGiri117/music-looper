
document.addEventListener('DOMContentLoaded', () => {
    
   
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


    const loopStartInput = document.getElementById('loop-start');
    const loopEndInput = document.getElementById('loop-end');
    const setLoopBtn = document.getElementById('set-loop-btn');
    const clearLoopBtn = document.getElementById('clear-loop-btn');
    const loopStatus = document.getElementById('loop-status');
    
   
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

    
    let currentSongIndex = 0;
    let isPlaying = false;
    
    let isLooping = false;
    let loopStartTime = 0;
    let loopEndTime = 0;
    
    // --- 4. CORE PLAYER FUNCTIONS ---
    
    /**
     * @param {number} songIndex - The index of the song to load
     */
    function loadSong(songIndex) {
        const song = songs[songIndex];
        title.textContent = song.title;
        artist.textContent = song.artist;
        audio.src = song.src;
        coverArt.src = song.cover;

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

    function updateProgress() {
        const { duration, currentTime } = audio;
        
       
        const progressPercent = (currentTime / duration) * 100;
        progressBar.value = isNaN(progressPercent) ? 0 : progressPercent;
        
       
        currentTimeEl.textContent = formatTime(currentTime);
        
        
        if (!isNaN(duration) && durationEl.textContent === '0:00') {
             durationEl.textContent = formatTime(duration);
        }

       
        if (isLooping && currentTime >= loopEndTime) {
            audio.currentTime = loopStartTime;
            audio.play(); 
        }
        
    }
    
   
    function setProgress(e) {
        const width = this.clientWidth; 
        const clickX = e.offsetX; 
        const duration = audio.duration;
        
        if (duration) {
            audio.currentTime = (clickX / width) * duration;
        }
    }

    /**
     * @param {number} seconds - The time in seconds
     * @returns {string} - The formatted time string
     */
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    }

    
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


    
    playBtn.addEventListener('click', playPauseToggle);
    nextBtn.addEventListener('click', nextSong);
    prevBtn.addEventListener('click', prevSong);
    
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextSong); 
    audio.addEventListener('loadedmetadata', () => {
        
        durationEl.textContent = formatTime(audio.duration);
    });

    
    progressBar.addEventListener('input', () => {
        audio.currentTime = (progressBar.value / 100) * audio.duration;
    });

    songListEl.addEventListener('click', playSongFromList);
    
  
    setLoopBtn.addEventListener('click', setLoop);
    clearLoopBtn.addEventListener('click', clearLoop);

    
    populateSongList();
    loadSong(currentSongIndex);
});