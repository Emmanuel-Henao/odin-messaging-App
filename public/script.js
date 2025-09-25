// Mi App woh(public/script.js)
let mostrar_ocultar = 0;
function mostrarBarra(){
    const barra = document.querySelector('.Usuarios');
    if (mostrar_ocultar == 0){
        barra.style.display= 'block';
        mostrar_ocultar = 1;
    } else {
        barra.style.display= 'none';
        mostrar_ocultar = 0;
    }
}

async function elementosAlCargar(){
    const res_usuario   = await fetch('/api/usuarios');
    const data_usuarios = await res_usuario.json();

    let parrafo_usuario = document.querySelector('.Usuarios');

        data_usuarios.forEach(user => {
        let div = document.createElement('div');
        let p   = document.createElement('p')
        let img = document.createElement('img');
        if(!user.avatar){
            img.src = '/img/avatar_predeterminado.avif';
        } else {
            img.src = user.avatar;
        }
        
            p.textContent= user.nombre;
            div.appendChild(p);
            div.appendChild(img);
            parrafo_usuario.appendChild(div);
        });

    const res_contenido  = await fetch('/api/contenido');
    const data_contenido = await res_contenido.json();

    let salida = document.querySelector('.salida');
    
        data_contenido.forEach(user => {
            let div_padre = document.createElement('div');
            let p_contenido       = document.createElement('p');
            let div_hijo  = document.createElement('div');

            div_padre.classList.add('campo_salida');
            div_hijo.classList.add('campo_usuario');
            p_contenido.textContent        = user.contenido;
            div_hijo.textContent = user.enviado_por;

            div_padre.appendChild(p_contenido)
            div_padre.appendChild(div_hijo)
            salida.appendChild(div_padre)
        })
}

function enlace_editar(){
    const url = '/editar';
    window.open(url, '_self');
}

function actualizar_avatar(elemento){
    const src = elemento.src;

    fetch('/actualizar-imagen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imagen: src})
    })
    .then(res => res.json())
    .then(data => {
        if(data.success){
            window.location.href = data.redirect;
        }
    })
    .catch(err => console.error(`Error: ${err}`))
}