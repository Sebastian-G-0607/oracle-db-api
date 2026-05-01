# MANUAL TECNICO: BACKEND Y EXPOSICION DE SERVICIOS PARA LA BASE DE DATOS CENTROS DE EVALUACION DE MANEJO
**Elaborado por:** Eduardo Sebastian Gutierrez Felipe

## DESCRIPCION DEL PROYECTO
Este proyecto consiste en la evolucion del sistema de gestion para los Centros de Evaluacion de Manejo de Guatemala hacia una arquitectura de servicios moderna. La solucion implementada incluye la dockerizacion de la base de datos Oracle XE y el desarrollo de un API REST utilizando Node.js y Express. El sistema automatiza la carga del esquema DDL al inicializar el contenedor y expone las operaciones CRUD junto con endpoints estadisticos para la administracion de los datos.

## GUIA PASO A PASO PARA EL DESPLIEGUE CON DOCKER
La infraestructura se levanta utilizando Docker Compose e incluye tanto la base de datos como el servicio de la API.

### Paso 1: Preparacion del entorno
- Asegurate de tener instalado Docker y Docker Desktop en tu sistema.
- En la raiz del proyecto, debes crear un archivo llamado `.env` (variables de entorno) para configurar las credenciales. Este archivo debe contener los valores para `DB_PASSWORD`, `DB_PORT`, `DB_CENTROS_EVALUACION` y `DB_USER`.

### Paso 2: Estructura de archivos
- Verifica que el script de inicializacion DDL se encuentre en la ruta `./database/ddl.sql` relativa a tu archivo `docker-compose.yml`. Este archivo se ejecutara de forma automatica para construir el esquema de la base de datos la primera vez que se levante el contenedor.

### Paso 3: Ejecucion de contenedores
- Abre una terminal en la raiz del proyecto donde se encuentra el archivo `docker-compose.yml`.
- Ejecuta el comando para construir y levantar los servicios (por ejemplo, `docker-compose up -d --build`).
- El contenedor `oracle-db-p2` se iniciara exponiendo el puerto 1521, y el servicio de la API `centros-evaluacion-api` se construira usando el Dockerfile de Node.js para ser expuesto en el puerto 3000.

![Terminal mostrando la ejecucion exitosa de los contenedores](docs/img/terminal-ejecucion-exitosa.png)

![Docker Desktop con ambos contenedores en estado running](docs/img/docker-desktop-running.png)

## INSTRUCCIONES DE CONEXION DESDE DBEAVER
Para validar la estructura y los datos, puedes conectarte directamente al motor de la base de datos utilizando el cliente DBeaver.

### Paso 1: Nueva conexion
- Abre DBeaver y crea una nueva conexion seleccionando Oracle.

### Paso 2: Configuracion de credenciales
Ingresa los siguientes datos en los ajustes de conexion:
- **Host:** `localhost`
- **Puerto:** `1521`
- **Base de datos o SID:** El valor correspondiente a la version de Oracle instalada.
- **Usuario:** El valor que asignaste a `DB_USER` en tu archivo `.env`.
- **Contrasena:** El valor que asignaste a `DB_PASSWORD` en tu archivo `.env`.

### Paso 3: Probar conexion
Haz clic en **Test Connection** para verificar que DBeaver se comunique exitosamente con el contenedor `oracle-db-p2`.

![Configuracion de conexion en DBeaver](docs/img/dbeaver-configuracion.png)

![DBeaver mostrando las tablas generadas](docs/img/dbeaver-tablas.png)

## EVIDENCIA DE FUNCIONAMIENTO Y VALIDACION DE ENDPOINTS
A continuacion se presenta la evidencia de que los endpoints de la API se comunican correctamente con la base de datos. Se utilizo Postman para validar las respuestas.

![Peticion GET exitosa en Postman](docs/img/postman-get.png)

![Peticion POST exitosa en Postman](docs/img/postman-post.png)

![Consultas estadisticas en Postman](docs/img/postman-estadisticas.png)