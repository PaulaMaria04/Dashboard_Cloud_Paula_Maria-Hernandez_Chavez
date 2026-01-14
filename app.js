const baseDeDatosCloud = [
    { nombre: "Amazon EC2", tipo: "IaaS", estado: "Activo", costo: 35.00 },
    { nombre: "Google Drive Enterprise", tipo: "SaaS", estado: "Activo", costo: 12.50 },
    { nombre: "Heroku App Server", tipo: "PaaS", estado: "Inactivo", costo: 0.00 },
    { nombre: "Azure Virtual Machines", tipo: "IaaS", estado: "Activo", costo: 40.00 }
];

//Funcion flecha para cargar y mostrar los servicios
const cargarServicios = () => {
    // Seleccionamos el contenedor donde se insertara
    const contenedor = document.getElementById("contenedor-servicios");
    
    // Limpiamos el contenido actual para evitar algun duplicado
    contenedor.innerHTML = "";

    // Recorremos el arreglo usando forEach
    baseDeDatosCloud.forEach(servicio => {
        //Reto Logico
        //Decimoa si la clase CSS debe esta activo o inactivo
        let estadoActual = "";
        if (servicio.estado === "Activo") {
            estadoActual = "activo";
        } else {
            estadoActual = "inactivo";
        }
        //Se crea la estructura de la tarjeta usando Template Strings
        const tarjeta = `
            <div class="card">
                <h3>${servicio.nombre}</h3>
                <p class="tipo">Categoría: ${servicio.tipo}</p>
                <p>Estado: <span class="${estadoActual}">${servicio.estado}</span></p>
                <p>Costo mensual: $${servicio.costo.toFixed(2)}</p>
            </div>
        `;
        // Inyectamos la tarjeta en el contenedor
        contenedor.innerHTML += tarjeta;
    });
};