var swiper = new Swiper('.mySwiper', {
	direction: 'vertical',
	//slidesPerView: 1,
	//spaceBetween: 30,
	//mousewheel: true,
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},
})

const hamburger = document.querySelector('.header__hamburger')
const menu = document.querySelector('.header__menu')
const overlay = document.querySelector('.overlay')

// Открытие/закрытие меню при клике на гамбургер
hamburger.addEventListener('click', () => {
	menu.classList.toggle('header__menu--active')
	overlay.classList.toggle('overlay--active')
})

// Закрытие меню при клике на overlay
overlay.addEventListener('click', () => {
	menu.classList.remove('header__menu--active')
	overlay.classList.remove('overlay--active')
})
