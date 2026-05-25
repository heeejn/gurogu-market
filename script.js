const STORAGE_KEY = "guro-market-v5";
const PROFILE_KEY = "guro-market-profile-v6";
const API_STATE_URL = "/api/state";
const IS_SERVER_MODE = location.protocol !== "file:";

const tones = ["tone-blue", "tone-green", "tone-yellow", "tone-pink", "tone-mint", "tone-lavender"];

const fallbackProfile = {
  nickname: "ㅇㅇ르",
  avatarUrl: makeAvatar("ㅇ", "#5c50c7", "#eeeaff"),
};

const defaultItems = [
  {
    id: "item-airpods",
    title: "에어팟 프로 2세대",
    price: 130000,
    category: "전자기기",
    seller: "민지",
    sellerAvatar: makeAvatar("민", "#6955d9", "#eeeaff"),
    description: "케이스 생활기스 조금 있고 작동은 아주 좋아요. 구로역 근처 직거래 선호해요.",
    emoji: "🎧",
    tone: "tone-blue",
    createdAt: Date.now() - 1000 * 60 * 10,
    liked: false,
    status: "판매중",
    buyer: "",
    comments: [
      makeComment("comment-1", "수연", makeAvatar("수", "#f27aa2", "#ffe9f1"), "혹시 충전 케이블도 같이 있나요?", Date.now() - 1000 * 60 * 7, [
        makeComment("reply-1", "민지", makeAvatar("민", "#6955d9", "#eeeaff"), "네! 케이블까지 같이 드릴게요.", Date.now() - 1000 * 60 * 4),
      ]),
    ],
  },
  {
    id: "item-carrier",
    title: "무인양품 캐리어 23L",
    price: 35000,
    category: "생활용품",
    seller: "재혁",
    sellerAvatar: makeAvatar("재", "#5c50c7", "#eeeaff"),
    description: "가벼운 1박 여행용으로 좋아요. 바퀴 부드럽고 내부 깨끗합니다.",
    emoji: "🧳",
    tone: "tone-green",
    createdAt: Date.now() - 1000 * 60 * 65,
    liked: true,
    status: "판매중",
    buyer: "",
    comments: [],
  },
  {
    id: "item-books",
    title: "책 5권 묶음",
    price: 15000,
    category: "도서",
    seller: "수연",
    sellerAvatar: makeAvatar("수", "#5c50c7", "#eeeaff"),
    description: "소설과 에세이 섞인 묶음입니다. 한 번씩 읽고 보관만 했어요.",
    emoji: "📖",
    tone: "tone-yellow",
    createdAt: Date.now() - 1000 * 60 * 180,
    liked: false,
    status: "판매중",
    buyer: "",
    comments: [],
  },
  {
    id: "item-shoes",
    title: "나이키 조던1 280",
    price: 95000,
    category: "의류",
    seller: "정우",
    sellerAvatar: makeAvatar("정", "#5c50c7", "#eeeaff"),
    description: "상태 좋아요. 사이즈가 맞지 않아 내놓습니다.",
    emoji: "👟",
    tone: "tone-pink",
    createdAt: Date.now() - 1000 * 60 * 300,
    liked: false,
    status: "판매완료",
    buyer: "ㅇㅇ르",
    comments: [makeComment("comment-2", "ㅇㅇ르", fallbackProfile.avatarUrl, "잘 신을게요. 감사합니다!", Date.now() - 1000 * 60 * 40)],
  },
  {
    id: "item-plant",
    title: "몬스테라 새순",
    price: 8000,
    category: "식물",
    seller: "하린",
    sellerAvatar: makeAvatar("하", "#4f9a6d", "#e1f7ef"),
    description: "물꽂이 성공한 새순입니다. 작은 화분에 옮겨 심으면 예뻐요.",
    emoji: "🌿",
    tone: "tone-mint",
    createdAt: Date.now() - 1000 * 60 * 460,
    liked: false,
    status: "판매중",
    buyer: "",
    comments: [],
  },
  {
    id: "item-joystick",
    title: "미니 조이스틱",
    price: 22000,
    category: "취미",
    seller: "도윤",
    sellerAvatar: makeAvatar("도", "#5c50c7", "#eeeaff"),
    description: "레트로 게임용으로 샀는데 거의 안 썼어요.",
    emoji: "🕹️",
    tone: "tone-lavender",
    createdAt: Date.now() - 1000 * 60 * 620,
    liked: true,
    status: "판매중",
    buyer: "",
    comments: [],
  },
  {
    id: "item-shirt",
    title: "셔츠 2장 세트",
    price: 24000,
    category: "의류",
    seller: "유나",
    sellerAvatar: makeAvatar("유", "#f27aa2", "#ffe9f1"),
    description: "출근룩으로 좋고 둘 다 M 사이즈입니다.",
    emoji: "👔",
    tone: "tone-pink",
    createdAt: Date.now() - 1000 * 60 * 760,
    liked: false,
    status: "판매중",
    buyer: "",
    comments: [],
  },
  {
    id: "item-keyboard",
    title: "무선 키보드",
    price: 29000,
    category: "전자기기",
    seller: "서연",
    sellerAvatar: makeAvatar("서", "#5c50c7", "#eeeaff"),
    description: "소음 적고 연결 잘 됩니다. 박스는 없어요.",
    emoji: "⌨️",
    tone: "tone-blue",
    createdAt: Date.now() - 1000 * 60 * 820,
    liked: false,
    status: "판매중",
    buyer: "",
    comments: [],
  },
];

