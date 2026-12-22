import { getAllPhotos } from "../services/photos.service.js";

export async function loadPhotos () {
    const tbody = document.getElementById('tbody');
    const posts = await getAllPhotos();

    posts.forEach(photo => {
        tbody.innerHTML += `
        <tr>
            <td>${photo.id}</td>
            <td>${photo.title}</td>
            <td><img src="${photo.url}" style="max-width: 150px"></td>
            <td><img src="${photo.thumbnailUrl}" style="max-width: 150px"></td>
        </tr>
        `
        
    });
};