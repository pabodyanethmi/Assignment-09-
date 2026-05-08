$(document).ready(function() {
    let lights = $(".light");
    let interval = null;
    let index = 0;
    let direction = 1;
    let audio = document.getElementById("audio");

    function animate() {
        lights.removeClass("color-1 color-2 color-3 color-4 color-5");

        if (direction === 1) {
            $(lights[index]).addClass("color-5");
            $(lights[index - 1]).addClass("color-4");
            $(lights[index - 2]).addClass("color-3");
            $(lights[index - 3]).addClass("color-2");
            $(lights[index - 4]).addClass("color-1");
        } else {
            $(lights[index]).addClass("color-5");
            $(lights[index + 1]).addClass("color-4");
            $(lights[index + 2]).addClass("color-3");
            $(lights[index + 3]).addClass("color-2");
            $(lights[index + 4]).addClass("color-1");
        }

        index += direction;

        if (index >= lights.length || index < 0) {
            direction *= -1;
            index += (direction * 2);
        }
    }

    function startAnimation() {
        if (!interval) {
            interval = setInterval(animate, 150); 
            audio.play().catch(e => {});
        }
    }

    startAnimation();

    $("#btnStart").click(function() {
        startAnimation();
    });

    $("#btnStop").click(function() {
        if (interval) {
            clearInterval(interval);
            interval = null;
            audio.pause();
        }
    });
});