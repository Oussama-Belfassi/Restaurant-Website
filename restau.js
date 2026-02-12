const swiper = new Swiper('.swiper', {
    effect: 'fade',
    speed: 700,
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },

    // If we need pagination
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

    // Navigation arrows
    navigation: {
        nextEl: '.prev',
        prevEl: '.next',
    },
});

const limits = 15;

$(".card").on("mousemove", function (e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const offsetX = x / rect.width;
    const offsetY = y / rect.height;

    const rotateY = offsetX * limits * 2 - limits;
    const rotateX = offsetY * limits * 2 - limits;

    const shadowX = offsetX * 32 - 16;
    const shadowY = offsetY * 32 - 16;

    $(this).css({
        transform: `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`,
        boxShadow: `
      ${-shadowX / 6}px ${-shadowY / 6}px 3px #333,
      ${-shadowX / 3}px ${-shadowY / 3}px 10px #333,
      ${-shadowX}px ${-shadowY}px 30px #333
    `
    });
});

$(".card").on("mouseleave", function () {
    $(this).css({
        transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
        boxShadow: "0 10px 30px #333"
    });
});

const date = document.querySelector('.date');
const down = document.getElementById('down');
down.addEventListener('click', () => {
    date.showPicker();
});