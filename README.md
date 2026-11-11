# UnaHur - Red Anti-Social - 2026 - C2 - TP2 (MongoDB)

Se solicita el modelado y desarrollo del backend de una red social llamada **“UnaHur Anti-Social Net”**, inspirada en plataformas populares donde los usuarios publican contenido y reciben comentarios sobre él.

![Imagen](./assets/ANTI-SOCIALNET.jpeg)

# Continuidad con el TP1

Este trabajo es la **segunda etapa** del mismo producto. En el TP1 construyeron la API sobre una base de datos relacional con Sequelize. Ahora los sponsors decidieron **migrar la persistencia a MongoDB**, una base de datos **documental**.

- El **dominio es el mismo**: mismas entidades, mismas reglas de negocio y mismos requerimientos funcionales.
- Pueden (y se recomienda) **partir del código de su TP1**. Lo que cambia es la capa de persistencia y todo lo que dependa de ella.
- La API debería **mantener el mismo contrato** que en el TP1 (rutas, cuerpos de request y formato de respuestas), de modo que quien la consume no note el cambio. Si algo tiene que cambiar (por ejemplo, el formato de los identificadores), documéntenlo en el README y en el Swagger.

# Contexto del Proyecto

Los requerimientos del **MVP (Producto Mínimo Viable)** siguen siendo los mismos. Lo que sigue es lo que pidieron los sponsors: **cómo resolverlo es decisión del equipo**.

- Un usuario registrado puede hacer publicaciones. Toda publicación tiene **obligatoriamente una descripción** y, opcionalmente, **una o más imágenes**. Las imágenes se pueden agregar o quitar después de publicado el post.
- Las publicaciones pueden recibir **comentarios** de otros usuarios.
- Las publicaciones pueden tener **etiquetas (tags)**, y una misma etiqueta puede aparecer en muchas publicaciones.
- Los **comentarios con más de X meses de antigüedad no deben mostrarse** al consultar un post. X tiene que ser configurable sin tocar el código. Si un comentario está visible o no **no se guarda en la base**: se calcula a partir de su fecha (por ejemplo, con un **virtual** de Mongoose o filtrando en la consulta).

# Entidades

Los sponsors usan estos nombres para hablar del dominio. Respetenlos en el modelo:

- **User**: usuario registrado. Se identifica por su `nickName`, que no se puede repetir.
- **Post**: publicación que hace un usuario en una fecha determinada.
- **Post_Images**: imágenes asociadas a un post. Para el MVP alcanza con guardar la **URL** de la imagen.
- **Comment**: comentario de un usuario sobre un post, hecho en una fecha determinada.
- **Tag**: etiqueta que se le puede asignar a un post.

Los atributos, las relaciones y las restricciones las definen ustedes a partir de los requerimientos. Tienen que poder justificar cada decisión.

# Modelado documental

Este es el cambio central respecto del TP1. En una base documental no hay tablas intermedias ni claves foráneas: cada relación se resuelve **embebiendo** documentos o **referenciándolos** por su `_id`. Queda a su criterio qué estrategia usar en cada caso, pero tienen que **justificarla** en el README (cómo se consulta, cómo crece, qué pasa al modificar o borrar).

Algunas preguntas que deberían poder responder:

- ¿Las imágenes de un post conviene embeberlas en el post o guardarlas en su propia colección?
- ¿Y los comentarios? Tengan en cuenta que un post puede acumular muchos y que hay que filtrarlos por fecha.
- ¿Cómo representan la relación muchos a muchos entre Post y Tag?
- Al borrar un post o un usuario, ¿qué pasa con sus comentarios, imágenes y etiquetas?

### Ejemplo de relación referenciada

![referenciadas](./assets/Referenciada.png)

# Stack obligatorio

- **Node.js** con **Express**.
- Base de datos **MongoDB**, accedida **exclusivamente con Mongoose** (schemas y modelos). No se acepta persistencia en memoria o en archivos.
- Validación de los datos de entrada con **Joi**, aplicada a través de **middlewares** de Express.

# Qué se espera

