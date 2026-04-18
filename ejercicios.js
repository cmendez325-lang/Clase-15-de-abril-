// 1. Definimos el "molde" (Clase)
class Usuario {
    constructor(nombre, edad, email, activo) {
        this.nombre = nombre;
        this.edad = edad;
        this.email = email;
        this.activo = activo;
    }

    // Método de presentación
    presentarse() {
        return `Hola, soy ${this.nombre} y tengo ${this.edad} años`;
    }

    // Método para verificar mayoría de edad
    esMayorDeEdad() {
        return this.edad >= 18; 
    } 
} 

// 2. Creamos la instancia del objeto
let miUsuario = new Usuario("Juan", 25, "juan@ejemplo.com", true);

// --- PRUEBAS INICIALES ---
console.log(miUsuario.presentarse()); 
console.log("¿Es mayor de edad?:", miUsuario.esMayorDeEdad()); 

// 3. Modificar datos (Cambiar edad)
miUsuario.edad = 30;

// 4. Agregar propiedad 'pais'
miUsuario.pais = "Argentina";

// --- VERIFICACIÓN FINAL ---
console.log("Datos actualizados:");
console.log("Nueva edad:", miUsuario.edad);
console.log("País agregado:", miUsuario.pais);
console.log(miUsuario.presentarse());