// 1. 추천할 음악 데이터
const musicData = [
    {
        artist: '아이유 (IU)',
        title: '라일락',
        cover: 'https://picsum.photos/seed/picsum1/300/300',
    },
    {
        artist: 'BTS',
        title: 'Dynamite',
        cover: 'https://picsum.photos/seed/picsum2/300/300',
    },
    {
        artist: 'BLACKPINK',
        title: 'How You Like That',
        cover: 'https://picsum.photos/seed/picsum3/300/300',
    },
    {
        artist: '잔나비',
        title: '주저하는 연인들을 위해',
        cover: 'https://picsum.photos/seed/picsum4/300/300',
    },
    {
        artist: 'AKMU',
        title: '어떻게 이별까지 사랑하겠어, 널 사랑하는 거지',
        cover: 'https://picsum.photos/seed/picsum5/300/300',
    },
    {
        artist: '폴킴',
        title: '너를 만나',
        cover: 'https://picsum.photos/seed/picsum6/300/300',
    },
     {
        artist: '헤이즈 (Heize)',
        title: '비도 오고 그래서',
        cover: 'https://picsum.photos/seed/picsum7/300/300',
    },
    {
        artist: '태연 (TAEYEON)',
        title: '사계 (Four Seasons)',
        cover: 'https://picsum.photos/seed/picsum8/300/300',
    },
    {
        artist: '이무진',
        title: '신호등',
        cover: 'https://picsum.photos/seed/picsum9/300/300',
    },
];

// 2. MusicCard 웹 컴포넌트 정의
const musicCardTemplate = document.createElement('template');
musicCardTemplate.innerHTML = `
    <style>
        .card {
            background-color: #282828;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
            transition: transform 0.3s, box-shadow 0.3s;
            cursor: pointer;
            display: flex;
            flex-direction: column;
        }
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);
        }
        .card-image {
            width: 100%;
            height: auto;
            aspect-ratio: 1 / 1;
            object-fit: cover;
        }
        .card-content {
            padding: 20px;
            flex-grow: 1;
        }
        .title {
            font-size: 1.2rem;
            font-weight: 700;
            color: #FFFFFF;
            margin: 0 0 5px 0;
        }
        .artist {
            font-size: 0.9rem;
            font-weight: 500;
            color: #B3B3B3;
            margin: 0;
        }
    </style>
    <div class="card">
        <img class="card-image" src="" alt="앨범 커버">
        <div class="card-content">
            <p class="title"></p>
            <p class="artist"></p>
        </div>
    </div>
`;

class MusicCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.appendChild(musicCardTemplate.content.cloneNode(true));
    }

    connectedCallback() {
        this.shadowRoot.querySelector('.card-image').src = this.getAttribute('cover');
        this.shadowRoot.querySelector('.card-image').alt = `${this.getAttribute('artist')} - ${this.getAttribute('title')} 앨범 커버`;
        this.shadowRoot.querySelector('.title').textContent = this.getAttribute('title');
        this.shadowRoot.querySelector('.artist').textContent = this.getAttribute('artist');
    }
}

customElements.define('music-card', MusicCard);

// 3. 이벤트 리스너 및 기능 구현
document.addEventListener('DOMContentLoaded', () => {
    const recommendBtn = document.getElementById('recommend-btn');
    const musicContainer = document.getElementById('music-container');
    const recommendedSongs = new Set();

    function recommendNewSong() {
        if (recommendedSongs.size >= musicData.length) {
            alert('모든 곡을 추천했습니다!');
            return;
        }

        let randomSong;
        do {
            randomSong = musicData[Math.floor(Math.random() * musicData.length)];
        } while (recommendedSongs.has(randomSong.title));

        recommendedSongs.add(randomSong.title);

        const musicCard = document.createElement('music-card');
        musicCard.setAttribute('artist', randomSong.artist);
        musicCard.setAttribute('title', randomSong.title);
        musicCard.setAttribute('cover', randomSong.cover);

        musicContainer.appendChild(musicCard);
    }

    // 페이지 로드 시 초기 추천
    for (let i = 0; i < 3; i++) {
        recommendNewSong();
    }

    // 버튼 클릭 이벤트
    recommendBtn.addEventListener('click', recommendNewSong);
});