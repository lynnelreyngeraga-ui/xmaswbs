
/* =====================================
   CHRISTMAS MEME INTRO + ENVELOPE
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const body = document.body;

    const memeOverlay = document.getElementById("memeIntroOverlay");
    const envelopeOverlay = document.getElementById("envelopeOverlay");

    const envelope = document.getElementById("christmasEnvelope");
    const openButton = document.getElementById("openEnvelope");

    // LOCK WEBSITE UNTIL INTRO FINISHES
    body.classList.add("meme-locked");
    body.classList.add("envelope-locked");


    /* =====================================
       MEME SCREEN ELEMENTS
    ===================================== */

    const openingScreen = document.getElementById("memeOpening");
    const yesScreen = document.getElementById("memeYesScreen");
    const noScreen = document.getElementById("memeNoScreen");
    const finalScreen = document.getElementById("memeFinalScreen");

    const yesButton = document.getElementById("memeYes");
    const noButton = document.getElementById("memeNo");

    const yesContinue = document.getElementById("memeYesContinue");

    const noYesButton = document.getElementById("memeNoYes");
    const stillNoButton = document.getElementById("memeStillNo");

    const finishButton = document.getElementById("memeFinish");

    const finalMessage = document.getElementById("memeFinalMessage");


    /* =====================================
       CHANGE MEME SCREEN
    ===================================== */

    function showMemeScreen(screen) {

        const screens = [
            openingScreen,
            yesScreen,
            noScreen,
            finalScreen
        ];

        screens.forEach(function (item) {

            if (item) {
                item.classList.remove("active");
            }

        });

        if (screen) {
            screen.classList.add("active");
        }

    }


    /* =====================================
   YES BUTTON
===================================== */

if (yesButton) {

    yesButton.addEventListener("click", function () {

        if (finalMessage) {
            finalMessage.textContent =
                "HEHE! Kahit NO piliin mo, you don't have a choice naman! 😭";
        }

        showMemeScreen(yesScreen);

    });

}


/* =====================================
   CONTINUE FROM YES SCREEN
   DIRECTLY TO ENVELOPE
===================================== */

if (yesContinue && memeOverlay) {

    yesContinue.addEventListener("click", function () {

        memeOverlay.classList.add("closing");

        setTimeout(function () {

            memeOverlay.remove();

            body.classList.remove("meme-locked");

        }, 750);

    });

}

    /* =====================================
       NO BUTTON
    ===================================== */

    if (noButton) {

        noButton.addEventListener("click", function () {

            showMemeScreen(noScreen);

        });

    }


    /* =====================================
       YES AFTER SECOND QUESTION
    ===================================== */

    if (noYesButton) {

        noYesButton.addEventListener("click", function () {

            if (finalMessage) {
                finalMessage.textContent =
                    "SORRY BUT YOU DON'T HAVE A CHOICE HEHE! 😈";
            }

            showMemeScreen(finalScreen);

        });

    }


    /* =====================================
       STILL NO BUTTON
    ===================================== */

    if (stillNoButton) {

        stillNoButton.addEventListener("click", function () {

            if (finalMessage) {
                finalMessage.textContent =
                    "SORRY BUT YOU DON'T HAVE A CHOICE HEHE! 😈";
            }

            showMemeScreen(finalScreen);

        });

    }

    

    /* =====================================
       FINISH MEME INTRO
       SHOW CHRISTMAS ENVELOPE
    ===================================== */

    if (finishButton && memeOverlay) {

        finishButton.addEventListener("click", function () {

            memeOverlay.classList.add("closing");

            setTimeout(function () {

                memeOverlay.remove();

                body.classList.remove("meme-locked");

                // ENVELOPE NOW BECOMES VISIBLE

            }, 750);

        });

    }


    /* =====================================
       OPEN CHRISTMAS ENVELOPE
    ===================================== */

    if (envelopeOverlay && envelope && openButton) {

        openButton.addEventListener("click", function () {

            openButton.disabled = true;

            openButton.textContent =
                "OPENING YOUR SURPRISE...";

            envelope.classList.add("open");

            setTimeout(function () {

                envelopeOverlay.classList.add("closing");

                body.classList.remove("envelope-locked");

                setTimeout(function () {

                    envelopeOverlay.remove();

                }, 1100);

            }, 1800);

        });

    }

});


