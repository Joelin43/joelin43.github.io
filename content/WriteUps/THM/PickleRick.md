+++
title = 'Pickle Rick'
description = 'Pickle Rick es una máquina Linux de dificultad fácil centrada en la enumeración web, la exposición de credenciales y la ejecución remota de comandos a través de una aplicación web.'
date = '2026-12-14'
difficulty = 'Easy' 
draft = false
featured = false
icon = 'fa-solid fa-cucumber'
+++
# Objetivo

El objetivo es obtener tres ingredientes explorando el sistema de archivos y aprovechando unos permisos de sudo inseguros.

## Habilidades

- Enumeración web.
- Análisis del código fuente HTML.
- Enumeración de directorios y archivos.
- Descubrimiento de credenciales.
- Ejecución remota de comandos.
- Escalada de privilegios mediante sudo.

---

# 1. Reconocimiento

Comenzamos accediendo a la web desde el navegador. La página principal contiene un mensaje de Rick en el que nos pide encontrar tres ingredientes para volver a convertirlo en humano.

![Página principal](/images/Writeups/PickleRick/MainPage.png)

## Análisis del código fuente

Inspeccionamos el código fuente HTML en busca de información que no sea visible a través de la interfaz.

![Código fuente](/images/Writeups/PickleRick/SourceCode.png)

Dentro de un comentario HTML, encontramos el siguiente nombre de usuario:

```text
R1ckRul3s
```

---

# 2. Enumeración web

## Enumeración de directorios

Utilizamos Gobuster para descubrir archivos y directorios dentro de la aplicación web.

```bash
gobuster dir -u http://10.130.153.94 -x php,html,css,js,txt -w /usr/share/seclists/Discovery/Web-Content/common.txt
```

![Gobuster](/images/Writeups/PickleRick/Gobuster.png)

Entre los recursos descubiertos, `login.php` y `robots.txt` resultan especialmente interesantes.

## Descubrimiento de credenciales

Accedemos al archivo `robots.txt` y encontramos una cadena de texto que podría ser la contraseña asociada al nombre de usuario descubierto anteriormente.

![Archivo robots.txt](/images/Writeups/PickleRick/Robots.png)

```text
Username: R1ckRul3s
Password: Wubbalubbadubdub
```

---

# 3. Acceso inicial

Utilizando las credenciales obtenidas durante la enumeración web, nos autenticamos a través de `login.php`.

Tras iniciar sesión, encontramos un panel de comandos que nos permite ejecutar comandos en el servidor. Comprobamos qué usuario está ejecutando estos comandos.

```bash
id
```

![Ejecución de comandos](/images/Writeups/PickleRick/CommandExecution.png)

Los comandos se ejecutan como `www-data`, lo que confirma que tenemos ejecución remota de comandos a través de la aplicación web.

## Obtención del primer ingrediente

Enumeramos el directorio actual y encontramos un archivo llamado `Sup3rS3cretPickl3Ingred.txt`.

![Directorio web](/images/Writeups/PickleRick/Directory.png)
 

![cat.png](/images/Writeups/PickleRick/cat.png)

Si intentamos utilizar `cat`, la página nos indica que el comando está deshabilitado.

Como el archivo se encuentra dentro del directorio web, podemos acceder a él directamente desde el navegador.

```text
http://10.130.153.94/Sup3rS3cretPickl3Ingred.txt
```

De esta forma obtenemos el primer ingrediente.

```text
REDACTED
```

## Enumeración del sistema de archivos

También encontramos un archivo llamado `clue.txt`. Para leer su contenido, utilizamos `cp` con `/dev/stdout` como alternativa a `cat`.

```bash
cp clue.txt /dev/stdout
```

![Archivo de pistas](/images/Writeups/PickleRick/clue.png)

El mensaje sugiere que los ingredientes restantes se encuentran en otras partes del sistema de archivos.

Listamos el contenido de `/home` para identificar los directorios de usuario disponibles.

```bash
ls /home
```

![Directorios de usuario](/images/Writeups/PickleRick/Users.png)

Encontramos los directorios `rick` y `ubuntu`. Procedemos a investigar el directorio personal de Rick.

```bash
ls -la /home/rick
```

![Directorio personal de Rick](/images/Writeups/PickleRick/RickFolder.png)

## Obtención del segundo ingrediente

Dentro del directorio personal de Rick, encontramos un archivo llamado `second ingredients`.

Utilizamos la misma técnica para leer su contenido. La barra invertida permite escapar el espacio del nombre del archivo.

```bash
cp /home/rick/second\ ingredients /dev/stdout
```

Esto nos permite obtener el segundo ingrediente.

```text
REDACTED
```

---

# 4. Escalada de privilegios

## Enumeración de permisos de sudo

Una vez obtenidos los dos primeros ingredientes, comprobamos qué comandos puede ejecutar el usuario actual con privilegios elevados.

```bash
sudo -l
```

![Permisos de sudo](/images/Writeups/PickleRick/sudol.png)

Encontramos el siguiente permiso:

```text
(ALL) NOPASSWD: ALL
```

Esta configuración permite a `www-data` ejecutar cualquier comando mediante sudo sin introducir una contraseña.

## Obtención del tercer ingrediente

Aprovechando estos permisos, listamos el contenido del directorio de root.

```bash
sudo ls -la /root
```

![Directorio de root](/images/Writeups/PickleRick/RootFolder.png)

Encontramos un archivo llamado `3rd.txt`. Al ejecutar `cp` con privilegios de root, podemos leer el contenido de este archivo restringido.

```bash
sudo cp /root/3rd.txt /dev/stdout
```

Obtenemos el último ingrediente y completamos la máquina.

```text
REDACTED
```

---

# 5. Conclusión

Pickle Rick demuestra cómo las credenciales expuestas, una interfaz web de comandos y una configuración incorrecta de los permisos de sudo pueden comprometer un sistema Linux.

El acceso inicial se consigue mediante la enumeración web y el descubrimiento de credenciales, mientras que el último ingrediente se obtiene ejecutando comandos con privilegios elevados.

## Vulnerabilidades identificadas

- Exposición de credenciales a través de recursos web accesibles públicamente.
- Ejecución remota de comandos a través de la aplicación web.
- Configuración insegura de los permisos de sudo.
