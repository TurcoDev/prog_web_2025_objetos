
const persona1 = {
  nombre: 'Luis',
  edad: 35,
  altura: 1.85,
  saludo: function () {
    console.log(`Hola soy ${this.nombre}`);
  }
}

console.log(persona1.nombre);
persona1.nombre = 'Federico'
persona1.saludo();

console.log(persona1);

const persona2 = {
  nombre: 'Ramiro',
  edad: 18,
  altura: 1.8,
  saludo: function () {
    console.log(`Que haces como anda soy ${this.nombre}`);
  }
}

const persona3 = {
  nombre: 'Pablo',
  edad: 36,
  altura: 1.75,
  casado: true,
  hijo: { nombre: 'Ramiro', edad: 18, altura: 1.8 },
  deportes: ['tenis', 'futbol', 'paddle'],

  saludo: function () {
    console.log(`Como estais mi nombre es ${this.nombre}`)
  },
}

const personas = [persona1, persona2, persona3];

console.log(personas);

for (let index = 0; index < personas.length; index++) {
  if (personas[index].edad > 20) {
    console.log(personas[index].nombre);
  }
}

const producto1 = {
  nombre: 'teclado',
  precio: 100,
  stock: 50,
  imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfqkLVQB0ARK8oi9YI9O71eQHEOwbVyEWGFA&s',
  categoria: 'informática',
  descripcion: 'Descripción del teclado',
}

const producto2 = {
  nombre: 'monitor',
  precio: 200,
  stock: 30,
  imagen: 'https://images.philips.com/is/image/philipsconsumer/17cee3405b514a1e894ab01201271f79?wid=700&hei=700&$pnglarge$',
  categoria: 'informática',
  descripcion: 'Descripción del monitor',
}
const producto3 = {
  nombre: 'impresora',
  precio: 150,
  stock: 20,
  categoria: 'informática',
  imagen: 'https://m.media-amazon.com/images/I/71bGaru+R7L.jpg',
  descripcion: 'Descripción de la impresora',
}

const productos = [producto1, producto2, producto3];

function mostrarProductos() {
  const contenedor = document.getElementById('productos');
  contenedor.innerHTML = '';

  for (let index = 0; index < productos.length; index++) {
    contenedor.innerHTML += `<div class="estilo-producto">
      <h2>${productos[index].nombre}</h2>
      <p>Precio: $${productos[index].precio}</p>
      <p>Categoría: ${productos[index].categoria}</p>
      <img src="${productos[index].imagen}" alt="${productos[index].nombre}" width="100">
      <p>Descripción: ${productos[index].descripcion}</p>
    </div>`;
  }
}