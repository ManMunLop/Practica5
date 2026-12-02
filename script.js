const a1 = new atleta(1234, "Juan Lopez", "Senior", "100 metros", 25, 12);
const a2 = new atleta(1235, "Xia Huan", "Master", "400 metros", 50, 110);
const a3 = new atleta(1236, "Eusebio Pittirri", "Sub-20", "Maraton", 21, 8693);
const a4 = new atleta(1237, "Ester Garcia", "Sub-18", "1500 metros", 18, 347);
const a5 = new atleta(1238, "Alexander Pérez", "Sub-16", "100 metros", 12, 40);


const atletas = [a1, a2, a3, a4, a5];


function imprimirTabla(atletas) {
    const cuerpo = document.getElementById("cuerpo-tabla-atletas");
    eliminarTabla();
    for (let atleta of atletas) {

        const tr = document.createElement("tr")
        cuerpo.appendChild(tr);

        for (const dato of Object.values(atleta)) {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        }
    }
}


function eliminarTabla() {
    const cuerpo = document.getElementById("cuerpo-tabla-atletas");
    cuerpo.textContent = "";
}

imprimirTabla(atletas);


function filtrar_atletas(){
    const categoria = document.getElementById("input-busqueda").value;
    const filtro = atletas.filter(atleta => atleta.categoria.trim().toUpperCase().includes(categoria.toUpperCase()));
    imprimirTabla(filtro);
    if(filtro.length == 0){
        const cuerpo_tabla = document.getElementById("cuerpo-tabla-coches");
        const span = document.createElement("span");
        span.classList.add("mensaje-vacio");
        span.textContent = "No hay datos";
        cuerpo_tabla.appendChild(span);
    }
}

function mostrar_atletas(){
    imprimirTabla(atletas); 
}

function mostrarEstadisticas(){
    let edades = [];
    edades.push(atletas.slice().sort((c1, c2) => c2.edad - c1.edad)[0]);
    
    edades.push(atletas.slice().sort((c1, c2) => c1.edad - c2.edad)[0]);
    
    let totalPrecios = atletas.map(atleta => atleta.edad).reduce((edad,acum)=>acum+edad);
    let mensaje = `La edad media de los atletas es:  ${totalPrecios/atletas.length}`;

    let msg_estadisticas = document.getElementById("msg-estadisticas");
    msg_estadisticas.textContent = mensaje;
    imprimirTabla(edades) 
}

function inscribir_atleta(){
    let dorsalN = parseInt(window.prompt("Introduce el dorsal: "));
    let nombre = window.prompt("Introduce el nombre: ");
    let categoria = window.prompt("Introduce la categoria ");
    let especialidad = window.prompt("Introduce la especialidad: ");
    let edad = parseInt(window.prompt("Introduce la edad: "));
    let mejorMarca = parseFloat(window.prompt("Introduce la marca personal: "));

    if(atletas.filter(atleta => atleta.dorsal === dorsalN)){
        alert("Ya hay un participante con dicho dorsal")
    }else{
        let atletaNuevo = new atleta(dorsalN, nombre, categoria, especialidad, edad, mejorMarca);
        atletas.push(atletaNuevo);
        imprimirTabla(atletas);
    }
}

function darDeBaja(){
    let dorsal = parseInt(prompt("Introduce el dorsal del atleta que quieres dar de baja: "))
    let posEliminar = atletas.findIndex(atleta => atleta.dorsal == dorsal);
    atletas.splice(posEliminar, 1);
    imprimirTabla(atletas);
}