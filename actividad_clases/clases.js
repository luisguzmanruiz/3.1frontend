
class Producto {

    constructor(nombre, precio, categoria){
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

   
    mostrarDetalle(){
        return "Producto: " + this.nombre +
               " | Precio: $" + this.precio +
               " | Categoría: " + this.categoria;
    }

}


document.getElementById("mostrarProducto").addEventListener("click", function(){

    const producto1 = new Producto("Laptop", 15000, "Electrónica");


    document.getElementById("resultado").textContent = producto1.mostrarDetalle();

});