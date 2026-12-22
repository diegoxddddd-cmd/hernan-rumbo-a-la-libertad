# Web oficial — Rumbo a la Libertad (Hernán Quispe Supo)

Sitio en HTML, CSS y JS, sin frameworks. Para el formulario de pedidos necesita un hosting con PHP.

## Páginas
- `index.html` — portada
- `tienda.html` — catálogo con filtro por categoría (`?cat=cafes`)
- `producto.html?p=ID` — ficha de producto
- `nosotros.html` — Hernán y su equipo
- `emprende.html` — oportunidad de negocio
- `contacto.html` — tienda Sicuani y formulario de contacto
- `carrito.html` — carrito con 3 formas de pedido:
  - contra entrega;
  - DXN eWorld;
  - WhatsApp.
- `legal.html` — titular, privacidad, términos y devoluciones
- `libro-reclamaciones.html` — Libro de Reclamaciones virtual (INDECOPI)

## Dónde se edita todo
`js/data.js` contiene los datos de contacto, el código DXN, los productos, los precios, el equipo y las fotos.
Busca **POR CONFIRMAR** para ver lo que falta.

## Fotos de Hernán
Guárdalas en `img/hernan/` con estos nombres y aparecen solas en la web:

| Archivo | Dónde se ve |
|---|---|
| `hero.jpg` | portada (horizontal, mínimo 2000 px) |
| `retrato.jpg` | sección del líder y «Nosotros» (vertical 4:5) |
| `kuala-lumpur.jpg` | galería |
| `aruba.jpg` | galería |
| `campamento.jpg` | galería y cabecera de «Emprende» |
| `reconocimiento.jpg` | galería |
| `equipo.jpg` | galería |
| `centro-servicio.jpg` | página de contacto |

Las fotos del equipo van en `img/equipo/1.jpg` … `4.jpg`.

## Pedidos contra entrega y reclamos
`enviar.php` envía cada pedido o reclamo al correo de Hernán.
1. En el hosting, crea el correo `no-responder@hernanrumboalalibertad.com`.
2. Si los correos no llegan, configura SMTP (PHPMailer).
3. Sin PHP, por ejemplo al abrir la web en local, el formulario ofrece enviar el pedido por WhatsApp.

## Probar en local
```powershell
python -m http.server 8770 --directory "C:\Users\Diego\3D Objects\claude\hernan-web"
```
Luego abre http://localhost:8770
