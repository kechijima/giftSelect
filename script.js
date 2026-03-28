const gifts = [
    {
        id: 1,
        title: "キャンプ×お酒：極冷グラウラー＆ビアセット",
        image: "images/camp_beer.png",
        content: "STANLEY（スタンレー）クラシック真空グロウラー 1.9L ＋ プレミアムクラフトビール",
        point: "炭酸を冷たいまま持ち運べる魔法のボトル。キャンプ場でキンキンに冷えたビールやハイボールを楽しめます。"
    },
    {
        id: 2,
        title: "男の秘密基地：スタンレー・ランチボックス＆コーヒーセット",
        image: "images/lunchbox_coffee.png",
        content: "STANLEY クラシックランチボックス 9.4L ＋ コーヒーミル・ドリッパー一式",
        point: "PC作業の合間やキャンプの朝に。道具を一つにまとめて持ち運べる、無骨で一生モノの収納コンテナです。"
    },
    {
        id: 3,
        title: "熟成の極み：ミズナラ樽熟成キット ＋ 厳選ウイスキー",
        image: "images/mizunara_whiskey.png",
        content: "ミニチュアオーク樽（ミズナラ） ＋ 熟成用ウイスキー",
        point: "自宅でお酒を「育てる」贅沢。時間と共に変化する香りと琥珀色の輝きを、こだわりの酒器で味わってください。"
    },
    {
        id: 4,
        title: "至高の一杯：Snow Peak チタン酒筒 ＆ 徳利セット",
        image: "images/titanium_sake.png",
        content: "スノーピーク チタン丸型酒筒 ＋ お猪口",
        point: "金属臭のないチタンが、お酒本来の繊細な味を守ります。家でも外でも、最高の状態で日本酒を楽しめる究極の逸品。"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    renderGrid();
});

function renderGrid() {
    const grid = document.getElementById('gift-grid');
    grid.innerHTML = '';

    gifts.forEach(gift => {
        const card = document.createElement('div');
        card.className = 'gift-card fade-in-up';
        card.onclick = () => openDetail(gift.id);
        
        card.innerHTML = `
            <img src="${gift.image}" alt="${gift.title}" class="card-img" onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
            <div class="card-content">
                <span class="card-number">【${gift.id}】</span>
                <h3 class="card-title">${gift.title.split('：')[0]}</h3>
                <button class="card-btn">詳細を見る</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openDetail(id) {
    const gift = gifts.find(g => g.id === id);
    if (!gift) return;

    const container = document.getElementById('detail-container');
    container.innerHTML = `
        <div class="detail-img-wrapper">
            <img src="${gift.image}" alt="${gift.title}" class="detail-img" onerror="this.src='https://via.placeholder.com/800x600?text=No+Image'">
        </div>
        <div class="detail-info">
            <div class="detail-num">【${gift.id}】</div>
            <h2 class="detail-title">${gift.title}</h2>
            
            <div class="info-group">
                <div class="info-label">内容</div>
                <div class="info-text">${gift.content}</div>
            </div>
            
            <div class="info-group">
                <div class="info-label">ポイント</div>
                <div class="info-text">${gift.point}</div>
            </div>
            
            <button class="select-btn" onclick="selectGift(${gift.id})">
                <i class="fa-solid fa-check"></i> これにする！
            </button>
        </div>
    `;

    document.getElementById('top-view').classList.remove('active');
    document.getElementById('detail-view').classList.add('active');
    window.scrollTo(0, 0);
}

function closeDetail() {
    document.getElementById('detail-view').classList.remove('active');
    document.getElementById('top-view').classList.add('active');
}

function selectGift(id) {
    const gift = gifts.find(g => g.id === id);
    if (!gift) return;

    // Set modal content
    document.getElementById('selected-item-name').innerText = `【${gift.id}】${gift.title}`;

    // Prepare LINE message URL
    const message = `退職祝いのカタログギフトから\n「【${gift.id}】${gift.title}」\nを選んだよ！ありがとう！`;
    const encodedMessage = encodeURIComponent(message);
    document.getElementById('line-btn').href = `https://line.me/R/msg/text/?${encodedMessage}`;

    // Show modal
    document.getElementById('confirm-modal').classList.add('active');
}

function closeModal() {
    document.getElementById('confirm-modal').classList.remove('active');
}
