
let randomtexts = [
    {
    text : 'Lorem ipsum dolor, sit amet consectetur adipisicing elit.',
    text2 : 'Mahdi Hasan',
    },
    
    {
    text : 'quaerat itaque magni quisquam veniam molestiae eveniet voluptatibus',
    text2 : 'Sojip',
    },

    {
    text : ' expedita perspiciatis? Omnis ratione aut voluptates beatae eos.',
    text2 : 'Faysal',
    }

]

let text = document.querySelector('#text');
let text2 = document.querySelector('#text2');
let btn = document.querySelector('#btn');


function autorandom(){
     let randomIndex = Math.floor(Math.random()*randomtexts.length)
    text.textContent = randomtexts[randomIndex].text
    text2.textContent = randomtexts[randomIndex].text2
};

autorandom()
btn.addEventListener('click' ,autorandom)