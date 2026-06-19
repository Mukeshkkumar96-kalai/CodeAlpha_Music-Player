/*
1. DATA        — songs array, state variables
2. DOM REFS    — all querySelector calls in one place
3. FUNCTIONS   — all reusable logic
4. EVENTS      — all addEventListener calls
5. INIT        — what runs on page load 
*/


/* 1. DATA */

const songs = [
    {
        title: 'Alex Grohl',
        artist: '',
        src: 'songs/alexgrohl.mp3',
        cover: 'cover/cover1.jpg'
    },
    {
        title: 'Alex Morgan',
        artist: '',
        src: 'songs/alex-morgan.mp3',
        cover: 'cover/cover2.jpg'
    },
    {
        title: 'Joy in Sound',
        artist: '',
        src: 'songs/joyinsound.mp3',
        cover: 'cover/cover3.png'
    },
    {
        title: 'Loksii',
        artist: '',
        src: 'songs/loksii.mp3',
        cover: 'cover/cover4.png'
    },
    {
        title: 'Mood mode',
        artist: '',
        src: 'songs/moodmode.mp3',
        cover: 'cover/cover5.jpg'
    },
    {
        title: 'Nastel Born',
        artist: '',
        src: 'songs/nastelbom.mp3',
        cover: 'cover/cover6.png'
    },
    {
        title: 'Pretty John',
        artist: '',
        src: 'songs/prettyjohn.mp3',
        cover: 'cover/cover7.jpeg'
    },
    {
        title: 'Sigma Music Art',
        artist: '',
        src: 'songs/sigmamusicart.mp3',
        cover: 'cover/cover8.png'
    },
];

let currentIndex = 0;
let isPlaying = false;
let isShuffle = false;
let repeatMode = 'off'; // off, one, all
const audio = new Audio();

/* 2. DOM REFERENCE */

const playBtn = document.querySelector('.btn-play');
const prevBtn = document.querySelector('.btn-prev');
const nextBtn = document.querySelector('.btn-next');
const songTitle = document.querySelector('.song-title');
const artistName = document.querySelector('.artist-name');
const albumCover = document.querySelector('.album-cover');
const progressBar = document.querySelector('.progress-bar');
const currentTimeE1 = document.querySelector('.current-time');
const totalTimeE1 = document.querySelector('.total-time');
const volumeBar = document.querySelector('.volume-bar');
const shuffleBtn = document.querySelector('.btn-shuffle')
const repeatBtn = document.querySelector('.btn-repeat')
const themeBtn = document.querySelector('.btn-theme')

/* 3. FUNCTIONS */

function loadSong(index, shouldPlay) {
    const song = songs[index];
    albumCover.classList.add('fade');

    setTimeout(function () {
        audio.src = song.src;
        songTitle.textContent = song.title;
        artistName.textContent = song.artist;
        albumCover.src = song.cover;
        albumCover.classList.remove('fade');

        if (shouldPlay) {
            audio.play();
        }
    }, 300);

}

function playNext() {
    currentIndex = getNextIndex();
    loadSong(currentIndex, isPlaying);
    updateActiveItem();
}

function playPrev() {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong(currentIndex, isPlaying);
    updateActiveItem();
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return mins + ':' + (secs < 10 ? '0' + secs : secs);
}

function togglePlay() {
    if (!isPlaying) {
        audio.play();
        isPlaying = true;
        playBtn.textContent = '⏸'
    } else {
        audio.pause();
        isPlaying = false;
        playBtn.textContent = '▶';
    }
}
function renderPlaylist() {
    const playlist = document.getElementById('playlist');
    playlist.innerHTML = '';
    songs.forEach(function (song, index) {
        const item = document.createElement('div');
        item.classList.add('playlist-item');
        item.dataset.index = index;

        item.innerHTML = `
        <span class="playlist-title">${song.title}</span>
        <span class="playlist-artist">${song.artist}</span>
        `;

        item.addEventListener('click', function () {
            currentIndex = index;
            isPlaying = true;
            playBtn.textContent = '⏸';
            loadSong(currentIndex, true);
            updateActiveItem();
        });
        playlist.appendChild(item);
    });
}

function updateActiveItem() {
    const items = document.querySelectorAll('.playlist-item');
    items.forEach(function (item) {
        item.classList.remove('active');
    });
    const activeItem = document.querySelector(`.playlist-item[data-index="${currentIndex}"]`);
    if (activeItem) activeItem.classList.add('active');
}

function getNextIndex() {
    if (!isShuffle || songs.length === 1) {
        if (repeatMode === 'off' && currentIndex === songs.length - 1) {
            return currentIndex;
        }
        return (currentIndex + 1) % songs.length;
    }
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * songs.length);
    } while (randomIndex === currentIndex);
    return randomIndex;
}

function updateRepeatBtn() {
    if (repeatMode === 'off') {
        repeatBtn.textContent = '⟳';
        repeatBtn.style.opacity = '0.4';
    } else if (repeatMode === 'one') {
        repeatBtn.textContent = '1↺';
        repeatBtn.style.opacity = '1';
    } else if (repeatMode === 'all') {
        repeatBtn.textContent = '⟳';
        repeatBtn.style.opacity = '1';
    }
}
function applyTheme(theme) {
    if (theme === 'light') {
        document.body.classList.add('light-theme');
        themeBtn.textContent = '🌙';
    } else {
        document.body.classList.remove('light-theme');
        themeBtn.textContent = '☀️';
    }
}

/* 4. EVENT LISTENERS */

playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', playNext);
prevBtn.addEventListener('click', playPrev);

audio.addEventListener('timeupdate', function () {
    if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progress;
        currentTimeE1.textContent = formatTime(audio.currentTime);
        totalTimeE1.textContent = formatTime(audio.duration);
    }
});

progressBar.addEventListener('input', function () {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
});

volumeBar.addEventListener('input', function () {
    audio.volume = volumeBar.value / 100;
});

audio.addEventListener('ended', function () {
    if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
    } else if (repeatMode === 'all') {
        playNext();
    } else {
        if (currentIndex < songs.length - 1) {
            playNext()
        } else {
            isPlaying = false;
            playBtn.textContent = '▶';
        }
    }
})

document.addEventListener('keydown', function (e) {
    if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
    }

    if (e.key === 'ArrowRight') {
        nextBtn.click();
    }

    if (e.key === 'ArrowLeft') {
        prevBtn.click();
    }

    if (e.key === 'ArrowUp') {
        e.preventDefault();
        volumeBar.value = Math.min(100, Number(volumeBar.value) + 10);
        audio.volume = volumeBar.value / 100;
    }

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        volumeBar.value = Math.max(0, Number(volumeBar.value) - 10);
        audio.volume = volumeBar.value / 100;
    }
});

shuffleBtn.addEventListener('click', function () {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active');
});

repeatBtn.addEventListener('click', function () {
    if (repeatMode === 'off') {
        repeatMode = 'one';
    } else if (repeatMode === 'one') {
        repeatMode = 'all';
    } else {
        repeatMode = 'off'
    }
    updateRepeatBtn();
});

themeBtn.addEventListener('click', function () {
    const islight = document.body.classList.contains('light-theme');
    const newTheme = islight ? 'dark' : 'light';
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
});

/* 5 INIT */

const savedTheme = localStorage.getItem('theme')
if (savedTheme) applyTheme(savedTheme);
audio.volume = volumeBar.value / 100;
loadSong(currentIndex, false);
renderPlaylist();
updateActiveItem();
updateRepeatBtn();