- Un **diagrama del modelo documental** que muestre las colecciones, sus campos, qué está embebido y qué está referenciado (equivalente al DER del TP1).
- Una **API REST** que permita operar sobre todas las entidades y sobre las relaciones entre ellas (por ejemplo: agregar o quitar imágenes de un post, asociar etiquetas a una publicación).
- **Validaciones** que garanticen la integridad de los datos:
  - Que no entren datos inválidos (schemas de Joi en middlewares).
  - Que las relaciones sean consistentes. MongoDB **no controla la integridad referencial**, así que es responsabilidad de la aplicación: por ejemplo, no comentar un post que no existe ni asociar un tag inexistente. Esto incluye responder bien ante un `id` con formato inválido.
  - Que el `nickName` sea único (índice único en el schema).
  - Ante un error, la API tiene que responder con un código HTTP adecuado y un mensaje claro.
- **Controladores con una única responsabilidad**: las validaciones de datos y de existencia van en los middlewares, no repetidas dentro de los controladores.
- Que el **puerto**, la **cadena de conexión a MongoDB** y demás parámetros (incluido el de los X meses) se configuren mediante **variables de entorno**. Tiene que poder apuntarse a otra instancia de MongoDB (local, Docker o Atlas) sin modificar el código.
- Un **README** con las instrucciones para levantar el proyecto desde cero, incluyendo cómo levantar o conectarse a MongoDB, y la justificación del modelo (embebido vs. referenciado).

# Documentación y pruebas

Igual que en el TP1, pero **actualizadas** al nuevo proyecto:

- **Swagger / OpenAPI**: la API tiene que estar documentada con una especificación en formato **YAML** que cubra **todos** los endpoints, con sus parámetros, cuerpos de request, respuestas y códigos de error. La documentación tiene que poder consultarse desde el propio servidor.
- **Colecciones de prueba**: entregar una colección (Postman, Insomnia, Bruno, Thunder Client o la herramienta que elijan) que permita probar todos los endpoints, incluyendo casos de error. Si mantuvieron el contrato del TP1, la colección anterior debería servir casi sin cambios: aprovéchenlo para comprobarlo.

# Bonus

Los bonus **no se ven en clase**. Requieren investigar por su cuenta más allá de lo pedido para el MVP.

1. Permitir subir las imágenes de un post al servidor y guardarlas en una carpeta del servidor web, en lugar de recibir solo la URL.
2. ¿Cómo modelarían que un usuario pueda **seguir** a otros y a su vez ser seguido por muchos (followers)? Implementarlo y comparar la solución con la que usarían en un modelo relacional.
3. La información de los posts no varía muy seguido. ¿Qué estrategias podrían usar para que no sea consultada constantemente desde la base de datos? Implementar alguna (por ejemplo, una caché con Redis).

## 📊 Diagrama del Modelo Documental

![Modelo documental](./assets/diagramaModeloDocumental.png)

## 📐 Modelado de Datos y Decisiones de Diseño (NoSQL)

En este proyecto con MongoDB y Mongoose reemplazamos las estructuras relacionales por un modelado documental basado en **Documentos Referenciados** y **Arrays de Referencias**. A continuación se justifican las decisiones tomadas según el impacto en consultas, crecimiento y borrado:

### 1. Imágenes de Publicaciones (`PostImage`)
* **Estrategia:** Colección separada referenciada a `Post` mediante `_id`.
* **Justificación:**
  * **Consultas:** Permite consultar o manipular metadatos de imágenes sin necesidad de traer todo el documento del Post.
  * **Crecimiento:** Mantiene el documento principal del Post limpio y ligero.
  * **Integridad al borrar:** Al eliminar un `Post`, el pipeline de la aplicación (o middleware) se encarga de realizar la limpieza de las imágenes asociadas en `PostImage`.

### 2. Comentarios (`Comment`)
* **Estrategia:** Colección separada referenciada a `Post` y `User`.
* **Justificación:**
  * **Consultas:** Facilita el filtrado por fecha (ej. comentarios de los últimos $N$ días) mediante el helper `getCommentLimitDate()`.
  * **Crecimiento:** Un post con alta interacción puede acumular miles de comentarios. Guardarlos en una colección independiente evita exceder el límite de **16 MB por documento** en MongoDB.
  * **Integridad al borrar:** La eliminación de un Post desencadena un `Comment.deleteMany({ post: postId })` gestionado por la aplicación.

### 3. Relación N:M entre Post y Tag (`tags`)
* **Estrategia:** Array de `ObjectIds` embebido dentro de la colección `Post` (`tags: [{ type: Schema.Types.ObjectId, ref: 'Tag' }]`).
* **Justificación:**
  * **Diseño NoSQL:** Prescindimos de colecciones/tablas intermedias. Un arreglo de referencias en el documento principal es la solución nativa más eficiente.
  * **Crecimiento:** Un post contiene una cantidad reducida y acotada de etiquetas (habitualmente entre 1 y 10), por lo que el arreglo no degrada el tamaño ni el rendimiento del Post.
  * **Integridad al borrar:** Borrar un post retira sus asociaciones en memoria. Al borrar una etiqueta global, se remueve su `ObjectId` del array `tags` de los posts que la tengan asignada.

### 4. Integridad Referencial en Cascadas
Dado que MongoDB no posee restricciones de clave foránea nativas (`ON DELETE CASCADE`), la integridad referencial se garantiza mediante **middlewares de la aplicación (Pipeline Pattern)** antes de ejecutar los controladores:
* Si se elimina un **Usuario**, se gestiona la baja/limpieza de sus publicaciones, comentarios y registros en `FollowUp`.
* Si se elimina un **Post**, se eliminan sus comentarios e imágenes asociadas.

# 🛠️ Tecnologías Utilizadas
* Node.js & Express
* MongoDB
* Mongoose: ODM utilizado para modelar y acceder a los documentos almacenados en MongoDB.
* Joi: Validaciones estrictas de esquemas mediante middlewares.
* Swagger UI Express: Documentación interactiva basada en swagger.yaml.
* yamljs: Lectura y carga del archivo swagger.yaml.
* dotenv: Gestión de variables de entorno para puerto, conexión a MongoDB y configuración de vigencia de comentarios.
* Docker Desktop (opcional): utilizado para ejecutar instancias locales de MongoDB.
* Redis / ioredis: Base de datos en memoria utilizada para el almacenamiento y servidor de caché rápida (Bonus 3).

# ⚙️ Configuración e instalación 
## Requisitos previos
* Node.js v18.x o superior
* npm v9.x o superior
* Git
* MongoDB (local, Docker o Atlas)
* Docker Desktop (opcional)

## ⚙️ Pasos para Levantar el Proyecto desde Cero

### 1. Clonar el repositorio

Abrí una terminal y ejecutá:

```bash
git clone https://gitea.unahur.edu.ar/Estrategia-de-persistencia-C2-2026/trabajo-practico-2-grupo-9
cd trabajo-practico-2-grupo-9
```

### 2. Instalar las dependencias del proyecto

Ejecutá el siguiente comando para descargar todos los paquetes necesarios:

```bash
npm install
```
Entre las dependencias principales se encuentran:

- express
- mongoose
- joi
- dotenv
- swagger-ui-express
- yamljs
- redis

### 3. Configurar Variables de Entorno

Crear un archivo `.env` en la raíz del proyecto.

### Ejemplo

```env
PORT=3000

MONGODB_URI=mongodb://localhost:27017/anti_social_net

COMMENT_MAX_MONTHS_OLD=3

REDIS_HOST=localhost

REDIS_PORT=6379

CACHE_TTL_SEGUNDOS=120
```

#### Descripción


- **PORT**: puerto donde se ejecutará la API.
- **MONGODB_URI**: cadena de conexión a MongoDB.
- **COMMENT_MAX_MONTHS_OLD**: cantidad máxima de meses para considerar visible un comentario.
- **REDIS_HOST**: host o dirección de conexión al servidor de Redis (ej. `localhost`).
- **REDIS_PORT**: puerto de escucha del servidor de Redis (ej. `6379`).
- **CACHE_TTL_SEGUNDOS**: indica cuántos segundos permanecerán los datos en caché antes de ser eliminados automáticamente.

---

### 4. Configuración de MongoDB

#### Opción A - MongoDB Local

```env
MONGODB_URI=mongodb://localhost:27017/anti_social_net
```

#### Opción B - Docker

Levantar MongoDB mediante Docker:

```bash
docker run -d --name mongo-antisocial -p 27017:27017 mongo
```

Utilizar luego:

```env
MONGODB_URI=mongodb://localhost:27017/anti_social_net
```

