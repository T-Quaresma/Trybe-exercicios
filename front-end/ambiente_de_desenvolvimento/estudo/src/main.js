import { nanoid } from 'nanoid'
import copy from 'clipboard-copy';
import './style.css'
const passwordBtnEl = document.querySelector('button');
const displayPasswordEl = document.querySelector('h2');

passwordBtnEl.addEventListener('click', () => {
    const randomPassword = nanoid();
    displayPasswordEl.innerHTML = randomPassword;
})

displayPasswordEl.addEventListener('click', () => {
    const currentPassword = displayPasswordEl.innerText;
    displayPasswordEl.className = 'new_password'
    copy(displayPasswordEl.textContent);
    displayPasswordEl.innerHTML = 'Copiado! ✅'; 
    setTimeout(() => {
        displayPasswordEl.innerHTML = currentPassword;
    }, 800)
})


