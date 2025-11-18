document.addEventListener("DOMContentLoaded", function () {

	const loginButton = document.getElementById("button_login");
	const userEmail = localStorage.getItem('loggedInUserEmail')

	if (userEmail) {
		// độ dài email khi hiển thị 
		const maxLength = 7;

		let displayName = userEmail;
		// nếu dìa hơn thì hiển thị thêm dấu ...
		if (userEmail.length > maxLength) {
			displayName = userEmail.substring(0, maxLength) + "...";
		}
		loginButton.innerHTML = `${displayName}`

		loginButton.addEventListener('click', function () {
			if (confirm("Bạn có muốn đăng xuất không")) {
				localStorage.removeItem('loggedInUserEmail')
				window.location.reload()
			}
		})

	} else {
		loginButton.addEventListener("click", function () {
			window.location.href = "login.html";
		});
	}

})

// map popular items
let allItems = []; // mảng api
let currentIndex = 0; // vị tri bắt đầu
const itemsPerPage = 5; // số lượng xuất hiện mỗi lần

function renderItems() {
	// chọn id chứa
	const itemsContainer = document.querySelector('#popular-items-list');

	if (!itemsContainer) {
		console.error("Lỗi: Không tìm thấy #popular-items-list. Bạn đã thêm ID vào HTML chưa?");
		return;
	}

	// xóa item cũ
	itemsContainer.innerHTML = '';

	// cắt để hiển thị
	const itemsToShow = allItems.slice(currentIndex, currentIndex + itemsPerPage);

	// lặp qua html
	itemsToShow.forEach(item => {
		const itemElement = document.createElement('div');
		itemElement.className = 'po_item';
		itemElement.innerHTML = `
            <div class="image_item">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="name_item">
                ${item.name}
            </div>
            <div class="location_item">
                <i class="bi bi-geo-alt-fill" style="font-size: 16px;"></i>
                ${item.address} 
            </div>
            <div class="name_item">
                $${item.price}
            </div>
            <button class="button_item">Order Now</button>
        `;
		itemsContainer.appendChild(itemElement);
	});
}

async function fetchPopularItems() {
	const apiURL = 'https://690955812d902d0651b3599e.mockapi.io/popular_items';

	try {
		const response = await fetch(apiURL);
		const data = await response.json();

		allItems = data;
		renderItems();

	} catch (error) {
		console.error('Lỗi khi tải popular items:', error);
		const itemsContainer = document.querySelector('#popular-items-list');
		if (itemsContainer) itemsContainer.innerHTML = 'Không thể tải sản phẩm.';
	}
}

document.addEventListener('DOMContentLoaded', function () {
	// hai nút mũi tên
	const arrowLeft = document.querySelector('.bi-arrow-left-circle-fill');
	const arrowRight = document.querySelector('.bi-arrow-right-circle-fill');

	if (arrowRight && arrowLeft) {
		// nút phải
		arrowRight.addEventListener('click', () => {
			currentIndex += itemsPerPage;

			if (currentIndex >= allItems.length) {
				currentIndex = 0;
			}
			renderItems();
		});

		// nút trái
		arrowLeft.addEventListener('click', () => {
			currentIndex -= itemsPerPage;

			if (currentIndex < 0) {
				currentIndex = Math.floor((allItems.length - 1) / itemsPerPage) * itemsPerPage;
			}
			renderItems();
		});

	} else {
		console.warn("Không tìm thấy nút mũi tên cho slider.");
	}

	fetchPopularItems();
});

// view all
const viewAllButton = document.getElementById('view_all')

viewAllButton.addEventListener('click', function () {
	window.location.href = "view_all.html"
})



