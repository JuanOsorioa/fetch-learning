import { getAllPosts } from "../services/posts.service.js";

export async function loadPosts () {
    const tbody = document.getElementById('tbody');
    const posts = await getAllPosts();

    posts.forEach(post => {
        tbody.innerHTML += `
        <tr>
            <td>${post.userId}</td>
            <td>${post.title}</td>
            <td>${post.body}</td>
        </tr>
        `
        
    });



    }
