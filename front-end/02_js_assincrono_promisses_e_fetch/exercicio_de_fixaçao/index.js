import './style.css';

import {
  fillUsersSelect,
  fillPosts,
  fillFeaturedPostComments,
  clearPageData,
  fillErrorMessage,
} from './utils/updateUi';

const usersSelect = document.querySelector('#users-select');

const USERS_API = 'https://dummyjson.com/users';
// Lógica para pegar as informações das pessoas usuárias e preencher o select aqui

usersSelect.addEventListener('change', () => {
  clearPageData();
  const UserID = usersSelect.value;
  fetch(`https://dummyjson.com/posts/user/${UserID}`)
    .then(response => response.json())
    .then(data => { 
      fillPosts(data.posts);
      const postComments = data.posts[0].id;
      return fetch(`https://dummyjson.com/posts/${postComments}/comments`)
        .then(response => response.json());
    })
    .then(commentsData => {
      fillFeaturedPostComments(commentsData.comments);
    })
    .catch((error) => {
      console.error("Erro ao fazer requisição:", error);
      fillErrorMessage("Erro ao fazer requisição")});

  // Lógica para pegar as informações dos posts da pessoa selecionada e dos comentários do post destacado aqui.
});

fetch(USERS_API)   
    .then(response => response.json())
    .then(data => { 
      console.log(data.users);
      fillUsersSelect(data.users);
    })
    .catch((err) => fillErrorMessage('Erro ao fazer requisição'));