/* =====================================
   INTRO SURPRISE BUTTON
===================================== */

function showSurprise() {

    const surpriseText =
        document.getElementById("surprise-text");

    if (surpriseText) {

        surpriseText.textContent =
            "Surprise! I hope this makes your Christmas extra special. ♡";

    }

}


/* =====================================
   CHRISTMAS GIFT AND COUPONS
===================================== */

function openGift() {

    const giftSection =
        document.getElementById("gift");

    const couponSection =
        document.getElementById("christmasCoupons");

    if (!giftSection || !couponSection) return;

    giftSection.hidden = true;

    couponSection.hidden = false;

    couponSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =====================================
   RETURN HOME FROM COUPONS
===================================== */

function returnHome() {

    const giftSection =
        document.getElementById("gift");

    const couponSection =
        document.getElementById("christmasCoupons");

    const homeSection =
        document.getElementById("home");

    if (!giftSection || !couponSection || !homeSection) return;

    couponSection.hidden = true;

    giftSection.hidden = false;

    homeSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =====================================
   FINAL SURPRISE
===================================== */

function finalSurprise() {

    const finalMessage =
        document.getElementById("final-message");

    if (finalMessage) {

        finalMessage.textContent =
            "Te amo más de lo que sabes, cariño ♡";

    }

}


/* =====================================
   FALLING SNOW PARTICLES
===================================== */

const snowCanvas =
    document.getElementById("snow-canvas");

const snowContext = snowCanvas
    ? snowCanvas.getContext("2d")
    : null;

let snowParticles = [];


function resizeSnowCanvas() {

    if (!snowCanvas || !snowContext) return;

    snowCanvas.width = window.innerWidth;

    snowCanvas.height = window.innerHeight;

}


function createSnowParticles() {

    if (!snowCanvas) return;

    snowParticles = [];

    const particleCount = Math.min(
        Math.floor(window.innerWidth / 5),
        150
    );

    for (let i = 0; i < particleCount; i++) {

        snowParticles.push({

            x: Math.random() * snowCanvas.width,

            y: Math.random() * snowCanvas.height,

            radius: Math.random() * 3 + 1,

            speed: Math.random() * 1.5 + 0.5,

            drift: Math.random() * 0.8 - 0.4

        });

    }

}


function animateSnow() {

    if (!snowCanvas || !snowContext) return;

    snowContext.clearRect(
        0,
        0,
        snowCanvas.width,
        snowCanvas.height
    );

    snowContext.fillStyle =
        "rgba(255,255,255,0.8)";

    snowContext.beginPath();

    snowParticles.forEach(function (particle) {

        snowContext.moveTo(
            particle.x,
            particle.y
        );

        snowContext.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        particle.y += particle.speed;

        particle.x += particle.drift;

        if (particle.y > snowCanvas.height) {

            particle.y = -5;

            particle.x =
                Math.random() * snowCanvas.width;

        }

        if (particle.x > snowCanvas.width) {
            particle.x = 0;
        }

        if (particle.x < 0) {
            particle.x = snowCanvas.width;
        }

    });

    snowContext.fill();

    requestAnimationFrame(animateSnow);

}


if (snowCanvas && snowContext) {

    resizeSnowCanvas();

    createSnowParticles();

    animateSnow();

    window.addEventListener("resize", function () {

        resizeSnowCanvas();

        createSnowParticles();

    });

}



/* =====================================
   FLIPPING CHRISTMAS WISH STARS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const wishStars = document.querySelectorAll(".wish-star");

    wishStars.forEach(function (star) {

        star.addEventListener("click", function () {

            star.classList.toggle("flipped");

        });

    });

});


/* =====================================
   CHRISTMAS BACKGROUND MUSIC PLAYER
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const bgMusic = document.getElementById("bgMusic");
    const musicToggle = document.getElementById("musicToggle");
    const musicIcon = document.getElementById("musicIcon");
    const musicText = document.getElementById("musicText");
    const openEnvelope = document.getElementById("openEnvelope");

    if (!bgMusic || !musicToggle) {
        console.error("Music player elements are missing!");
        return;
    }

    bgMusic.volume = 0.35;
    bgMusic.loop = true;

    bgMusic.addEventListener("error", function () {
        console.error("AUDIO ERROR:", bgMusic.error);
        if (musicText) musicText.textContent = "Music Error";
        if (musicIcon) musicIcon.textContent = "!";
    });

    async function playMusic() {
        if (!bgMusic.paused) return;

        try {
            await bgMusic.play();
        } catch (error) {
            console.error("Music playback failed:", error);
            if (musicText) musicText.textContent = "Music Error";
            if (musicIcon) musicIcon.textContent = "!";
        }
    }

    // MANUAL PLAY / PAUSE
    musicToggle.addEventListener("click", function () {
        if (bgMusic.paused) {
            playMusic();
        } else {
            bgMusic.pause();
        }
    });

    // START MUSIC ONLY WHEN ENVELOPE IS CLICKED
    if (openEnvelope) {
        openEnvelope.addEventListener("click", playMusic);
    }

    // UPDATE MUSIC BUTTON
    bgMusic.addEventListener("play", function () {
        if (musicIcon) musicIcon.textContent = "Ⅱ";
        if (musicText) musicText.textContent = "Pause Music";
        musicToggle.classList.add("playing");
    });

    bgMusic.addEventListener("pause", function () {
        if (musicIcon) musicIcon.textContent = "▶";
        if (musicText) musicText.textContent = "Play Music";
        musicToggle.classList.remove("playing");
    });

});

/* =====================================
   CHRISTMAS SECRET PIN SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const pinOverlay = document.getElementById("pinIntroOverlay");
    const pinKeys = document.querySelectorAll(".pin-key[data-number]");
    const pinIndicators = document.querySelectorAll(".pin-indicators span");

    const pinMessage = document.getElementById("pinMessage");
    const pinDelete = document.getElementById("pinDelete");
    const pinClear = document.getElementById("pinClear");

    const correctPIN = "012626";

    let enteredPIN = "";
    let unlocked = false;

    if (!pinOverlay) return;
    document.body.classList.add("pin-locked");

    // Enter a number
    pinKeys.forEach(button => {

        button.addEventListener("click", function () {

            if (unlocked || enteredPIN.length >= 6) return;

            enteredPIN += this.dataset.number;

            updatePINDisplay();

            if (enteredPIN.length === 6) {
                checkPIN();
            }

        });

    });

    // Delete last number
    pinDelete.addEventListener("click", function () {

        if (unlocked) return;

        enteredPIN = enteredPIN.slice(0, -1);

        pinMessage.textContent = "✦ ONLY SOMEONE SPECIAL KNOWS THE CODE ✦";
        pinMessage.className = "";

        updatePINDisplay();

    });

    // Clear all numbers
    pinClear.addEventListener("click", function () {

        if (unlocked) return;

        enteredPIN = "";

        pinMessage.textContent = "✦ ONLY SOMEONE SPECIAL KNOWS THE CODE ✦";
        pinMessage.className = "";

        updatePINDisplay();

    });

    function updatePINDisplay() {

        pinIndicators.forEach((dot, index) => {

            dot.classList.toggle(
                "filled",
                index < enteredPIN.length
            );

        });

    }

    function checkPIN() {

        if (enteredPIN === correctPIN) {

            unlocked = true;

            pinMessage.textContent = "✦ ACCESS GRANTED ✦";
            pinMessage.className = "success";

            setTimeout(() => {

                pinOverlay.classList.add("pin-unlocked");

                // Start your existing Christmas intro
                document.body.classList.remove("pin-locked");

            }, 1000);

        } else {

            pinMessage.textContent = "✦ ACCESS DENIED — TRY AGAIN ✦";
            pinMessage.className = "error";

            const card = document.querySelector(".pin-card");

            card.style.animation = "none";
            void card.offsetWidth;
            card.style.animation = "pinShake 0.4s ease";

            setTimeout(() => {

                enteredPIN = "";
                updatePINDisplay();

                pinMessage.textContent = "✦ ONLY SOMEONE SPECIAL KNOWS THE CODE ✦";
                pinMessage.className = "";

                card.style.animation = "";

            }, 1000);

        }

    }

});
