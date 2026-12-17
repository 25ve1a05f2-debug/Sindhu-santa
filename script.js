
function openGift() {
    document.body.classList.add("second-page-body");

    document.querySelector(".card").innerHTML = `
        <h1>Your Little Surprises ❤️</h1>
        <p>Choose a gift to open!</p>

        <div class="gifts">

            <div class="gift-item">
                <div class="gift-box" onclick="openMiniGift(1, this)">
                    <div class="gift-lid"></div>
                    <div class="gift-body"></div>
                    <div class="gift-ribbon"></div>
                </div>
                <button onclick="openMiniGift(1, this.parentElement.querySelector('.gift-box'))">OPEN</button>
            </div>

            <div class="gift-item">
                <div class="gift-box" onclick="openMiniGift(2, this)">
                    <div class="gift-lid"></div>
                    <div class="gift-body"></div>
                    <div class="gift-ribbon"></div>
                </div>
                <button onclick="openMiniGift(2, this.parentElement.querySelector('.gift-box'))">OPEN</button>
            </div>

            <div class="gift-item">
                <div class="gift-box" onclick="openMiniGift(3, this)">
                    <div class="gift-lid"></div>
                    <div class="gift-body"></div>
                    <div class="gift-ribbon"></div>
                </div>
                <button onclick="openMiniGift(3, this.parentElement.querySelector('.gift-box'))">OPEN</button>
            </div>

        </div>

        <div id="mini-gift-area"></div>

        <div class="photos">
            <img src="./images/photo1.jpeg" alt="Photo 1">
            <img src="./images/photo2.jpeg" alt="Photo 2">
            <img src="./images/photo3.jpeg" alt="Photo 3">
            <img src="./images/photo4.jpeg" alt="Photo 4">
            <img src="./images/photo5.jpeg" alt="Photo 5">
            <img src="./images/photo6.jpeg" alt="Photo 6">
        </div>
    `;
}

function openMiniGift(number, box) {
    document.querySelectorAll(".gift-box").forEach(item => {
        item.classList.remove("opening");
    });

    box.classList.add("opening");

    document.getElementById("mini-gift-area").innerHTML = `
        <div class="love-letter" onclick="revealMessage(${number})">
            <div class="envelope">
                <div class="envelope-back"></div>
                <div class="letter-paper">❤️</div>
                <div class="envelope-front"></div>
                <div class="heart-seal">❤️</div>
            </div>
        </div>

        <p>Click the letter to open ❤️</p>
    `;
}

function revealMessage(number) {
    const messages = {
        1: "You are one of the most special person in my life. ❤️",
        2: "Never stop smiling. You deserve all the happiness! 💕",
        3: "Merry Christmas! Sending you lots of love. 🎄"
    };

    const letter = document.querySelector(".letter-paper");

    if (letter.classList.contains("letter-open")) {
        return;
    }

    letter.classList.add("letter-open");

    letter.innerHTML = `
        <div class="letter-content">
            <span>❤️</span>
            <p>${messages[number]}</p>
            <span>With Love 💌</span>
        </div>
    `;
}