const state = {
  items: loadItems(),
  profile: loadProfile(),
  hasProfile: Boolean(localStorage.getItem(PROFILE_KEY)),
  category: "전체",
  query: "",
  sort: "recent",
  selectedItemId: "",
  editingItemId: "",
  myPageTab: "listed",
};

const itemGrid = document.querySelector("#itemGrid");
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const sortSelect = document.querySelector("#sortSelect");
const listingDialog = document.querySelector("#listingDialog");
const listingDialogTitle = document.querySelector("#listingDialogTitle");
const listingForm = document.querySelector("#listingForm");
const listingSubmitButton = document.querySelector("#listingSubmitButton");
const openListing = document.querySelector("#openListing");
const closeListing = document.querySelector("#closeListing");
const profileDialog = document.querySelector("#profileDialog");
const profileForm = document.querySelector("#profileForm");
const profileButton = document.querySelector("#profileButton");
const closeProfile = document.querySelector("#closeProfile");
const headerAvatar = document.querySelector("#headerAvatar");
const headerNickname = document.querySelector("#headerNickname");
const likedCount = document.querySelector("#likedCount");
const profilePreview = document.querySelector("#profilePreview");
const profilePreviewName = document.querySelector("#profilePreviewName");
const nicknameInput = document.querySelector("#nicknameInput");
const avatarFileInput = document.querySelector("#avatarFileInput");
const listingPhotoInput = document.querySelector("#listingPhotoInput");
const detailDialog = document.querySelector("#detailDialog");
const closeDetail = document.querySelector("#closeDetail");
const detailTitle = document.querySelector("#detailTitle");
const detailContent = document.querySelector("#detailContent");
const openMyPage = document.querySelector("#openMyPage");
const myPageDialog = document.querySelector("#myPageDialog");
const closeMyPage = document.querySelector("#closeMyPage");
const myPageAvatar = document.querySelector("#myPageAvatar");
const myPageNickname = document.querySelector("#myPageNickname");
const myPageSummary = document.querySelector("#myPageSummary");
const myPageTabs = document.querySelector("#myPageTabs");
const myPageList = document.querySelector("#myPageList");

function makeAvatar(text, color, background) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="${background}"/><circle cx="42" cy="42" r="22" fill="#fff" opacity=".65"/><text x="60" y="74" text-anchor="middle" font-size="52" font-weight="900" font-family="Arial, sans-serif" fill="${color}">${text}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function makeComment(id, author, avatar, text, createdAt, replies = []) {
  return { id, author, avatar, text, createdAt, replies };
}

function loadItems() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : defaultItems;
}

function loadProfile() {
  const saved = localStorage.getItem(PROFILE_KEY);
  return saved ? JSON.parse(saved) : fallbackProfile;
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  if (!IS_SERVER_MODE) return;
  fetch(API_STATE_URL, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: state.items }),
  }).catch(() => {
    console.warn("공용 서버에 저장하지 못했어요. 로컬에는 저장되었습니다.");
  });
}

function saveProfile() {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(state.profile));
}

