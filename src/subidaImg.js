const boton = document.querySelector('.btn-subir-img');


boton.addEventListener('click', () => {
    const inputImagen = document.getElementById('imageInput');
    const tituloInput = document.getElementById('titulo');
    const publicarBtn = document.getElementById('btn-publicar');

    inputImagen.removeAttribute('hidden');
    tituloInput.removeAttribute('hidden');
    publicarBtn.removeAttribute('hidden');
    
});