// const container = document.getElementById('images');

// fetch('/api/images')
// .then(res => res.json())
// .then(data => {
//   data.forEach(img => {
//     const div = document.createElement('div');
//     div.className = 'card';
//     div.innerHTML = `
//       <div class="post-header">
//         <img src="/public/img/default-avatar.png" alt="avatar">
//         <div class="info">
//           <h3>${img.name}</h3>
//           <span>Art Post • Just now</span>
//         </div>
//       </div>
//       <img src="/images/${img.id}" alt="${img.name}">
//       <p>${img.description}</p>
//       <div class="action-bar">
//         <button>👍 Like</button>
//         <button>💬 Comment</button>
//         <button>↗️ Share</button>
//       </div>
//       <div class="comment-section" id="comments-${img.id}">
//         <h4>Comments</h4>
//         <div class="comment-list"></div>
//         <form class="comment-form">
//           <input type="text" name="username" placeholder="Your name" required>
//           <input type="text" name="content" placeholder="Write a comment..." required>
//           <button type="submit">Post</button>
//         </form>
//       </div>
//     `;
//     container.appendChild(div);

//     // โหลด comment
//     loadComments(img.id);

//     // เพิ่ม comment
//     const form = div.querySelector('.comment-form');
//     form.addEventListener('submit', e=>{
//       e.preventDefault();
//       const username = form.username.value;
//       const content = form.content.value;
//       fetch(`/api/comments/${img.id}`,{
//         method:'POST',
//         headers:{'Content-Type':'application/json'},
//         body: JSON.stringify({username, content})
//       })
//       .then(res=>res.json())
//       .then(()=>{
//         form.reset();
//         loadComments(img.id);
//       });
//     });
//   });
// });

// function loadComments(imageId){
//   fetch(`/api/comments/${imageId}`)
//   .then(res=>res.json())
//   .then(data=>{
//     const list = document.querySelector(`#comments-${imageId} .comment-list`);
//     list.innerHTML = '';
//     data.forEach(c=>{
//       const div = document.createElement('div');
//       div.className = 'comment';
//       div.innerHTML = `
//         <img src="/public/img/default-avatar.png" alt="avatar">
//         <div class="text"><strong>${c.username}</strong> ${c.content}</div>
//       `;
//       list.appendChild(div);
//     });
//   });
// }


const container = document.getElementById('images');
let tempImages = JSON.parse(localStorage.getItem("tempImages") || "[]");
let tempComments = JSON.parse(localStorage.getItem("tempComments") || "{}");

function timeAgo(timestamp) {
  const diff = Math.floor((Date.now() - timestamp) / 1000);
  if (diff < 60) return `${diff} วินาทีที่แล้ว`;
  if (diff < 3600) return `${Math.floor(diff/60)} นาทีที่แล้ว`;
  if (diff < 86400) return `${Math.floor(diff/3600)} ชั่วโมงที่แล้ว`;
  return `${Math.floor(diff/86400)} วันที่แล้ว`;
}

function loadPosts() {
  container.innerHTML = '';
  tempImages.forEach(img => {
    // นับ view
    img.views = (img.views || 0) + 1;

    const commentCount = (tempComments[img.id] || []).length;

    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <div class="post-header">
        <img src="/public/img/default-avatar.png" alt="avatar">
        <div class="info">
          <h3>${img.name}</h3>
          <span>${timeAgo(img.created)} • 👁️ ${img.views} views</span>
        </div>
      </div>
      <div class="post-image">
        <img src="${img.src}" alt="${img.name}">
      </div>
      <p>${img.description}</p>
      <div class="stats">
        <span>💬 ${commentCount} comments</span>
      </div>
      <div class="comment-section" id="comments-${img.id}">
        <div class="comment-list"></div>
        <form class="comment-form">
          <input type="text" name="username" placeholder="Your name" required>
          <input type="text" name="content" placeholder="Write a comment..." required>
          <button type="submit">Post</button>
        </form>
      </div>
    `;
    container.appendChild(div);

    loadComments(img.id);

    const form = div.querySelector('.comment-form');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const username = form.username.value;
      const content = form.content.value;
      if (!tempComments[img.id]) tempComments[img.id] = [];
      tempComments[img.id].push({ username, content, time: Date.now() });
      localStorage.setItem("tempComments", JSON.stringify(tempComments));
      form.reset();
      loadComments(img.id);
      loadPosts(); // refresh count
    });
  });

  localStorage.setItem("tempImages", JSON.stringify(tempImages));
}

function loadComments(imageId) {
  const list = document.querySelector(`#comments-${imageId} .comment-list`);
  list.innerHTML = '';
  (tempComments[imageId] || []).forEach(c => {
    const div = document.createElement('div');
    div.className = 'comment';
    div.innerHTML = `<strong>${c.username}</strong> ${c.content}`;
    list.appendChild(div);
  });
}

loadPosts();
