
const API_URL='https://jsonplaceholder.typicode.com/posts';
document.addEventListener('DOMContentLoaded',fetchPosts);
//fetchPosts
async function fetchPosts(){
    try{
        const response=await fetch(API_URL);
        if(!response.ok){
            throw new Error("Error occured while fetching posts");
        }
        const posts=await response.json();   
        console.log(posts[1]);
        displayPosts(posts);
    }
    catch(error){
        console.error("Fetch Posts Error:",error);
    }
}

// //display posts
function displayPosts(posts){
    let postsList=document.getElementById("postsList");
    postsList.innerHTML='';
    posts.forEach(post => {
        const li=document.createElement('li');

        const contentWrap = document.createElement('div');
        contentWrap.className = 'post-content';

        const titleEl = document.createElement('h3');
        titleEl.textContent = post.title;
        const bodyEl = document.createElement('p');
        bodyEl.textContent = post.body;

        contentWrap.appendChild(titleEl);
        contentWrap.appendChild(bodyEl);

        const deleteButton=document.createElement('button');
        deleteButton.textContent='Delete';
        deleteButton.className='delete-btn';
        deleteButton.onclick=()=>deletePosts(post.id,li);

        li.appendChild(contentWrap);
        li.appendChild(deleteButton);
        postsList.appendChild(li);
    });
}
// //createPosts
document.getElementById('createPost').onclick = async function(){
    const title=document.getElementById('title').value;
    const content=document.getElementById('content').value;

    const newPosts={
        title,
        content,
        userId:1
    };
    try{
        const response=await fetch(API_URL,{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify(newPosts)
        }
        );
        if(!response.ok){
            throw new Error("Error while creating Posts....");
        }
        const post=await response.json();
        alert('Post created successfully!!!');
        const title=document.getElementById('title').value='';
        const content=document.getElementById('content').value='';
        fetchPosts();
    }
    catch(error){
        console.error(error);
    }
};
// //deletePosts
async function deletePosts(postId,liElement){
    try {
        const response=await fetch(`${API_URL}/${postId}`,{
            method:'DELETE'
        }
        );
        if(!response.ok){
            throw new Error("Error while Delete Posts....");
        }
        alert('Post Deleted successfully!!!');
        liElement.remove();   
    } catch (error) {
        console.error(error);
        
    }

}
