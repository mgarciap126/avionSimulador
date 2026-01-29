class Panel {
    constructor(divContenedor, avion) {
        this.contenedor = divContenedor; 
        this.avion = avion;              
        
        // 1. Inicializamos la estructura visual
        this.crearEstructura();
        
        // 2. Generamos los botones
        this.crearBotones();

        // 3. Mostramos el estado inicial
        this.actualizarInterfaz("Sistema iniciado. Esperando órdenes.");
    }

    // Estructura del panel inferior
    crearEstructura() {
        this.dashboard = document.createElement("div");
        this.dashboard.className = "dashboard";

        this.infoPantalla = document.createElement("div");
        this.infoPantalla.className = "info-pantalla";
        this.dashboard.appendChild(this.infoPantalla);

        this.botonera = document.createElement("div");
        this.botonera.className = "botonera";
        this.dashboard.appendChild(this.botonera);

        this.contenedor.appendChild(this.dashboard);
    }

    // Generación de botones
    crearBotones() {
        const acciones = [
            { texto: "Arrancar", metodo: () => this.avion.arrancar(), tipo: "btn-verde" },
            { texto: "Apagar", metodo: () => this.avion.apagar(), tipo: "btn-rojo" },
            { texto: "Reset", metodo: () => this.avion.reset(), tipo: "btn-rojo" },
            { texto: "Acelerar", metodo: () => this.avion.acelerar(50), tipo: "btn-azul" },
            { texto: "Frenar", metodo: () => this.avion.frenar(50), tipo: "btn-azul" },
            { texto: "Ascender", metodo: () => this.avion.ascender(50), tipo: "btn-azul" },
            { texto: "Descender", metodo: () => this.avion.descender(50), tipo: "btn-azul" },
            { texto: "Despegar", metodo: () => this.avion.despegar(), tipo: "" },
            { texto: "Crucero", metodo: () => this.avion.crucero(), tipo: "" },
            { texto: "Aterrizar", metodo: () => this.avion.aterrizar(), tipo: "" }
        ];

        acciones.forEach(accion => {
            const btn = document.createElement("button");
            btn.innerText = accion.texto;
            if(accion.tipo) btn.classList.add(accion.tipo);
            
            btn.onclick = () => {
                const mensaje = accion.metodo(); 
                this.actualizarInterfaz(mensaje); 
            };

            this.botonera.appendChild(btn);
        });
    }

    obtenerNombreEstado(num) {
        switch(num) {
            case 0: return "APAGADO";
            case 1: return "EN TIERRA";
            case 2: return "ASCENSO";
            case 3: return "CRUCERO";
            case 4: return "ATERRIZANDO";
            case -1: return "ESTRELLADO";
            default: return "DESCONOCIDO";
        }
    }

    // --- AQUÍ ESTÁ EL CAMBIO DE LAS RUTAS ---
    actualizarInterfaz(mensaje) {
        // A. TEXTO
        this.infoPantalla.innerHTML = `
            <div class="mensaje-log">> ${mensaje}</div>
            <div>ESTADO: ${this.obtenerNombreEstado(this.avion.estado)}</div>
            <div>VELOCIDAD: ${this.avion.velocidad} km/h</div>
            <div>ALTITUD: ${this.avion.altitud} m</div>
        `;

        // B. FONDO (Mapeo exacto de tus nombres de archivo)
        let nombreArchivo = "";
        
        // Selección de imagen según el estado exacto
        if (this.avion.estado === -1) {
            nombreArchivo = "crash.jpg";
        } 
        else if (this.avion.estado === 0 || this.avion.estado === 1) {
            // Estado 0 (Apagado) y 1 (Tierra) usan la misma imagen
            nombreArchivo = "tierra.png";
        } 
        else if (this.avion.estado === 2) {
            nombreArchivo = "ascenso.jpg";
        } 
        else if (this.avion.estado === 3) {
            nombreArchivo = "estado3.jpg";
        } 
        else if (this.avion.estado === 4) {
            nombreArchivo = "aterrizando.png";
        }

        // Aplicamos la ruta: carpeta img + nombre del archivo
        // IMPORTANTE: Asegúrate de que la carpeta se llama "img" (en minúsculas)
        this.contenedor.style.backgroundImage = `url('img/${nombreArchivo}')`;
    }
}