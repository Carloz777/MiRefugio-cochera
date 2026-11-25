const imagenesLocales = {
  "Coca Cola lata 354ml": "coca-cola.png",
  "Agua Mineral Natural 500 ml": "Agua- 500ml.png",
  "Pepsi Black 354ml": "pepsi - Black.png",
  "Bizcocho 9 de oro": "9 de oro.png",
  "Ramen Korean": "Ramean.png",
  "Guarraziani de 2 litros": "Agua 2 litros.png",
  "Papas fritas": "papas quento.png",
  "Cerveza Imperial GOLDEN": "cerveza Golden.png",
  "Gaseosa Pepsi 2 litros": "pepsi 2 Litrod.png",
  "Cerveza Stella Artois-473cc": "Cerveza Stella.png",
  "Agua Tónica 269ml": "paso de los toros.png",
  // Agregamos las nuevas por si las dudas:
  "Galletitas Rex 125 g": "Galletas Rex 125.png",
  "Lay's clásicas 40 g": "Lays 40 gr.png",
  "Cerveza Quilmes 340 ml": "Quilmes 340 cc.png"
};


function imagenProducto(img, nombre, url) {
 const fallback = imagenesLocales[nombre] ? 'imagenes/'+imagenesLocales[nombre] : 'imagenes/producto-generico.svg';
 let src = String(url || '').trim();
 if (!/^https:\/\//i.test(src) && !/^imagenes\//i.test(src)) src = fallback;
 img.referrerPolicy = 'no-referrer';
 img.onerror = () => { img.onerror = () => { img.onerror=null; img.src='imagenes/producto-generico.svg'; }; img.src=fallback; };
 img.src=src;
}