async function loadSharedItems() {
  if (!IS_SERVER_MODE) return;
  try {
    const response = await fetch(API_STATE_URL);
    if (!response.ok) return;
    const data = await response.json();
    if (Array.isArray(data.items)) {
      state.items = data.items;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
      renderItems();
      if (detailDialog.open) renderDetail();
      if (myPageDialog.open) renderMyPage();
      return;
    }
    saveItems();
  } catch (error) {
    console.warn("공용 데이터를 불러오지 못했어요. 로컬 데이터로 표시합니다.");
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatPrice(price) {
  return `${new Intl.NumberFormat("ko-KR").format(price)}원`;
}

function categoryEmoji(category) {
  const icons = {
    "의류": "👗",
    "전자기기": "📱",
    "도서": "📚",
    "생활용품": "🏠",
    "취미": "🎮",
    "식물": "🌿",
    "기타": "📦",
  };
  return icons[category] || "📦";
}

function relativeTime(time) {
  const minutes = Math.max(1, Math.floor((Date.now() - time) / 60000));
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  return `${Math.floor(hours / 24)}일 전`;
}

function getFilteredItems() {
  const query = state.query.trim().toLowerCase();
  const filtered = state.items.filter((item) => {
    const matchesCategory = state.category === "전체" || item.category === state.category;
    const text = `${item.title} ${item.seller} ${item.category} ${item.description}`.toLowerCase();
    return matchesCategory && text.includes(query);
  });

  return filtered.sort((a, b) => {
    if (state.sort === "low") return a.price - b.price;
    if (state.sort === "high") return b.price - a.price;
    return b.createdAt - a.createdAt;
  });
}

function getCommentCount(item) {
  return item.comments.reduce((sum, comment) => sum + 1 + comment.replies.length, 0);
}

function renderProfile() {
  headerAvatar.src = state.profile.avatarUrl;
  headerNickname.textContent = state.profile.nickname;
  profilePreview.src = state.profile.avatarUrl;
  profilePreviewName.textContent = state.profile.nickname;
  nicknameInput.value = state.profile.nickname;
  myPageAvatar.src = state.profile.avatarUrl;
  myPageNickname.textContent = state.profile.nickname;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", reject);
    reader.readAsDataURL(file);
  });
}

async function filesToDataUrls(fileList) {
  return Promise.all([...fileList].map((file) => fileToDataUrl(file)));
}

function showInitialProfileDialog() {
  if (state.hasProfile) return;
  profileDialog.classList.add("setup-required");
  closeProfile.hidden = true;
  profileDialog.showModal();
}

function resetListingForm() {
  state.editingItemId = "";
  listingDialogTitle.textContent = "팔 물건 올리기";
  listingSubmitButton.textContent = "등록하기";
  listingForm.reset();
  listingPhotoInput.value = "";
}

function openEditListing(itemId) {
  const item = state.items.find((entry) => entry.id === itemId);
  if (!item || item.seller !== state.profile.nickname) return;
  state.editingItemId = itemId;
  listingDialogTitle.textContent = "내 물건 수정하기";
  listingSubmitButton.textContent = "수정 저장";
  listingForm.elements.title.value = item.title;
  listingForm.elements.price.value = item.price;
  listingForm.elements.category.value = item.category;
  listingForm.elements.description.value = item.description;
  listingPhotoInput.value = "";
  detailDialog.close();
  listingDialog.showModal();
}

function renderItems() {
  const items = getFilteredItems();
  likedCount.textContent = state.items.filter((item) => item.liked).length;

  if (!items.length) {
    itemGrid.innerHTML = `<div class="empty-state">앗, 조건에 맞는 물건이 없어요. 다른 검색어로 찾아볼까요?</div>`;
    return;
  }

  itemGrid.innerHTML = items.map(renderItemCard).join("");
}

function renderItemCard(item) {
  const coverPhoto = item.photos?.[0];
  return `
    <article class="item-card ${item.tone}" data-open="${escapeHtml(item.id)}">
      <div class="item-art">
        ${item.status === "판매완료" ? `<span class="status-badge">판매완료</span>` : ""}
        <button class="heart-button ${item.liked ? "active" : ""}" type="button" data-like="${escapeHtml(item.id)}" aria-label="찜하기">
          ${item.liked ? "♥" : "♡"}
        </button>
        ${coverPhoto ? `<img class="item-photo" src="${escapeHtml(coverPhoto)}" alt="${escapeHtml(item.title)} 사진" />` : `<span aria-hidden="true">${escapeHtml(item.emoji)}</span>`}
      </div>
      <div class="item-body">
        <h2>${escapeHtml(item.title)}</h2>
        <strong class="price">${formatPrice(item.price)}</strong>
        <div class="card-footer">
          <div class="seller-line">
            <span class="mini-avatar">${renderAvatarContent(item.sellerAvatar, item.seller)}</span>
            <span>${escapeHtml(item.seller)} · ${relativeTime(item.createdAt)}</span>
          </div>
          <button type="button" data-open="${escapeHtml(item.id)}">💬 ${getCommentCount(item)}</button>
        </div>
      </div>
    </article>
  `;
}

