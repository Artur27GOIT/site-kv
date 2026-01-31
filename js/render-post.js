const inputPost = document.querySelector('.input-post');
const btnPost = document.querySelector('.btn-post');
const containerFeed = document.querySelector('.container-feed');

let allPosts = [];

const storedPosts = localStorage.getItem('posts');
if (storedPosts) {
  allPosts = JSON.parse(storedPosts);
  allPosts.forEach(post => renderPost(post));
}

function readInput() {
  if (inputPost.value.trim() === '') {
    return null;
  }
  return inputPost.value.trim();
}

function createPost(text) {
  return {
    id: Date.now(),
    text: text,
    like: 0,
    liked: false,
  };
}

function renderPost(post) {
  const newCard = document.createElement('div');
  newCard.classList.add('container-card');
  newCard.dataset.id = post.id;

  const newText = document.createElement('p');
  newText.classList.add('text-post');
  newText.textContent = post.text;

  const footerCard = document.createElement('div');
  footerCard.classList.add('card-footer');

  const containerSpan = document.createElement('span');
  containerSpan.classList.add('container-span');

  const likeSpan = document.createElement('span');
  likeSpan.classList.add('span-like');
  likeSpan.textContent = post.like;
  likeSpan.style.marginRight = '10px';
  const likeBtn = document.createElement('button');
  likeBtn.classList.add('btn-like');
  likeBtn.textContent = post.liked ? '❤️' : '🤍';

  likeBtn.addEventListener('click', () => {
    post.liked = !post.liked;

    if (post.liked) {
      post.like += 1;
    } else {
      post.like -= 1;
    }

    likeSpan.textContent = post.like;
    likeBtn.textContent = post.liked ? '❤️' : '🤍';

    localStorage.setItem('posts', JSON.stringify(allPosts));
  });

  const delBtn = document.createElement('button');
  delBtn.classList.add('btn-delete-post');
  delBtn.textContent = 'X';

  delBtn.addEventListener('click', () => {
    newCard.remove();
    allPosts = allPosts.filter(p => p.id !== post.id);
    localStorage.setItem('posts', JSON.stringify(allPosts));
  });

  containerFeed.appendChild(newCard);

  newCard.appendChild(newText);
  newCard.appendChild(footerCard);

  footerCard.appendChild(containerSpan);
  footerCard.appendChild(delBtn);
  containerSpan.appendChild(likeSpan);
  containerSpan.appendChild(likeBtn);
}

function handleAddPost() {
  const text = readInput();
  if (!text) return;

  const post = createPost(text);
  allPosts.push(post);
  localStorage.setItem('posts', JSON.stringify(allPosts));
  renderPost(post);
  inputPost.value = '';
}

btnPost.addEventListener('click', handleAddPost);
btnPost.addEventListener('click', e => {
  e.preventDefault();
});

inputPost.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;

  e.preventDefault();
  handleAddPost();
});