#### Opción C - MongoDB Atlas

```env
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/anti_social_net
```

La aplicación permite cambiar entre cualquiera de estas alternativas modificando únicamente la variable `MONGODB_URI`.

---

### 5. Configuración de Redis (Bonus 3)

Para poder utilizar la funcionalidad de almacenamiento en caché, es necesario contar con una instancia de Redis corriendo.

#### Levantar Redis mediante Docker
```bash
docker run -d --name redis-antisocial -p 6379:6379 redis
```

## 🔄🐦 Migración desde TP1

Durante la migración se realizaron los siguientes cambios:

- Reemplazo de Sequelize por Mongoose.
- Reemplazo de SQLite por MongoDB.
- Sustitución de IDs numéricos por `ObjectId`.
- Eliminación de tablas intermedias.
- Uso de referencias entre documentos.
- Uso de `populate()` para resolver relaciones.
- Implementación de integridad referencial mediante middlewares.

---

## 🏃 Ejecución del Servidor

Iniciar el proyecto:

```bash
npm start
```

o bien:

```bash
npm run dev
```

Si la configuración es correcta, el servidor quedará escuchando en:

```text
http://localhost:3000
```

---

## 📑 Documentación Interactiva de la API (Swagger)

Una vez iniciado el servidor, la documentación puede consultarse desde:

```text
http://localhost:3000/api-docs
```

Toda la especificación técnica se encuentra definida en el archivo:

```text
swagger.yaml
```

---

## 🧪 Pruebas con test.http

En la raíz del proyecto se incluye el archivo:

```text
test.http
```

### Para ejecutarlo

1. Verificar que MongoDB se encuentre funcionando.
2. Iniciar el servidor.
3. Abrir el proyecto en Visual Studio Code.
4. Instalar la extensión **REST Client**.
5. Abrir `test.http`.
6. Ejecutar las peticiones en orden secuencial.

### Orden recomendado

1. Usuarios (`POST /users`)
2. Posts (`POST /posts`)
3. Imágenes (`POST /post-images`)
4. Tags (`POST /tags`)
5. Comentarios (`POST /comments`)
6. Seguimientos (`POST /users/:id/follow/:id`)
7. Consultas (`GET`)
8. Actualizaciones (`PUT`)
9. Eliminaciones (`DELETE`)

### La colección incluye

- Casos exitosos.
- Casos de error.
- Validaciones Joi.
- IDs inválidos.
- Integridad referencial.
- Eliminaciones en cascada.

---

## 🌟 Justificación de Puntos Bonus

### Bonus 2: Sistema de Seguimiento (Followers / Followeds)
* **Modelado en NoSQL:** Se implementó una colección dedicada `FollowUp` que registra la relación `follower` (seguidor) y `followed` (seguido) mediante sus respective `ObjectIds` de `User`.
* **Comparativa con Modelo Relacional (TP1):**
  * **En Relacional (SQL):** Se utilizaba una tabla intermedia `Followers` con claves foráneas compuestas (`follower_id`, `followed_id`) y restricciones de unicidad explícitas.
  * **En Documental (MongoDB):** Al no existir claves foráneas nativas, se utiliza una colección separada con un índice compuesto único (`follower` + `followed`) para evitar duplicados. Esta estructura permite consultar listas de seguidores/seguidos mediante `.find()` y `.populate()` de manera ágil sin sobrecargar el documento principal del usuario con arreglos infinitos de referencias.

### Bonus 3: Estrategias de Caché con Redis
* **Estrategia Implementada:** Caché en memoria para las consultas de lectura generales (`GET /posts`).
* **Funcionamiento:**
  * **Cache Miss (Primera consulta):** La API consulta a MongoDB, guarda la respuesta serializada en Redis con un tiempo de expiración (TTL) y retorna los datos (~50-80 ms).
  * **Cache Hit (Consultas subsecuentes):** La API responde directamente desde la RAM de Redis sin tocar la base de datos MongoDB (~1-5 ms).
  * **Invalidación de Caché:** Ante cualquier evento de escritura, modificación o eliminación (`POST`, `PUT`, `DELETE` sobre las publicaciones), la caché se purga automáticamente para garantizar que la API nunca entregue datos obsoletos o inconsistentes.