function renderAvatarContent(avatar, nickname) {
  if (avatar) return `<img src="${escapeHtml(avatar)}" alt="" />`;
  return escapeHtml(nickname.slice(0, 1));
}

function openDetail(itemId) {
  state.selectedItemId = itemId;
  renderDetail();
  detailDialog.showModal();
}

function renderDetail() {
  const item = state.items.find((entry) => entry.id === state.selectedItemId);
  if (!item) return;
  const photos = item.photos || [];
  const isMine = item.seller === state.profile.nickname;
  detailTitle.textContent = item.title;
  detailContent.innerHTML = `
    <div class="detail-content">
      <div class="detail-art ${item.tone} ${photos.length ? "has-photo" : ""}">
        ${photos.length ? `<img src="${escapeHtml(photos[0])}" alt="${escapeHtml(item.title)} 대표 사진" />` : `<span aria-hidden="true">${escapeHtml(item.emoji)}</span>`}
      </div>
      <div class="detail-info">
        <span class="status-badge">${item.status}</span>
        <strong class="price">${formatPrice(item.price)}</strong>
        <div class="seller-line">
          <span class="mini-avatar">${renderAvatarContent(item.sellerAvatar, item.seller)}</span>
          <span>${escapeHtml(item.seller)} · ${escapeHtml(item.category)} · ${relativeTime(item.createdAt)}</span>
        </div>
        <p>${escapeHtml(item.description)}</p>
        ${photos.length > 1 ? `<div class="photo-strip">${photos.map((photo, index) => `<img src="${escapeHtml(photo)}" alt="${escapeHtml(item.title)} 사진 ${index + 1}" />`).join("")}</div>` : ""}
        <div class="detail-actions">
          ${isMine ? `<button type="button" data-edit-item="${escapeHtml(item.id)}">수정하기</button>` : ""}
          <button type="button" data-like="${escapeHtml(item.id)}">${item.liked ? "♥ 찜했어요" : "♡ 찜하기"}</button>
          <button class="buy-button" type="button" data-buy="${escapeHtml(item.id)}" ${item.status === "판매완료" ? "disabled" : ""}>
            ${item.status === "판매완료" ? "판매완료" : "구매했어요"}
          </button>
        </div>
      </div>
      <section class="comments">
        <h3>댓글과 답글 ${getCommentCount(item)}개</h3>
        <form class="comment-form" data-comment-form="${escapeHtml(item.id)}">
          <input name="comment" required maxlength="120" placeholder="귀엽게 댓글을 남겨보세요." />
          <button type="submit">등록</button>
        </form>
        <div class="comment-list">
          ${item.comments.length ? item.comments.map((comment) => renderComment(comment, item.id)).join("") : `<p class="empty-state">첫 댓글을 남겨주세요.</p>`}
        </div>
      </section>
    </div>
  `;
}

function renderComment(comment, itemId, parentId = "") {
  const isReply = Boolean(parentId);
  const replyForm = !isReply
    ? `
      <form class="comment-form" data-reply-form="${escapeHtml(itemId)}" data-parent-id="${escapeHtml(comment.id)}" hidden>
        <input name="reply" required maxlength="120" placeholder="${escapeHtml(comment.author)}님에게 답글 쓰기" />
        <button type="submit">답글</button>
      </form>
    `
    : "";

  return `
    <article class="comment ${isReply ? "reply" : ""}" data-comment-id="${escapeHtml(comment.id)}">
      <div class="comment-avatar">${renderAvatarContent(comment.avatar, comment.author)}</div>
      <div class="comment-bubble">
        <div class="comment-head">
          <span><span class="comment-author">${escapeHtml(comment.author)}</span> · ${relativeTime(comment.createdAt)}</span>
        </div>
        <p class="comment-text">${escapeHtml(comment.text)}</p>
        <div class="comment-tools">
          ${!isReply ? `<button class="reply-button" type="button" data-reply-toggle="${escapeHtml(comment.id)}">답글</button>` : ""}
          <button type="button" data-edit-comment="${escapeHtml(comment.id)}" data-parent-id="${escapeHtml(parentId)}">수정</button>
          <button type="button" data-delete-comment="${escapeHtml(comment.id)}" data-parent-id="${escapeHtml(parentId)}">삭제</button>
        </div>
        ${comment.replies.map((reply) => renderComment(reply, itemId, comment.id)).join("")}
        ${replyForm}
      </div>
    </article>
  `;
}

function renderMyPage() {
  const listed = state.items.filter((item) => item.seller === state.profile.nickname);
  const bought = state.items.filter((item) => item.buyer === state.profile.nickname);
  const liked = state.items.filter((item) => item.liked);
  const groups = { listed, bought, liked };
  const labels = { listed: "내가 올린 물건", bought: "산 물건", liked: "찜한 물건" };
  const items = groups[state.myPageTab];

  myPageSummary.textContent = `올린 ${listed.length}개 · 산 ${bought.length}개 · 찜 ${liked.length}개`;
  myPageTabs.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === state.myPageTab);
  });

  myPageList.innerHTML = items.length
    ? items.map(renderMyPageItem).join("")
    : `<div class="empty-state">${labels[state.myPageTab]}이 아직 없어요.</div>`;
}

function renderMyPageItem(item) {
  const imageOrEmoji = item.photos?.[0]
    ? `<img class="mypage-thumb" src="${escapeHtml(item.photos[0])}" alt="${escapeHtml(item.title)} 사진" />`
    : escapeHtml(item.emoji);
  return `
    <article class="mypage-item">
      <div class="mypage-emoji">${imageOrEmoji}</div>
      <div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${formatPrice(item.price)} · ${escapeHtml(item.status)} · 댓글 ${getCommentCount(item)}개</p>
      </div>
      <button type="button" data-open="${escapeHtml(item.id)}">보기</button>
    </article>
  `;
}

function findComment(item, commentId, parentId = "") {
  if (parentId) {
    const parent = item.comments.find((comment) => comment.id === parentId);
    return parent?.replies.find((reply) => reply.id === commentId);
  }
  return item.comments.find((comment) => comment.id === commentId);
}

function deleteComment(item, commentId, parentId = "") {
  if (parentId) {
    const parent = item.comments.find((comment) => comment.id === parentId);
    parent.replies = parent.replies.filter((reply) => reply.id !== commentId);
  } else {
    item.comments = item.comments.filter((comment) => comment.id !== commentId);
  }
}

itemGrid.addEventListener("click", (event) => {
  const likeButton = event.target.closest("[data-like]");
  const openTarget = event.target.closest("[data-open]");

  if (likeButton) {
    event.stopPropagation();
    const item = state.items.find((entry) => entry.id === likeButton.dataset.like);
    item.liked = !item.liked;
    saveItems();
    renderItems();
    return;
  }

  if (openTarget) openDetail(openTarget.dataset.open);
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = searchForm.querySelector("button");
  button.classList.add("pressed");
  window.setTimeout(() => button.classList.remove("pressed"), 180);
  state.query = searchInput.value;
  renderItems();
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderItems();
});

categoryFilter.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  state.category = button.dataset.category;
  categoryFilter.querySelectorAll("button").forEach((item) => item.classList.toggle("active", item === button));
  renderItems();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderItems();
});

openListing.addEventListener("click", () => {
  resetListingForm();
  listingDialog.showModal();
});
closeListing.addEventListener("click", () => {
  resetListingForm();
  listingDialog.close();
});
profileButton.addEventListener("click", () => profileDialog.showModal());
closeProfile.addEventListener("click", () => profileDialog.close());
profileDialog.addEventListener("cancel", (event) => {
  if (!state.hasProfile) event.preventDefault();
});
openMyPage.addEventListener("click", () => {
  renderMyPage();
  myPageDialog.showModal();
});
closeMyPage.addEventListener("click", () => myPageDialog.close());
closeDetail.addEventListener("click", () => detailDialog.close());

listingForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(listingForm);
  const photos = await filesToDataUrls(listingPhotoInput.files);
  const category = formData.get("category");
  const nextItem = {
    title: formData.get("title").trim(),
    price: Number(formData.get("price")),
    category,
    description: formData.get("description").trim(),
    emoji: categoryEmoji(category),
  };

  if (state.editingItemId) {
    const item = state.items.find((entry) => entry.id === state.editingItemId);
    Object.assign(item, nextItem);
    if (photos.length) item.photos = photos;
  } else {
    state.items.unshift({
      id: crypto.randomUUID(),
      ...nextItem,
      seller: state.profile.nickname,
      sellerAvatar: state.profile.avatarUrl,
      photos,
      tone: tones[state.items.length % tones.length],
      createdAt: Date.now(),
      liked: false,
      status: "판매중",
      buyer: "",
      comments: [],
    });
  }
  saveItems();
  resetListingForm();
  listingPhotoInput.value = "";
  listingDialog.close();
  renderItems();
});

