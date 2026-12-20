+++
title = 'Braindance'
description = 'Máquina Linux de temática cyberpunk centrada en la enumeración de API, la exposición de credenciales y la escalada de privilegios mediante sudo.'
date = '2026-11-26'
difficulty = 'Easy' 
draft = false
featured = false
icon = 'fa-solid fa-brain'
+++
# Objetivo

Braindance es una máquina Linux de dificultad fácil centrada en la enumeración web, el análisis del código fuente y la exposición de información sensible a través de una API.

La escalada de privilegios se consigue aprovechando una configuración insegura de los permisos de sudo.

## Habilidades

- Enumeración de puertos.
- Enumeración web.
- Análisis de código JavaScript.
- Enumeración de endpoints de una API.
- Exposición de credenciales.
- Escalada de privilegios mediante sudo.

---
# 1. Reconocimiento

## Escaneo de puertos

Comenzamos realizando un escaneo con Nmap para identificar los puertos abiertos de la máquina.

```
nmap -p- --open -sS --min-rate 5000 -n -Pn 10.130.154.58
```

Una vez identificados los puertos abiertos, realizamos un segundo escaneo para obtener información más detallada sobre los servicios y sus versiones.

```
nmap -p 22,80 -sCV 10.130.154.58 -oN nmapscan
```

## Puertos abiertos encontrados

|Puerto|Servicio|
|---|---|
|22/TCP|SSH|
|80/TCP|HTTP|

Tras encontrar un servicio HTTP disponible, comenzamos a investigar la aplicación web.

---
# 2. Enumeración web

Al acceder a la web, encontramos una tienda de Braindance. A primera vista, no hay ningún formulario de autenticación ni ninguna funcionalidad especialmente interesante.

![Página de Braindance](/images/Writeups/Braindance/Brainpage.png)

Por este motivo, procedemos a analizar el código fuente de la página en busca de información que no sea visible a través de la interfaz.

## Análisis del código fuente

Durante la revisión, observamos que cada Braindance está asociado a un identificador numérico.

```
<div class="row" id="row-2" data-id="2">
    <button onclick="loadNotes(2)">
        <span class="code">NDX-02</span>
        <span class="name">Chrome Tango</span>
    </button>
</div>
```

Al hacer clic en uno de estos elementos, se ejecuta la función `loadNotes()` con el identificador correspondiente como argumento.

Al final del código fuente, encontramos la implementación de esta función.

```
async function loadNotes(id){
  const row = document.getElementById('row-'+id);
  const wasOpen = row.hasAttribute('open');
  row.toggleAttribute('open');
  if (wasOpen) return;
  const txt = row.querySelector('.ditty .txt');
  try {
    const r = await fetch('/api/dance.php?id='+id);
    const data = await r.json();
    txt.textContent = data.desc || data.error || 'no data';
  } catch (e) {
    txt.textContent = 'booth offline, try again';
  }
}
```

La parte más interesante de esta función es la petición realizada mediante `fetch()`.

```
const r = await fetch('/api/dance.php?id='+id);
```

Esta petición revela un endpoint de la API que recibe un identificador a través del parámetro `id` y devuelve información sobre el Braindance solicitado en formato JSON.

## Enumeración de la API

Accedemos al endpoint directamente desde el navegador para comprobar cómo funciona.

```
http://10.130.154.58/api/dance.php?id=2
```

![dancephp](/images/Writeups/Braindance/dancephp.png)

Como los identificadores son numéricos, podemos modificar manualmente el parámetro `id` para comprobar si es posible acceder a otros registros.

```
http://10.130.154.58/api/dance.php?id=1
```

Al consultar el registro con identificador 1, encontramos una nota que contiene credenciales para acceder a la máquina.

La aplicación expone información sensible a través de su API, lo que nos permite obtener credenciales sin autenticación.

---
# 3. Acceso inicial

Utilizando las credenciales obtenidas durante la enumeración web, accedemos a la máquina a través del servicio SSH identificado anteriormente.

```
ssh braindancer@10.130.154.58
```

Una vez dentro de la máquina, encontramos el archivo `user.txt` en el directorio personal del usuario.

```
braindancer@braindance-shop:~$ ls
user.txt

braindancer@braindance-shop:~$ cat user.txt
THM{REDACTED}
```

De esta forma obtenemos la primera flag de la máquina.

---
# 4. Escalada de privilegios

## Enumeración de permisos de sudo

Una vez que hemos accedido al sistema, comprobamos qué comandos puede ejecutar nuestro usuario con privilegios elevados.

```
sudo -l
```

Obtenemos el siguiente resultado:

```
User braindancer may run the following commands on braindance-shop:
    (root) NOPASSWD: /usr/bin/vim
```

Esta configuración indica que el usuario `braindancer` puede ejecutar Vim como root sin introducir una contraseña.

Vim es un editor de texto que nos permite abrir y modificar archivos. Al ejecutarlo con privilegios de root, podemos acceder a archivos que normalmente estarían restringidos para nuestro usuario.

## Obtención de la flag de root

Aprovechando esta configuración, abrimos directamente el archivo que contiene la flag de root.

```
sudo vim /root/root.txt
```

Como Vim se está ejecutando con privilegios de root, podemos leer el contenido del archivo y obtener la flag final de la máquina.

---
# 5. Conclusión

Braindance demuestra cómo la exposición de información sensible a través de una API, combinada con una configuración incorrecta de los permisos de sudo, puede comprometer la seguridad de un sistema.

El acceso inicial se consigue mediante el análisis del código fuente y la enumeración de identificadores de la API, mientras que el acceso a la flag de root se obtiene aprovechando los privilegios elevados de Vim.

## Vulnerabilidades identificadas

- Exposición de credenciales a través de una API.
- Configuración insegura de los permisos de sudo.
