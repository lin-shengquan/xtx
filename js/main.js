document.addEventListener('DOMContentLoaded', function() {
    const gallery = document.getElementById('gallery');
    const familyGrid = document.getElementById('family-grid');
    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modal-content');
    const dateEl = document.getElementById('date');
    const timeEl = document.getElementById('time');
    const mainTitle = document.getElementById('main-title');
    const mainSubtitle = document.getElementById('main-subtitle');
    const filters = document.getElementById('filters');
    const navButtons = document.querySelectorAll('.nav-btn');
    const filterButtons = document.querySelectorAll('.filter-btn');

    let allPhotos = [];
    let currentFilter = 'all';
    let lightboxPhotos = [];
    let lightboxIndex = 0;

    function updateTime() {
        const now = new Date();
        const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
        dateEl.textContent = now.getFullYear() + '年' + (now.getMonth() + 1) + '月' + now.getDate() + '日 ' + weekDays[now.getDay()];
        timeEl.textContent = now.toLocaleTimeString();
    }
    updateTime();
    setInterval(updateTime, 1000);

    function collectPhotos() {
        allPhotos = [];
        familyData.forEach(function(member) {
            if (member.photos) {
                member.photos.forEach(function(photo) {
                    allPhotos.push({
                        src: photo.src,
                        caption: photo.caption,
                        memberId: member.id,
                        memberName: member.name,
                        memberRole: member.role
                    });
                });
            }
        });
    }

    function renderGallery() {
        gallery.innerHTML = '';
        let photos = allPhotos;
        if (currentFilter !== 'all') {
            photos = allPhotos.filter(function(p) { return p.memberId === currentFilter; });
        }

        photos.forEach(function(photo, index) {
            const item = document.createElement('div');
            item.className = 'photo-item';
            item.innerHTML = '<img src="' + photo.src + '" alt="' + photo.caption + '" onerror="this.src=\'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23E3F2FD%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2250%22 fill=%22%231976D2%22 font-size=%2240%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>' + photo.memberName.charAt(0) + '</text></svg>\'">' +
                '<div class="badge">' + photo.memberRole + '</div>' +
                '<div class="info"><div class="title">' + (photo.caption || photo.memberName) + '</div><div class="name">' + photo.memberName + '</div></div>';
            item.onclick = function() {
                openLightbox(photos, index);
            };
            gallery.appendChild(item);
        });

        if (photos.length === 0) {
            gallery.innerHTML = '<p style="text-align:center;color:#999;grid-column:1/-1;padding:40px;">暂无照片</p>';
        }
    }

    function renderFamily() {
        familyGrid.innerHTML = '';
        familyData.forEach(function(member) {
            const card = document.createElement('div');
            card.className = 'member-card';
            card.innerHTML = '<div class="avatar"><img src="' + member.image + '" alt="' + member.name + '" onerror="this.src=\'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23E3F2FD%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2250%22 fill=%22%231976D2%22 font-size=%2240%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>' + member.name.charAt(0) + '</text></svg>\'"></div>' +
                '<h3>' + member.name + '</h3>' +
                '<span class="role">' + member.role + '</span>' +
                '<div class="info">' +
                '<p>' + member.age + '岁</p>' +
                (member.school ? '<p>' + member.school + '</p>' : '') +
                (member.work ? '<p>' + member.work + '</p>' : '') +
                '</div>' +
                '<div class="hobbies">' + member.hobbies.map(function(h) { return '<span>' + h + '</span>'; }).join('') + '</div>' +
                '<p class="desc">' + member.description + '</p>';
            card.onclick = function() {
                openMemberModal(member);
            };
            familyGrid.appendChild(card);
        });
    }

    function openMemberModal(member) {
        let photosHtml = '';
        if (member.photos && member.photos.length > 0) {
            photosHtml = '<div class="modal-section"><h4>照片 (' + member.photos.length + '张)</h4>' +
                '<div class="modal-photos">' +
                member.photos.map(function(photo, idx) {
                    return '<div class="modal-photo" onclick="openLightbox([{src:\'' + photo.src + '\',caption:\'' + photo.caption + '\',memberName:\'' + member.name + '\'}],0)"><img src="' + photo.src + '" alt="' + photo.caption + '" onerror="this.src=\'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23E3F2FD%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2250%22 fill=%22%231976D2%22 font-size=%2240%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>' + member.name.charAt(0) + '</text></svg>\'"></div>';
                }).join('') +
                '</div></div>';
        }

        modalContent.innerHTML = '<button class="modal-close" onclick="closeModal()">×</button>' +
            '<div class="modal-avatar"><img src="' + member.image + '" alt="' + member.name + '" onerror="this.src=\'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23E3F2FD%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2250%22 fill=%22%231976D2%22 font-size=%2240%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>' + member.name.charAt(0) + '</text></svg>\'"></div>' +
            '<h2>' + member.name + '</h2>' +
            '<span class="modal-role">' + member.role + '</span>' +
            '<div class="modal-section"><h4>基本信息</h4>' +
            '<div class="modal-info-grid">' +
            '<div class="modal-info-item"><div class="label">年龄</div><div class="value">' + member.age + '岁</div></div>' +
            (member.school ? '<div class="modal-info-item"><div class="label">学校</div><div class="value">' + member.school + '</div></div>' : '') +
            (member.work ? '<div class="modal-info-item"><div class="label">工作</div><div class="value">' + member.work + '</div></div>' : '') +
            '<div class="modal-info-item"><div class="label">性格</div><div class="value">' + member.personality + '</div></div>' +
            '</div></div>' +
            '<div class="modal-section"><h4>爱好</h4>' +
            '<div class="modal-hobbies">' + member.hobbies.map(function(h) { return '<span>' + h + '</span>'; }).join('') + '</div></div>' +
            '<div class="modal-section"><h4>个人介绍</h4><p>' + member.description + '</p></div>' +
            photosHtml;

        modal.classList.add('active');
    }

    window.closeModal = function() {
        modal.classList.remove('active');
    };

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    function openLightbox(photos, index) {
        lightboxPhotos = photos;
        lightboxIndex = index;

        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.id = 'lightbox-elem';
        lightbox.innerHTML = '<button class="lightbox-close" onclick="closeLightbox()">×</button>' +
            '<button class="lightbox-prev" onclick="prevPhoto()">‹</button>' +
            '<div class="lightbox-content">' +
            '<img src="' + photos[index].src + '" alt="' + (photos[index].caption || '') + '">' +
            (photos[index].caption ? '<div class="lightbox-caption">' + photos[index].caption + '</div>' : '') +
            '</div>' +
            '<button class="lightbox-next" onclick="nextPhoto()">›</button>' +
            '<div class="lightbox-counter">' + (index + 1) + ' / ' + photos.length + '</div>';

        document.body.appendChild(lightbox);
        setTimeout(function() { lightbox.classList.add('active'); }, 10);

        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    window.closeLightbox = function() {
        const lightbox = document.getElementById('lightbox-elem');
        if (lightbox) {
            lightbox.remove();
        }
    };

    function updateLightbox() {
        const lightbox = document.getElementById('lightbox-elem');
        if (!lightbox) return;

        const photo = lightboxPhotos[lightboxIndex];
        lightbox.querySelector('img').src = photo.src;
        lightbox.querySelector('img').alt = photo.caption || '';
        lightbox.querySelector('.lightbox-counter').textContent = (lightboxIndex + 1) + ' / ' + lightboxPhotos.length;

        const oldCaption = lightbox.querySelector('.lightbox-caption');
        if (oldCaption) oldCaption.remove();
        if (photo.caption) {
            const caption = document.createElement('div');
            caption.className = 'lightbox-caption';
            caption.textContent = photo.caption;
            lightbox.querySelector('.lightbox-content').appendChild(caption);
        }
    }

    window.prevPhoto = function() {
        lightboxIndex = (lightboxIndex - 1 + lightboxPhotos.length) % lightboxPhotos.length;
        updateLightbox();
    };

    window.nextPhoto = function() {
        lightboxIndex = (lightboxIndex + 1) % lightboxPhotos.length;
        updateLightbox();
    };

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
            closeLightbox();
        }
        const lightbox = document.getElementById('lightbox-elem');
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') prevPhoto();
            if (e.key === 'ArrowRight') nextPhoto();
        }
    });

    navButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            navButtons.forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');

            const gameContainer = document.getElementById('game-container');
            const game2048Container = document.getElementById('game2048-container');
            const snakeContainer = document.getElementById('snake-container');
            
            if (btn.dataset.tab === 'gallery') {
                gallery.style.display = '';
                familyGrid.style.display = 'none';
                filters.style.display = '';
                gameContainer.style.display = 'none';
                game2048Container.style.display = 'none';
                snakeContainer.style.display = 'none';
                mainTitle.textContent = '家庭照片墙';
                mainSubtitle.textContent = '记录生活的美好瞬间';
            } else if (btn.dataset.tab === 'family') {
                gallery.style.display = 'none';
                familyGrid.style.display = '';
                filters.style.display = 'none';
                gameContainer.style.display = 'none';
                game2048Container.style.display = 'none';
                snakeContainer.style.display = 'none';
                mainTitle.textContent = '我们的家庭';
                mainSubtitle.textContent = '温馨的家，爱的港湾';
            } else if (btn.dataset.tab === 'game') {
                gallery.style.display = 'none';
                familyGrid.style.display = 'none';
                filters.style.display = 'none';
                gameContainer.style.display = '';
                game2048Container.style.display = 'none';
                snakeContainer.style.display = 'none';
                mainTitle.textContent = '太空射击游戏';
                mainSubtitle.textContent = '保卫地球，击败陨石！';
                
                if (typeof initGame === 'function') {
                    initGame();
                }
            } else if (btn.dataset.tab === 'game2048') {
                gallery.style.display = 'none';
                familyGrid.style.display = 'none';
                filters.style.display = 'none';
                gameContainer.style.display = 'none';
                game2048Container.style.display = '';
                snakeContainer.style.display = 'none';
                mainTitle.textContent = '2048 数字合成';
                mainSubtitle.textContent = '合成数字，挑战2048！';
                
                if (typeof init2048Game === 'function') {
                    init2048Game();
                    start2048Game();
                }
            } else if (btn.dataset.tab === 'snake') {
                gallery.style.display = 'none';
                familyGrid.style.display = 'none';
                filters.style.display = 'none';
                gameContainer.style.display = 'none';
                game2048Container.style.display = 'none';
                snakeContainer.style.display = '';
                mainTitle.textContent = '贪吃蛇';
                mainSubtitle.textContent = '吃食物成长，挑战高分！';
                
                if (typeof initSnakeGame === 'function') {
                    initSnakeGame();
                }
            }
        });
    });

    filterButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            filterButtons.forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderGallery();
        });
    });

    collectPhotos();
    renderGallery();
    renderFamily();
});