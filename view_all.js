// view all
let allRestaurans = []
let itemRes = 4

function restauRantItem(){
	const itemContainer = document.querySelector('#restaurants')

	// xóa item cũ
	itemContainer.innerHTML= ''

	// cắt để hiển thị
	const itemsToShow = allRestaurans

	// lặp html
	itemsToShow.forEach(item => {
		const itemElement = document.createElement('div')
		itemElement.className = 'card_restaurant'
		itemElement.innerHTML = `
			<div class="img_card_deal" style="background-image: url(${item.image});">
				<div class="card_deal">
					<i class="bi bi-pin-angle-fill"></i>
					${item.percent} off
				</div>
				<div class="card_fast">
					<i class="bi bi-clock-fill"></i>
					Fast
				</div>
			</div>
			<div class="logo_name_res">
				<img src="${item.avatar}" alt="">
				<div class="name_res">
					<div>
						${item.name}
					</div>
					<span style="font-weight: normal;">
						<i class="bi bi-star-fill"></i>
						${item.star}
					</span>
				</div>
			</div>
			<div class="badge_res">
				${item.status}
			</div>
		`
		itemContainer.appendChild(itemElement)
	})
	// bật nút khi hiển thị xong tất cả
	const comeBackButton = document.getElementById('come_back')
	if(comeBackButton) comeBackButton.style.display = 'block'
}

async function fetchFeaturedRestaurant() {
	const apiURL = 'https://690955812d902d0651b3599e.mockapi.io/featured_restaurant'

	try {
		const response = await fetch(apiURL)
		const data = await response.json()

		allRestaurans = data // lưu dữ liệu
		restauRantItem()
	} catch (error) {
		console.error('Lỗi khi tải featured restaurant: ', error)
		const itemsContainer = document.querySelector('#restaurants')
		if(itemsContainer)itemsContainer.innerHTML='Không thể tải các nhà hàng'
	}
}

// nút come back
const comeBackButton = document.getElementById('come_back')

comeBackButton.addEventListener('click', function(){
	window.location.href = "index.html"
})

// gọi hàm
fetchFeaturedRestaurant()