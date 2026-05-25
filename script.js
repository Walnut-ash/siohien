const scrollButtons = document.querySelectorAll("[data-scroll]");
const playButtons = document.querySelectorAll("[data-video-src]");
const modal = document.getElementById("video-modal");
const modalVideo = document.getElementById("modal-video");
const modalTitle = document.getElementById("video-title");
const modalDesc = document.getElementById("video-desc");
const closeButton = document.getElementById("close-video");
const bgmPlayer = document.getElementById("bgm-player");
let resumeBgmAfterVideo = false;

function enableBgmPlayback() {
    if (!bgmPlayer) {
        return;
    }

    bgmPlayer.volume = 0.45;

    const resumeBgm = () => {
        bgmPlayer.play().catch(() => {});
        document.removeEventListener("click", resumeBgm);
        document.removeEventListener("touchstart", resumeBgm);
        document.removeEventListener("keydown", resumeBgm);
    };

    const playPromise = bgmPlayer.play();
    if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
            document.addEventListener("click", resumeBgm, { once: true });
            document.addEventListener("touchstart", resumeBgm, { once: true });
            document.addEventListener("keydown", resumeBgm, { once: true });
        });
    }
}

function scrollToSection(selector) {
    const target = document.querySelector(selector);

    if (!target) {
        return;
    }

    target.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function openVideo(src, title, desc) {
    if (bgmPlayer && !bgmPlayer.paused) {
        resumeBgmAfterVideo = true;
        bgmPlayer.pause();
    } else {
        resumeBgmAfterVideo = false;
    }

    modalVideo.src = src;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const playPromise = modalVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
    }
}

function closeVideo() {
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (bgmPlayer && resumeBgmAfterVideo) {
        bgmPlayer.play().catch(() => {});
    }

    resumeBgmAfterVideo = false;
}

enableBgmPlayback();

scrollButtons.forEach((button) => {
    button.addEventListener("click", () => {
        scrollToSection(button.dataset.scroll);
    });
});

playButtons.forEach((button) => {
    button.addEventListener("click", () => {
        openVideo(
            button.dataset.videoSrc,
            button.dataset.videoTitle,
            button.dataset.videoDesc
        );
    });
});

closeButton.addEventListener("click", closeVideo);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeVideo();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
        closeVideo();
    }
});
