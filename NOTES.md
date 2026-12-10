Cosas para continuar mañana:
# Notas del proyecto

## Roles
(quién usa el sistema y qué puede hacer cada uno)
el sistema lo van a usar personas que quieran comprar online. es un ecommerce, general para compra y venta como Mercado Libre. basicamente es un mercado libre lo que quiero hacer. 

Definamos al cliente: Fundamental: el cliente debe poder comprar, vender, loguearse con email y contraseña, agregar a un carrito
Opcional: guardar publicaciones, recibir notificaciones, cancelar pedidos, etc. 

Opcional: el usuario administrador tiene que poder acceder a los usuarios existentes para administrarlos, borrarlos, ver metricas, aca tengo dudas de si poner un usuario admin o sacar metricas desde una consulta a una api que se encargue de recopilar datos de la performance de la pagina web. 

## Entidades
(qué cosas existen y qué datos mínimos tiene cada una? pensandolo en terminos de bases de datos)
- Productos
- Usuario
- Carrito
- Pedido (tanto para compra y venta, abarca ambos que se relacionan en uno al final)

Relaciones:
- Productos se relaciona con usuarios, porque cada usuario va a poder crear publicaciones de nuevos productos, agregar al carrito productos existentes, eliminar productos propios, editar productos propios. A la vez los productos estan relacionados con los carritos, y las compras y ventas.

- Usuario 

- Comprados y vendidos deben estar relacionados al usuario, y los productos.

## Reglas de negocio
(al menos 5 cosas que el sistema nunca debería permitir)
El sistema no debe permitir lo siguiente:
- comprar sin pagar
- comprar sin loguearse 
- comprar sin tener cuenta existente
- ningun usuario puede eliminar, editar ni publicar productos de otro. es decir, no puede acceder a productos de otro usuario. solo comprarlo o añadirlo a su carrito. 
- Un usuario no puede seguir intentando loguearse luego de 5 intentos por 5 minutos. 
- un usuario no puede comprar un producto si no hay stock.
- Un usuario no puede cancelar la compra si el producto ya fue despachado.

## Casos de Uso

# Caso de uso para Login
El usuario va a encontrarse con un campo de email, un campo de contraseña, un campo de loguearse con Google y uno de olvide mi contraseña y un boton para enviar el formulario.

Caso de uso correcto: 
El usuario introduce el email, la contraseña y presiona el boton para iniciar sesion y se loguea correctamente y le redirige al menu principal de la web.

Caso de uso alternativo #1 (el usuario se olvido la contraseña):
El usuario presiona olvide la contraseña, es redirigido a una pagina donde debe ingresar su email en donde le llegara un codigo de recuperacion de contraseña. el usuario debe presionar el boton enviar. al usuario le llega un mail con un codigo, o un numero el cual debe ingresar en la nueva pagina. el usuario es redirigido a una nueva pagina en donde hay un campo para ingresar el codigo enviado al mail. el usuario ingresa el codigo, y es correcto. es redirigido a una nueva pagina en donde debe ingresar su nueva contraseña dos veces repetidas para validar. el usuario ingresa dos veces la misma contraseña y debe presionar el boton continuar. es redirigido a una pagina que avisa que su contraseña fue reestablecida correctamente. y presiona un boton que dice volver al login inicial. fin del caso alternativo en donde el usuario quiere recuperar contraseña.

Caso alternativo #2 (el usuario ingresa mal la contraseña o mail varias veces)
El usuario tendra un numero de intentos para iniciar sesión correctamente. Si supera las 5 veces de intento de inicio de sesión, el usuario quedará bloqueado para loguearse durante 5 minutos. fin del caso alternativo #2.

# Caso de uso para Compra de producto
El usuario tendra a la vista muchos productos que podra comprar, al hacer click en alguno, sera redirigido a una pagina donde se mostrara solo ese producto seleccionado. en esa pagina, se vera el precio, fotos, detalles, un boton de comprar, un boton de agregar al carrito, comentarios de preguntas hechas por otras personas, reputación del vendedor y un corazon para indicar que se guarde el producto en favoritos.

Caso de uso correcto para la Compra:
El usuario hace click en un producto, es redirigido a una pagina solo del producto. hace click en comprar, se verifica que el usuario tiene la sesión iniciada. se despliega un menu con las opciones de compra (tarjeta de debito, crédito). el usuario presiona debito, elije el lugar en donde va a recibir el producto y presiona el boton comprar. El usuario es redirigido a una pestaña final de compra donde se detalla lo que va a comprar, el monto a gastar, y el lugar elegido para recibir el producto y el tiempo estimado de llegada. El usuario presiona finalizar compra y le aparece un popup donde se muestra "Comprando" y una transición de una animación que se veas cargando, hasta que se realice la compra. El usuario ve finalmente un aviso de "Su compra ha sido realizada con éxito!" y automaticamente le llega un mail de compra donde se detalla lo que compro y detalles necesarios. fin de caso de uso para la compra.  

## Para continuar mañana
En el diagrama

Sigue una línea de más. Sale del borde de usuario (a la altura de estaActivo) y llega a direccion_envio. Es la que quedó de cuando conectaste las direcciones. Borrala.
cantidad_productos en Carrito sobra. Es el contador que se calcula a partir de los ítems.
Faltan dos líneas hacia Producto. Los ítems de Carrito y de Pedido apuntan a un producto, pero hoy producto no está conectado con ninguna de las dos cajas. Agregá una línea de carrito a producto rotulada items.producto y otra de pedido a producto con el mismo rótulo.
Cardinalidad de Usuario con Pedido y Producto. Las puntas que usaste son "uno o muchos" (pata de gallo con una raya). Un usuario nuevo tiene cero pedidos y cero productos, así que corresponde "cero o muchos" (pata de gallo con un círculo, ERzeroToMany en draw.io).

Nombres, si querés pulir

Unificá el estilo: estaActivo pasa a esta_activo, Mail a email, y Nombre y Apellido se separa en nombre y apellido.
estado_actual (Producto) y estado_pedido (Pedido) pueden llamarse los dos estado.
En ItemPedido, precio puede ser precio_unitario, para que se note que es el precio congelado.
Pedido necesita una fecha_creacion: es la fecha de la compra.

En NOTES.md (sigue como estaba antes de modelar):

Reemplazá la sección "Relaciones", que todavía tiene un - Usuario vacío y la línea de "Comprados y vendidos".
Sumá a "Reglas de negocio" las que fuimos agregando: precio mayor a 0, stock no negativo, no comprar el propio producto, solo el dueño ve su carrito, transiciones de estado del pedido, etc.
Agregá una sección "Decisiones" con una línea por cada una: pago simulado, borrado lógico, un pedido por vendedor, ítems embebidos, dirección solo dentro del pedido.
Mostrá el diagrama. Tu PNG se llama diagrama_Entidad_Relacion.drawio.png, así que la línea es:
