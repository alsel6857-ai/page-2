
/* =================================
   1. 식당 데이터
================================= */

// ★ 학교 주변 식당을 추가하거나 수정하는 부분
// price는 대표 메뉴의 가격을 의미합니다.
// location: 실제 식당 위치를 확인한 후 수정

const restaurants = [

    // ====중식====
    {
        id: 1,
        name: "북경반점",
        type: "중식",
        menu: "짜장면",
        price: 7000,
<<<<<<< HEAD
        location: "학교 정문 도보 3분",
        image: "https://postimg.cc/18HyY0KJ"
=======
        location: "학교 정문 도보 2분",
        image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=600"
>>>>>>> edcad89822ea203d53b53100686e596dcd0f4845
    },

    {
        id: 2,
        name: "탕화쿵푸 마라탕",
        type: "중식",
        menu: "마라탕",
        price: 9000,
<<<<<<< HEAD
        location: "학교 후문 도보 5분",
        image: "https://postimg.cc/s14y29kX"
=======
        location: "학교 정문 도보 2분",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600"
>>>>>>> edcad89822ea203d53b53100686e596dcd0f4845
    },

    {
        id: 3,
        name: "보배반점",
        type: "중식",
        menu: "짜장면",
        price: 7500,
        location: "학교 정문 도보 2분",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600"
    },

    // ====일식====
    
    {
        id: 4,
        name: "면식당",
        type: "일식",
        menu: "돈카츠",
        price: 9500,
<<<<<<< HEAD
        location: "학교 쪽문 도보 1분",
        image: "https://postimg.cc/YGfchMy8"
=======
        location: "학교 정문 도보 2분",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600"
>>>>>>> edcad89822ea203d53b53100686e596dcd0f4845
    },

    {
        id: 5,
        name: "백소정",
        type: "양식",
        menu: "돈카츠",
        price: 11500,
        location: "학교 정문 도보 1분",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },

    {
        id: 6,
        name: "담결",
        type: "일식",
        menu: "왕돈카츠",
        price: 10900,
        location: "학교 정문 도보 1분",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },

//====분식====
    {
        id: 7,
        name: "명가 떡볶이",
        type: "분식",
        menu: "떡볶이",
        price: 6000,
<<<<<<< HEAD
        location: "학교 근처 도보 2분",
        image: "https://postimg.cc/zVfmGmSZ"
=======
        location: "학교 정문 도보 1분",
        image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=600"
>>>>>>> edcad89822ea203d53b53100686e596dcd0f4845
    },

    {
        id: 8,
        name: "김밥천국",
        type: "한식",
        menu: "떡볶이",
        price: 6000,
<<<<<<< HEAD
        location: "학교 근처 도보 5분",
        image: "https://postimg.cc/V5DTTGyh"
=======
        location: "학교 정문 도보 3분",
        image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600"
>>>>>>> edcad89822ea203d53b53100686e596dcd0f4845
    },

    {
        id: 9,
        name: "동대문 엽기떡볶이",
        type: "분식",
        menu: "떡볶이",
        price: 14000,
<<<<<<< HEAD
        location: "학교 근처 도보 3분",
        image: "https://postimg.cc/vgPzPK1d"
=======
        location: "학교 정문 도보 5분",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600"
>>>>>>> edcad89822ea203d53b53100686e596dcd0f4845
    }

//====한식====
    {
        id: 10,
        name: "부대 대통령 똑배기",
        type: "한식",
        menu: "부대찌개",
        price: 7000,
<<<<<<< HEAD
        location: "학교 근처 도보 2분",
        image: "https://postimg.cc/RNWPYvQ8"
=======
        location: "학교 정문 도보 2분",
        image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=600"
>>>>>>> edcad89822ea203d53b53100686e596dcd0f4845
    },

    {
        id: 11,
        name: "홍당무",
        type: "한식",
        menu: "부대찌개 1인",
        price: 8000,
        location: "학교 정문 도보 1분",
        image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=600"
    },

    {
        id: 12,
        name: "찌개찌개",
        type: "한식",
        menu: "부대찌개",
        price: 8000,
        location: "학교 정문 도보 1분",
        image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=600"
    },

//====양식====
    {
        id: 13,
        name: "파앤피 파스타",
        type: "양식",
        menu: "까르보나라",
        price: 9800,
        location: "학교 정문 도보 2분",
        image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=600"
    },

    {
        id: 14,
        name: "쓰리 파스타",
        type: "양식",
        menu: "베이컨 까르보나라",
        price: 9800,
        location: "학교 정문 도보 2분",
        image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=600"
    },

    {
        id: 15,
        name: "앤의 식탁",
        type: "양식",
        menu: "명란 크림 파스타",
        price: 14000,
        location: "학교 정문 도보 2분",
        image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=600"
    },


];


// =================================
// 2. HTML 요소 가져오기
// =================================

const foodType = document.getElementById("foodType");
const budget = document.getElementById("budget");

const recommendBtn = document.getElementById("recommendBtn");

const recommendResult = document.getElementById("recommendResult");

const restaurantList = document.getElementById("restaurantList");

const favoriteList = document.getElementById("favoriteList");


// =================================
// 3. 찜 목록 불러오기
// =================================

let favorites = [];

try {
    const savedFavorites = JSON.parse(
        localStorage.getItem("myFavorites")
    );

    if (Array.isArray(savedFavorites)) {
        favorites = savedFavorites.filter(id =>
            restaurants.some(restaurant => restaurant.id === id)
        );
    }

} catch (error) {
    console.error("찜 목록을 불러오지 못했습니다.", error);
}


// =================================
// 4. 가격 표시
// =================================

function formatPrice(price) {
    return price.toLocaleString("ko-KR") + "원";
}


// =================================
// 5. 예산 조건 확인
// =================================

function checkBudget(price, selectedBudget) {

    if (selectedBudget === "전체") {
        return true;
    }

    if (selectedBudget === "10000") {
        return price <= 10000;
    }

    if (selectedBudget === "15000") {
        return price > 10000 && price <= 15000;
    }

    if (selectedBudget === "20000") {
        return price > 15000 && price <= 20000;
    }

    if (selectedBudget === "20001") {
        return price > 20000;
    }

    return true;
}


// =================================
// 6. 식당 찜하기
// =================================

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(
            favoriteId => favoriteId !== id
        );

    } else {

        favorites.push(id);

    }

    // localStorage에 저장
    localStorage.setItem(
        "myFavorites",
        JSON.stringify(favorites)
    );

    // 화면 새로고침
    renderRestaurants();
    renderFavorites();
    updateRecommendHeart();
}


// =================================
// 7. 식당 카드 생성
// =================================

function createRestaurantCard(restaurant) {

    const isFavorite = favorites.includes(restaurant.id);

    return `
        <article class="restaurant-card">

            <button
                class="heart-btn ${isFavorite ? "active" : ""}"
                onclick="toggleFavorite(${restaurant.id})"
                aria-label="${isFavorite ? "찜 취소" : "찜하기"}"
                aria-pressed="${isFavorite}"
            >
                ${isFavorite ? "♥" : "♡"}
            </button>

            <img
                src="${restaurant.image}"
                alt="${restaurant.name}"
                loading="lazy"
            >

            <div class="card-content">

                <span class="food-tag">
                    ${restaurant.type}
                </span>

                <h3>${restaurant.name}</h3>

                <p>🍽️ 대표 메뉴 : ${restaurant.menu}</p>

                <p>💰 가격 : ${formatPrice(restaurant.price)}</p>

                <p>📍 위치 : ${restaurant.location}</p>

            </div>

        </article>
    `;
}


// =================================
// 8. 주변 맛집 출력
// =================================

function renderRestaurants() {

    restaurantList.innerHTML = restaurants
        .map(restaurant => createRestaurantCard(restaurant))
        .join("");

}


// =================================
// 9. 찜한 식당 출력
// =================================

function renderFavorites() {

    const favoriteRestaurants = restaurants.filter(
        restaurant => favorites.includes(restaurant.id)
    );

    if (favoriteRestaurants.length === 0) {

        favoriteList.innerHTML = `
            <p class="empty-message">
                ❤️ 아직 찜한 식당이 없어요.
            </p>
        `;

        return;
    }

    favoriteList.innerHTML = favoriteRestaurants
        .map(restaurant => createRestaurantCard(restaurant))
        .join("");

}


// =================================
// 10. 랜덤 식당 추천
// =================================

let currentRecommendation = null;

function recommendRestaurant() {

    const selectedType = foodType.value;
    const selectedBudget = budget.value;

    // 음식 종류와 예산에 맞는 식당 필터링
    const filteredRestaurants = restaurants.filter(restaurant => {

        const typeMatch =
            selectedType === "전체" ||
            restaurant.type === selectedType;

        const budgetMatch =
            checkBudget(restaurant.price, selectedBudget);

        return typeMatch && budgetMatch;

    });


    // 조건에 맞는 식당이 없는 경우
    if (filteredRestaurants.length === 0) {

        currentRecommendation = null;

        recommendResult.innerHTML = `
            <div class="no-result">
                <h3>😢 조건에 맞는 식당이 없어요.</h3>
                <p>음식 종류나 예산을 변경해 보세요!</p>
            </div>
        `;

        return;
    }


    // 랜덤으로 식당 선택
    const randomIndex = Math.floor(
        Math.random() * filteredRestaurants.length
    );

    currentRecommendation = filteredRestaurants[randomIndex];


    // 추천 결과 출력
    renderRecommendation();

}


// =================================
// 11. 추천 결과 화면
// =================================

function renderRecommendation() {

    if (!currentRecommendation) return;

    const restaurant = currentRecommendation;

    const isFavorite = favorites.includes(restaurant.id);

    recommendResult.innerHTML = `

        <article class="recommend-card">

            <button
                class="heart-btn ${isFavorite ? "active" : ""}"
                id="recommendHeart"
                onclick="toggleFavorite(${restaurant.id})"
                aria-label="${isFavorite ? "찜 취소" : "찜하기"}"
                aria-pressed="${isFavorite}"
            >
                ${isFavorite ? "♥" : "♡"}
            </button>

            <img
                src="${restaurant.image}"
                alt="${restaurant.name}"
            >

            <div class="recommend-info">

                <span class="food-tag">
                    ${restaurant.type}
                </span>

                <h3>${restaurant.name}</h3>

                <p>🍽️ 대표 메뉴 : ${restaurant.menu}</p>

                <p>💰 가격 : ${formatPrice(restaurant.price)}</p>

                <p>📍 위치 : ${restaurant.location}</p>

                <div class="recommend-actions">

                    <button
                        class="main-btn"
                        onclick="recommendRestaurant()"
                    >
                        다시 추천받기
                    </button>

                    <button
                        class="secondary-btn"
                        onclick="toggleFavorite(${restaurant.id})"
                    >
                        ${isFavorite ? "찜 취소하기" : "❤️ 찜하기"}
                    </button>

                </div>

            </div>

        </article>

    `;

}


// =================================
// 12. 추천 결과 하트 업데이트
// =================================

function updateRecommendHeart() {

    if (currentRecommendation) {
        renderRecommendation();
    }

}


// =================================
// 13. 버튼 이벤트 연결
// =================================

recommendBtn.addEventListener(
    "click",
    recommendRestaurant
);


// =================================
// 14. 홈페이지 처음 실행
// =================================

renderRestaurants();
renderFavorites();
