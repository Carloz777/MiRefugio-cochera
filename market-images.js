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
    const generica = 'imagenes/producto-generico.svg';
    const local = imagenesLocales[nombre]
        ? 'imagenes/' + imagenesLocales[nombre]
        : generica;

    const src = String(url || '').trim();
    const candidatos = [];

    if (/^https:\/\//i.test(src)) {
        try {
            const u = new URL(src);

            if (/^(www\.|i\.)?imgur\.com$/i.test(u.hostname)) {
                const m = u.pathname.match(
                    /^\/([a-zA-Z0-9]+)(?:\.(png|jpg|jpeg|webp|gif))?\/?$/i
                );

                if (m) {
                    const base = 'https://i.imgur.com/' + m[1];

                    if (m[2]) candidatos.push(base + '.' + m[2]);

                    candidatos.push(
                        base + '.png',
                        base + '.jpg',
                        base + '.jpeg',
                        base + '.webp',
                        base + '.gif',
                        base
                    );
                } else {
                    candidatos.push(src);
                }
            } else {
                candidatos.push(src);
            }
        } catch {
            candidatos.push(src);
        }
    } else if (/^imagenes\//i.test(src)) {
        candidatos.push(src);
    }

    candidatos.push(local, generica);

    const opciones = [...new Set(candidatos)];
    let indice = 0;

    img.referrerPolicy = 'no-referrer';

    img.onerror = function () {
        indice++;
        if (indice < opciones.length) {
            img.src = opciones[indice];
        } else {
            img.onerror = null;
        }
    };

    img.src = opciones[0];
}
