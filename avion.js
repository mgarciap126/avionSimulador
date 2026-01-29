class Avion{
    constructor(marca, modelo) {
        this.marca=marca;
        this.modelo=modelo;
        this.velocidad=0;
        this.altitud=0;
        this.estado=0;
        // 0: Apagado, 1: En Tierra, 2: Ascenso, 3: Crucero, 4: Aterrizando, -1: Estrellado
    }
    
    //arrancar(): si el estado es 0 lo pone a 1
    arrancar(){
        if (this.estado === 0) {
            this.estado = 1;
            return "Motor arrancado. Listo en pista.";
        } else {
            return "El avión ya está en marcha o inutilizado.";
        }
    }
    //apagar(): si el estado es 1 lo pone a 0
    apagar(){
        if (this.estado === 1 && this.velocidad === 0) {
            this.estado = 0;
            return "Motor apagado. Hasta la próxima.";
        } else {
            return "No se puede apagar (debes estar quieto en tierra).";
        }
    }

    //acelerar(valor): aumenta la velocidad en valor si el estado es 2 o 3
    acelerar(valor){
        if (this.estado > 0) {
            // El avión está encendido y operativo
            if (this.velocidad + valor <= 1000) {
                this.velocidad += valor;
                return `Acelerando a ${this.velocidad} km/h`;
            } else {
                this.velocidad = 1000;
                return "Velocidad máxima (1000 km/h) alcanzada.";
            }
        } else {
            // Estado 0 (apagado) o -1 (estrellado)
            return "El avión no responde (enciéndelo o resetéalo).";
        }
    }

    //frenar(valor): disminuye la velocidad en valorsi el estado es 2 o 3
    frenar(valor){
        if (this.estado > 0) {
            // 1. Calculamos la nueva velocidad
            if (this.velocidad - valor >= 0) {
                this.velocidad -= valor;
            } else {
                this.velocidad = 0;
            }

            // 2. COMPROBACIÓN CRÍTICA: Velocidad 0 en el aire = CAÍDA
            if (this.velocidad === 0 && this.altitud > 0) {
                // Aquí está la clave: llamamos a descender(100).
                // El método descender() ya tiene dentro el IF que comprueba
                // si la altitud llega a 0 y te cambia el estado a -1 (Estrellado).
                return "¡ALERTA DE PÉRDIDA (STALL)! " + this.descender(100);
            } 
            
            // 3. Si no estamos cayendo, es un frenado normal
            if (this.velocidad === 0) {
                return "Avión detenido por completo.";
            } else {
                return `Frenando a ${this.velocidad} km/h`;
            }

        } else {
            return "El avión no responde.";
        }
    }

    //despegar(): si el estado es 1 y la velocidad es mayor a 200 pone el estado a 2 y la altitud a 1000
    despegar(){
        if (this.estado === 1 && this.velocidad >= 100) {
            this.estado = 2;
            this.altitud = 100; 
            return "¡Despegue iniciado! Subiendo tren de aterrizaje.";
        } else if (this.estado === 1 && this.velocidad < 100) {
            return "Velocidad insuficiente (necesitas 100km/h).";
        } else {
            return "No puedes iniciar despegue ahora.";
        }
    }

    //ascender(valor): aumenta la altitud en valor si el estado es 2 o 3
    ascender(valor){
        // Funciona en Tierra (1) y Aire (2,3,4)
        if (this.estado >= 1) {
            
            // RESTRICCIÓN DE DESPEGUE:
            // Si intentas subir desde el suelo (1) sin velocidad suficiente...
            if (this.estado === 1 && this.velocidad < 100) {
                return "Velocidad insuficiente para elevarte (Min 100km/h).";
            }

            // Sumar Altitud
            if (this.altitud + valor <= 1000) {
                this.altitud += valor;
                return `Ascendiendo a ${this.altitud} m`;
            } else {
                return "Techo de vuelo (1000 m) alcanzado.";
            }

        } else {
            return "El avión no responde.";
        }
    }
    
    //descender(valor): disminuye la altitud en valor si el estado es 3 o 4
    descender(valor){
        if (this.estado >= 1) {
            if (this.altitud === 0) {
                return "Ya estás en el suelo.";
            }
            this.altitud -= valor;
            if (this.altitud <= 0) {
                this.altitud = 0;
                
                if (this.estado === 4) {
                    // Aterrizaje OK
                    this.estado = 1; 
                    this.velocidad = 0;
                    return "¡TOCANDO TIERRA! Aterrizaje exitoso.";
                } else if (this.estado === 1) {
                    // En tierra bajaste el morro -> OK
                    return "Morro bajado. De vuelta a ras de pista.";
                } else {
                    // Choque
                    this.estado = -1;
                    this.velocidad = 0;
                    return "¡CRASH! El avión se ha estrellado contra el suelo.";
                }
            } else {
                return `Descendiendo a ${this.altitud} m`;
            }

        } else {
            // Estado 0 o -1
            return "El avión no responde (está apagado o roto).";
        }
    }
    //aterrizar(): si el estado es 3 y la altitud es menor a 1000 pone el estado a 4 y la altitud a 0
    aterrizar(){
        if (this.estado === 2 || this.estado === 3) {
            this.estado = 4;
            return "Preparando aterrizaje. Bajando tren y flaps.";
        } else {
            return "No puedes iniciar secuencia de aterrizaje.";
        }
    }

    //crucero(): si el estado es 2 pone el estado a 3
    crucero(){
        if (this.estado === 2) {
            this.estado = 3;
            return "Modo crucero activado. Vuelo estable.";
        } else {
            return "No puedes poner modo crucero ahora.";
        }
    }

    //resetear(): pone la velocidad y altitud a 0 y el estado a 0
    reset(){
        this.velocidad=0;
        this.altitud=0;
        this.estado=0;
        return "Simulación reseteada. Avión en hangar, listo para arrancar.";
    }
}

//* monomotor: tiene una propiedad número de motores (1)

class Monomotor extends Avion{
    
    constructor(marca, modelo){
        super(marca, modelo);
        this.numMotor=1;
    }
}

//* bimotor: tiene una propiedad numero de motores (2)
class Bimotor extends Avion{
    constructor(marca, modelo){
        super(marca, modelo);
        this.numMotor=2;
    }
}