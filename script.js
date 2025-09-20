const left = document.querySelector('.left');
const right = document.querySelector('.right');
const slider = document.querySelector('.slider');
const bottom = document.querySelector('.bottom');
const autoBtn = document.querySelector('#iElement');

// Array of 10 image URLs......
const images = [
    "https://picsum.photos/id/287/800/500",
    "https://picsum.photos/id/289/800/500",
    "https://picsum.photos/id/323/800/500",
    "https://picsum.photos/id/385/800/500",
    "https://picsum.photos/id/217/800/500",
    "https://picsum.photos/id/209/800/500",
    "https://picsum.photos/id/313/800/500",
    "https://picsum.photos/id/305/800/500"
];


let slideNo = 1;
let len = images.length;



images.forEach((url, i) => {

    const wrapper = document.createElement("div");
    wrapper.classList.add("img-wrapper");


    const img = document.createElement("img");
    img.src = url;
    img.classList.add("img-box");

    const label = document.createElement("span");
    label.classList.add("img-label");
    label.textContent = `${i + 1} / ${len}`;

    const div = document.createElement("div");
    div.classList.add("button");


    wrapper.appendChild(img);
    wrapper.appendChild(label);
    slider.appendChild(wrapper);
    bottom.appendChild(div);
});


const buttons = document.querySelectorAll('.button');

buttons[0].style.backgroundColor = '#fff';


const resetBg = () => {
    buttons.forEach((button) => {
        button.style.backgroundColor = 'transparent';
    });
};


buttons.forEach((button, i) => {
    button.addEventListener('click', () => {
        resetBg();
        slider.style.transform = `translateX(-${i * 800}px)`;
        button.style.backgroundColor = '#fff';
        slideNo = i + 1;
    });
});


// changes the color of buttons when slide change
const changeBtnColor = () => {
    resetBg();
    buttons[slideNo - 1].style.backgroundColor = '#fff';
};


// for next button
const next = () => {
    slider.style.transform = `translateX(-${slideNo * 800}px)`;
    slideNo++;
};

// for previous button
const prev = () => {
    slider.style.transform = `translateX(-${(slideNo - 2) * 800}px)`;
    slideNo--;
};

// when slide reachs to last image by clicking right button
const getFirst = () => {
    slider.style.transform = `translateX(0px)`;
    slideNo = 1;
}

// when slide reachs to first image by clicking left button
const getLast = () => {
    slider.style.transform = `translateX(-${(len - 1) * 800}px)`;
    slideNo = len;
}

// when right button clicked
right.addEventListener('click', () => {
    slideNo < len ? next() : getFirst();
    changeBtnColor();
});

// when left button clicked
left.addEventListener('click', () => {
    slideNo > 1 ? prev() : getLast();
    changeBtnColor();
});



// start autoplay 

let slideInterval;
let play = false;  // autoplay OFF initially

const autoplay = () => {
    console.log("Autoplay started");

    slideInterval = setInterval(() => {
        slideNo < len ? next() : getFirst();
        changeBtnColor();
    }, 2000);

    iElement.className = "fa-regular fa-circle-pause";
    play = true; // autoplay ON
};

const stopAutoplay = () => {
    console.log("Autoplay stopped");

    clearInterval(slideInterval);
    iElement.className = "fa-regular fa-circle-play";
    play = false; // autoplay OFF
};

function playFunction() {
    if (play) {
        stopAutoplay();
        removeHoverEvents(); // hover disable when stop
        iElement.className = "fa-solid fa-circle-play";
    } else {
        autoplay();
        addHoverEvents(); //  hover enable when start
    }
}

// Button toggle
autoBtn.addEventListener("click", playFunction);

// Controling Hover Events 
function addHoverEvents() {
    slider.addEventListener("mouseover", pauseOnHover);
    slider.addEventListener("mouseout", resumeOnHover);
    left.addEventListener("mouseover", pauseOnHover);
    left.addEventListener("mouseout", resumeOnHover);
    right.addEventListener("mouseover", pauseOnHover);
    right.addEventListener("mouseout", resumeOnHover);
    buttons.forEach((button) => {
        button.addEventListener('mouseover', pauseOnHover);
        button.addEventListener('mouseout', resumeOnHover);
    });
}

function removeHoverEvents() {
    slider.removeEventListener("mouseover", pauseOnHover);
    slider.removeEventListener("mouseout", resumeOnHover);
    left.removeEventListener("mouseover", pauseOnHover);
    left.removeEventListener("mouseout", resumeOnHover);
    right.removeEventListener("mouseover", pauseOnHover);
    right.removeEventListener("mouseout", resumeOnHover);
    buttons.forEach((button) => {
        button.removeEventListener('mouseover', pauseOnHover);
        button.removeEventListener('mouseout', resumeOnHover);
    });
}

// Hover handlers
function pauseOnHover() {
    if (play) stopAutoplay();
}
function resumeOnHover() {
    if (play) return; // when user manually stop then don't do anything 
    autoplay();
}
