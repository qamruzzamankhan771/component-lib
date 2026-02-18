
document.addEventListener("DOMContentLoaded", function () {
    // Quantity Counter
    $(document).on("click", ".count_plus, .count_minus", function (e) {
        e.preventDefault();
        const isPlus = $(this).hasClass("count_plus");
        const counter = $(this).siblings(".counter");
        let count = parseInt(counter.text()) || 1;
        if (isPlus) { count++; } else if (count > 1) { count--; }
        counter.text(count);
    });

    // Simple Tab Switching for components
    $(document).on("click", ".tab_item", function() {
        $(this).siblings().removeClass("active");
        $(this).addClass("active");
    });
});
