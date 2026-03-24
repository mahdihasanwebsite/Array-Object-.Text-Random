
let randomtext = [
    'Lorem ipsum dolor, sit amet consectetur adipisicing elit.',
    ' Libero sit fuga dolores dicta velit,',
    'quaerat itaque magni quisquam veniam molestiae eveniet voluptatibus',
    '  expedita perspiciatis? Omnis ratione aut voluptates beatae eos.'
]

let text = document.querySelector('#text');
let text2 = document.querySelector('#text2');
let btn = document.querySelector('#btn');


function autorandom(){
     let randomIndex = Math.floor(Math.random()*randomtext.length)
    text.textContent = randomtext[randomIndex]
};

autorandom()
btn.addEventListener('click' ,autorandom)