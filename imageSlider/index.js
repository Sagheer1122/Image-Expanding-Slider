console.log("Image Slider Project");

// Select all panels and store them in a variable
const panels = document.querySelectorAll('.panel');

// ab aik event listener lagayen gy har panel pr
panels.forEach((click_panel) => {
        console.log('Panel clicked');

    click_panel.addEventListener('click', () => {
        // Pehle sab panels se 'active' class remove krna hy
        panels.forEach((remove_class) => {
            remove_class.classList.remove('active');
        })
        // Phir jis panel pr click kia hy uss pr 'active' class add kr dena hy
        click_panel.classList.add('active');
    })
})
