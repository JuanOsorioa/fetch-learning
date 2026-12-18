import {getAllUsers} from '../services/user.service.js'

export async function loadUsers() {
    const tbody = document.getElementById('tbody');
    const usuarios = await getAllUsers();

    usuarios.forEach(user => {
        tbody.innerHTML += `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.address.city}</td>
            <td>ACCIONES</td>
        </tr>
        `;
    });
}