avatarFileInput.addEventListener("change", () => {
  const file = avatarFileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    profilePreview.src = reader.result;
  });
  reader.readAsDataURL(file);
});

nicknameInput.addEventListener("input", () => {
  profilePreviewName.textContent = nicknameInput.value || "닉네임";
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const previousNickname = state.profile.nickname;
  const nickname = nicknameInput.value.trim();
  const avatarUrl = profilePreview.src || makeAvatar(nickname.slice(0, 1), "#5c50c7", "#eeeaff");
  state.profile = { nickname, avatarUrl };
  state.items.forEach((item) => {
    if (item.seller === previousNickname) {
      item.seller = nickname;
      item.sellerAvatar = avatarUrl;
    }
    item.comments.forEach((comment) => {
      if (comment.author === previousNickname) {
        comment.author = nickname;
        comment.avatar = avatarUrl;
      }
      comment.replies.forEach((reply) => {
        if (reply.author === previousNickname) {
          reply.author = nickname;
          reply.avatar = avatarUrl;
        }
      });
    });
    if (item.buyer === previousNickname) item.buyer = nickname;
  });
  saveProfile();
  saveItems();
  state.hasProfile = true;
  renderProfile();
  renderItems();
  profileDialog.classList.remove("setup-required");
  closeProfile.hidden = false;
  avatarFileInput.required = false;
  profileDialog.close();
});

detailContent.addEventListener("submit", (event) => {
  event.preventDefault();
  const item = state.items.find((entry) => entry.id === state.selectedItemId);
  const form = event.target;

  if (form.matches("[data-comment-form]")) {
    const input = form.elements.comment;
    item.comments.push(makeComment(crypto.randomUUID(), state.profile.nickname, state.profile.avatarUrl, input.value.trim(), Date.now()));
  }

  if (form.matches("[data-reply-form]")) {
    const input = form.elements.reply;
    const parent = item.comments.find((comment) => comment.id === form.dataset.parentId);
    parent.replies.push(makeComment(crypto.randomUUID(), state.profile.nickname, state.profile.avatarUrl, input.value.trim(), Date.now()));
  }

  saveItems();
  renderDetail();
  renderItems();
});

detailContent.addEventListener("click", (event) => {
  const item = state.items.find((entry) => entry.id === state.selectedItemId);
  const likeButton = event.target.closest("[data-like]");
  const buyButton = event.target.closest("[data-buy]");
  const editItemButton = event.target.closest("[data-edit-item]");
  const replyToggle = event.target.closest("[data-reply-toggle]");
  const editButton = event.target.closest("[data-edit-comment]");
  const deleteButton = event.target.closest("[data-delete-comment]");

  if (likeButton) {
    item.liked = !item.liked;
    saveItems();
    renderDetail();
    renderItems();
  }

  if (buyButton) {
    item.status = "판매완료";
    item.buyer = state.profile.nickname;
    saveItems();
    renderDetail();
    renderItems();
  }

  if (editItemButton) {
    openEditListing(editItemButton.dataset.editItem);
  }

  if (replyToggle) {
    const form = detailContent.querySelector(`[data-parent-id="${replyToggle.dataset.replyToggle}"][data-reply-form]`);
    form.hidden = !form.hidden;
  }

  if (editButton) {
    const comment = findComment(item, editButton.dataset.editComment, editButton.dataset.parentId);
    const nextText = prompt("댓글을 수정해 주세요.", comment.text);
    if (nextText?.trim()) {
      comment.text = nextText.trim();
      saveItems();
      renderDetail();
      renderItems();
    }
  }

  if (deleteButton) {
    deleteComment(item, deleteButton.dataset.deleteComment, deleteButton.dataset.parentId);
    saveItems();
    renderDetail();
    renderItems();
  }
});

myPageTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  state.myPageTab = button.dataset.tab;
  renderMyPage();
});

myPageList.addEventListener("click", (event) => {
  const openTarget = event.target.closest("[data-open]");
  if (!openTarget) return;
  myPageDialog.close();
  openDetail(openTarget.dataset.open);
});

renderProfile();
renderItems();
showInitialProfileDialog();
loadSharedItems();
if (IS_SERVER_MODE) {
  window.setInterval(() => {
    if (!document.hidden && !listingDialog.open && !profileDialog.open) loadSharedItems();
  }, 5000);
}
