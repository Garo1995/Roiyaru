$(document).ready(function () {
    $(".phone").mask('+7 (999)-999-99-99');
    $('select').styler();
});
$(document).ready(function () {
    $('.increment').on('click', incrementsVal);
    $('.decrement').on('click', decrementVal);
    function incrementsVal() {
        var parent_val = $(this).parents('.add-catalog-for-shop');
        var input_val = $(parent_val).find('input[type=text]').val();
        input_val++;
        $(parent_val).find('input[type=text]').val(input_val)
    }
    function decrementVal() {
        var parent_val = $(this).parents('.add-catalog-for-shop');
        var input_val = $(parent_val).find('input[type=text]').val();
        input_val--;
        if (input_val <= 1) {
            $(parent_val).find('input[type=text]').val('1')
        } else {
            $(parent_val).find('input[type=text]').val(input_val)
        }
    }
});
var swiper = new Swiper(".food__slid", {
    slidesPerView: 1,
    loop: true,
    speed: 2000,
    autoplay: {
        delay: 2000,
    },
});


var debswiper = new Swiper(".developments", {
    slidesPerView: 4,
    breakpoints: {
        '1200': {
            slidesPerView: 4,
            slidesPerGroup: 1,
        },
        '992': {
            slidesPerView: 3,
            slidesPerGroup: 1,
        },
        '320': {
            slidesPerView: 1,
            slidesPerGroup: 1,
        },

    },
});

