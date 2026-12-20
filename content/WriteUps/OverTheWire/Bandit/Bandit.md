+++
title = 'Bandit'
description = 'Wargame Bandit de OverTheWire, niveles del 0 al 33'
date = '2026-10-27'
difficulty = 'Easy'   # Easy | Medium | Hard | Insane
draft = false
featured = false
icon = 'fa-solid fa-ghost'
+++

[Bandit](https://overthewire.org/wargames/bandit/) es un wargame de OverTheWire orientado a principiantes que enseña a utilizar la línea de comandos de Linux y algunos conceptos básicos de seguridad, iniciando sesión por SSH en cada nivel. Este writeup abarca los niveles del 0 al 33.

Las contraseñas se han ocultado intencionadamente (`[REDACTED]`): aquí están todos los comandos y el razonamiento, pero no se entregan las soluciones directamente.

## Nivel 0

El objetivo de este nivel es iniciar sesión en el juego mediante SSH.

Para este nivel, lo único que tenemos que hacer es conectarnos al usuario **bandit0** mediante SSH.

```console
$ ssh bandit0@bandit.labs.overthewire.org -p 2220
```

Una vez conectados, nos pide una contraseña, que es **bandit0**.

```console
bandit0@bandit:~$ ls -la
total 24
drwxr-xr-x   2 root    root    4096 Sep 26 21:52 .
drwxr-xr-x 150 root    root    4096 Sep 26 21:56 ..
-rw-r--r--   1 root    root     220 Feb 13  2026 .bash_logout
-rw-r--r--   1 root    root    3851 Sep 26 21:38 .bashrc
-rw-r--r--   1 root    root     807 Feb 13  2026 .profile
-rw-r-----   1 bandit1 bandit0  438 Sep 26 21:52 readme
```

Vemos un archivo **readme** y leemos su contenido.

```console
$ cat readme
[...]
[REDACTED]
```

## Nivel 1 → 2

El objetivo de este nivel es leer un archivo cuyo nombre es un **signo menos**.

```console
bandit1@bandit:~$ ls -la
total 24
-rw-r-----   1 bandit2 bandit1   33 Sep 26 21:53 -
drwxr-xr-x   2 root    root    4096 Sep 26 21:53 .
drwxr-xr-x 150 root    root    4096 Sep 26 21:56 ..
-rw-r--r--   1 root    root     220 Feb 13  2026 .bash_logout
-rw-r--r--   1 root    root    3851 Sep 26 21:38 .bashrc
-rw-r--r--   1 root    root     807 Feb 13  2026 .profile
```

Para leerlo, utilizamos `cat` con una ruta. Si utilizáramos únicamente `cat -`, leería de la entrada estándar, por lo que añadimos el prefijo `./` al nombre.

```console
bandit1@bandit:~$ cat ./-
[REDACTED]
```

## Nivel 2 → 3

El objetivo de este nivel es leer un archivo cuyo nombre contiene espacios.

```console
bandit2@bandit:~$ ls -la
total 24
-rw-r-----   1 bandit3 bandit2   33 Sep 26 21:53 --spaces in this filename--
drwxr-xr-x   2 root    root    4096 Sep 26 21:53 .
drwxr-xr-x 150 root    root    4096 Sep 26 21:56 ..
-rw-r--r--   1 root    root     220 Feb 13  2026 .bash_logout
-rw-r--r--   1 root    root    3851 Sep 26 21:38 .bashrc
-rw-r--r--   1 root    root     807 Feb 13  2026 .profile
```

Para leer un archivo con espacios en el nombre, lo ponemos entre comillas. El prefijo `./` sigue siendo necesario porque el nombre comienza con guiones, que de otro modo `cat` interpretaría como opciones.

```console
bandit2@bandit:~$ cat "./--spaces in this filename--"
[REDACTED]
```

## Nivel 3 → 4

El objetivo de este nivel es encontrar un archivo oculto en el directorio **inhere**.

```console
bandit3@bandit:~$ cd inhere/
```

Los archivos ocultos comienzan por un punto. Para listarlos, utilizamos la opción `-a` de `ls`.

```console
bandit3@bandit:~/inhere$ ls -la
total 12
drwxr-xr-x 2 root    root    4096 Sep 26 21:53 .
drwxr-xr-x 3 root    root    4096 Sep 26 21:53 ..
-rw-r----- 1 bandit4 bandit3   33 Sep 26 21:53 ...Hiding-From-You
```

```console
bandit3@bandit:~/inhere$ cat ...Hiding-From-You
[REDACTED]
```

## Nivel 4 → 5

El objetivo de este nivel es encontrar el único archivo legible por una persona en el directorio **inhere**.

```console
bandit4@bandit:~$ cd inhere/
bandit4@bandit:~/inhere$ ls -la
total 48
-rw-r----- 1 bandit5 bandit4   33 Sep 26 21:53 -file00
-rw-r----- 1 bandit5 bandit4   33 Sep 26 21:53 -file01
-rw-r----- 1 bandit5 bandit4   33 Sep 26 21:53 -file02
-rw-r----- 1 bandit5 bandit4   33 Sep 26 21:53 -file03
-rw-r----- 1 bandit5 bandit4   33 Sep 26 21:53 -file04
-rw-r----- 1 bandit5 bandit4   33 Sep 26 21:53 -file05
-rw-r----- 1 bandit5 bandit4   33 Sep 26 21:53 -file06
-rw-r----- 1 bandit5 bandit4   33 Sep 26 21:53 -file07
-rw-r----- 1 bandit5 bandit4   33 Sep 26 21:53 -file08
-rw-r----- 1 bandit5 bandit4   33 Sep 26 21:53 -file09
drwxr-xr-x 2 root    root    4096 Sep 26 21:53 .
drwxr-xr-x 3 root    root    4096 Sep 26 21:53 ..
```

El comando `file` nos indica qué tipo de datos contiene un archivo.

Para comprobar todos los archivos a la vez, utilizamos el comodín `*`. El único que aparece como texto ASCII es el que contiene la contraseña. De nuevo, hay que tener en cuenta el prefijo `./`, ya que los nombres comienzan con un guion.

```console
bandit4@bandit:~/inhere$ file ./-file*
./-file00: data
./-file01: data
./-file02: data
./-file03: data
./-file04: data
./-file05: data
./-file06: data
./-file07: ASCII text <--
./-file08: data
./-file09: data
```

```console
bandit4@bandit:~/inhere$ cat ./-file07
[REDACTED]
```

## Nivel 5 → 6

El objetivo de este nivel es encontrar un archivo en algún lugar dentro del directorio **inhere** que cumpla todas las siguientes características:

- Legible por una persona.
- Tamaño de 1033 bytes.
- No ejecutable.

```console
bandit5@bandit:~/inhere$ ls
maybehere00  maybehere03  maybehere06  maybehere09  maybehere12  maybehere15  maybehere18  maybehere01  maybehere04  maybehere07  maybehere10  maybehere13  maybehere16  maybehere19  maybehere02  maybehere05  maybehere08  maybehere11  maybehere14  maybehere17
```

Podemos utilizar el comando `find` para buscar con algunos parámetros específicos.

- `-type f`: únicamente archivos regulares.
- `-size 1033c`: archivos de exactamente 1033 bytes (el sufijo `c` indica bytes).
- `! -executable`: excluye los archivos ejecutables.

```console
bandit5@bandit:~/inhere$ find . -type f -size 1033c ! -executable
./maybehere07/.file2
bandit5@bandit:~/inhere$ cat maybehere07/.file2
[REDACTED]
```

## Nivel 6 → 7

El objetivo de este nivel es encontrar un archivo almacenado **en algún lugar del servidor** que cumpla todas las siguientes características:

- Su propietario es el usuario bandit7.
- Pertenece al grupo bandit6.
- Tamaño de 33 bytes.

Utilizamos de nuevo `find`, con diferentes parámetros:

- `find /`: comienza la búsqueda desde el directorio raíz.
- `-user bandit7`: propietario del archivo.
- `-group bandit6`: grupo al que pertenece el archivo.
- `-size 33c`: tamaño del archivo (33 bytes).
- `2>/dev/null`: descarta los mensajes de error «Permission denied».

```console
bandit6@bandit:~$ find / -user bandit7 -group bandit6 -size 33c 2>/dev/null
/var/lib/dpkg/info/bandit7.password
```

```console
bandit6@bandit:~$ cat /var/lib/dpkg/info/bandit7.password
[REDACTED]
```

## Nivel 7 → 8

La contraseña del siguiente nivel se encuentra en el archivo **data.txt**, junto a la palabra **millionth**.

Filtramos el archivo con `grep`, buscando la palabra **`millionth`**.

```console
bandit7@bandit:~$ cat data.txt | grep 'millionth'
millionth       [REDACTED]
```

## Nivel 8 → 9

La contraseña del siguiente nivel se encuentra en el archivo **data.txt** y es la única línea de texto que aparece una sola vez.

- `sort`: ordena las líneas alfabéticamente, de forma que las líneas idénticas quedan juntas.

- `uniq -u`: muestra únicamente las líneas que no se repiten. Solo compara líneas adyacentes, por eso primero las ordenamos.

```console
bandit8@bandit:~$ cat data.txt | sort | uniq -u
[REDACTED]
bandit8@bandit:~$
```

## Nivel 9 → 10

La contraseña del siguiente nivel se encuentra en el archivo **data.txt**, en una de las pocas cadenas de texto legibles, precedida de varios caracteres «=».

Utilizamos **`strings`** para extraer el texto legible y después filtramos con **`grep`**, buscando la secuencia `==`.

```console
bandit9@bandit:~$ cat data.txt | strings | grep '=='
^========== the
========== password
========== is
========== [REDACTED]
```

## Nivel 10 → 11

La contraseña del siguiente nivel se encuentra en el archivo **data.txt**, que contiene datos codificados en base64.

Para decodificarlos, utilizamos **`base64 -d`**.

```console
bandit10@bandit:~$ cat data.txt | base64 -d
The password is [REDACTED]
bandit10@bandit:~$
```

## Nivel 11 → 12

El objetivo de este nivel es decodificar el contenido de `data.txt`, que ha sido ofuscado utilizando **ROT13**.

ROT13 sustituye cada letra por la que se encuentra 13 posiciones más adelante en el alfabeto. Como el alfabeto tiene 26 letras, aplicarlo dos veces devuelve el texto original. Podemos utilizar `tr` para transformar los caracteres y recuperarlo.

```console
bandit11@bandit:~$ cat data.txt | tr 'A-Za-z' 'N-ZA-Mn-za-m'
The password is [REDACTED]
```

## Nivel 12 → 13

El objetivo de este nivel es recuperar la contraseña de `data.txt`. El archivo es un volcado hexadecimal de un archivo que se ha comprimido y empaquetado repetidamente utilizando diferentes formatos (`gzip`, `bzip2`, `tar`).

Primero, creamos un directorio temporal con `mktemp -d` y trabajamos en él, ya que no podemos escribir en nuestro directorio personal.

```console
bandit12@bandit:~$ mktemp -d
/tmp/tmp.UGioqucwZo
bandit12@bandit:~$ cd /tmp/tmp.UGioqucwZo
bandit12@bandit:/tmp/tmp.UGioqucwZo$ cp ~/data.txt .
```

Convertimos el volcado hexadecimal de nuevo a binario mediante `xxd -r`.

```console
bandit12@bandit:/tmp/tmp.UGioqucwZo$ xxd -r data.txt data
bandit12@bandit:/tmp/tmp.UGioqucwZo$ file data
data: gzip compressed data, was "data2.bin", last modified: Sat Sep 26 21:52:56 2026, max compression, from Unix
```

En cada paso identificamos el formato con `file` y descomprimimos según corresponda. `gzip` y `bzip2` no trabajan con archivos que no tengan su extensión habitual, por lo que primero renombramos el archivo (`.gz`, `.bz2`). A `tar` no le importa la extensión. Los nombres almacenados dentro de los archivos empaquetados (`data5.bin`, `data6.bin`...) no indican el formato real, por lo que siempre nos fiamos de `file`.

### gzip

```console
bandit12@bandit:/tmp/tmp.UGioqucwZo$ mv data data.gz
bandit12@bandit:/tmp/tmp.UGioqucwZo$ gzip -d data.gz
bandit12@bandit:/tmp/tmp.UGioqucwZo$ file data
data: bzip2 compressed data, block size = 900k
```

### bzip2

```console
bandit12@bandit:/tmp/tmp.UGioqucwZo$ mv data data.bz2
bandit12@bandit:/tmp/tmp.UGioqucwZo$ bzip2 -d data.bz2
bandit12@bandit:/tmp/tmp.UGioqucwZo$ file data
data: gzip compressed data, was "data4.bin", last modified: Sat Sep 26 21:52:56 2026, max compression, from Unix
```

### gzip

```console
bandit12@bandit:/tmp/tmp.UGioqucwZo$ mv data data4.gz
bandit12@bandit:/tmp/tmp.UGioqucwZo$ gzip -d data4.gz
bandit12@bandit:/tmp/tmp.UGioqucwZo$ file data4
data4: POSIX tar archive (GNU)
```

### Archivo tar

```console
bandit12@bandit:/tmp/tmp.UGioqucwZo$ mv data4 data4.tar
bandit12@bandit:/tmp/tmp.UGioqucwZo$ tar -xvf data4.tar
data5.bin
bandit12@bandit:/tmp/tmp.UGioqucwZo$ file data5.bin
data5.bin: POSIX tar archive (GNU)
```

Repetimos el proceso hasta encontrar el archivo de texto ASCII.

```console
bandit12@bandit:/tmp/tmp.UGioqucwZo$ tar -xvf data5.bin
data6.bin
bandit12@bandit:/tmp/tmp.UGioqucwZo$ file data6.bin
data6.bin: bzip2 compressed data, block size = 900k
bandit12@bandit:/tmp/tmp.UGioqucwZo$ mv data6.bin data6.bz2
bandit12@bandit:/tmp/tmp.UGioqucwZo$ bzip2 -d data6.bz2
bandit12@bandit:/tmp/tmp.UGioqucwZo$ file data6
data6: POSIX tar archive (GNU)
bandit12@bandit:/tmp/tmp.UGioqucwZo$ mv data6 data6.tar
bandit12@bandit:/tmp/tmp.UGioqucwZo$ tar -xvf data6.tar
data8.bin
bandit12@bandit:/tmp/tmp.UGioqucwZo$ file data8.bin
data8.bin: gzip compressed data, was "data9.bin", last modified: Sat Sep 26 21:52:56 2026, max compression, from Unix
bandit12@bandit:/tmp/tmp.UGioqucwZo$ mv data8.bin data8.gz
bandit12@bandit:/tmp/tmp.UGioqucwZo$ gzip -d data8.gz
bandit12@bandit:/tmp/tmp.UGioqucwZo$ file data8
data8: ASCII text
```

La cadena completa de formatos fue:

`volcado hexadecimal → gzip → bzip2 → gzip → tar → tar → bzip2 → tar → gzip → texto ASCII`

```console
bandit12@bandit:/tmp/tmp.UGioqucwZo$ cat data8
The password is [REDACTED]
```

## Nivel 13 → 14

El objetivo de este nivel es utilizar una clave privada SSH para conectarnos como el siguiente usuario.

Podemos ver que el archivo `sshkey.private` contiene una **clave privada de OpenSSH**. En lugar de utilizar una contraseña, podemos usar esta clave para autenticarnos como `bandit14`.

```console
bandit13@bandit:~$ ls
HINT  sshkey.private

bandit13@bandit:~$ cat sshkey.private
-----BEGIN OPENSSH PRIVATE KEY-----
b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAABlwAAAAdzc2gtcn
[...]
-----END OPENSSH PRIVATE KEY-----
```

Copiamos el contenido de la clave en un archivo de nuestra propia máquina (`ssh1314`), restringimos sus permisos a `0600` (SSH rechaza las claves que pueden leer otros usuarios) y nos conectamos como `bandit14` con la opción `-i`.

```console
$ chmod 0600 ssh1314
$ ssh -i ssh1314 bandit14@bandit.labs.overthewire.org -p 2220
```

```console
bandit14@bandit:~$ cat /etc/bandit_pass/bandit14
[REDACTED]
```

## Nivel 14 → 15

El objetivo de este nivel es enviar la contraseña actual a un servicio que se está ejecutando en **localhost** en el puerto `30000`.

Para ello podemos utilizar `nc` (Netcat), que nos permite establecer una conexión a un puerto TCP y enviar datos al servicio.

```console
bandit14@bandit:~$ nc localhost 30000
[REDACTED]
Correct!
[REDACTED]
```

## Nivel 15 → 16

El objetivo de este nivel es similar al anterior, pero esta vez el servicio requiere una **conexión SSL/TLS**.

Podemos utilizar `openssl s_client` para conectarnos al servicio y establecer la conexión cifrada.

```console
bandit15@bandit:~$ openssl s_client -connect localhost:30001
Connecting to 127.0.0.1
CONNECTED(00000003)
Can't use SSL_get_servername
depth=0 CN=SnakeOil
verify error:num=18:self-signed certificate
verify return:1
depth=0 CN=SnakeOil
verify return:1
---
[...]
read R BLOCK
[REDACTED]
Correct!
[REDACTED]

closed
```

- `openssl`: herramienta de línea de comandos de la biblioteca OpenSSL.
- `s_client`: subcomando que actúa como un cliente SSL/TLS.
- `-connect localhost:30001`: host y puerto al que conectarse. Se espera un servicio que utilice SSL/TLS en ese puerto.

Una vez conectados, escribimos la contraseña actual y el servidor responde con la siguiente.

## Nivel 16 → 17

El objetivo de este nivel es encontrar qué puerto del rango `31000-32000` está ejecutando el servicio que necesitamos.

Podemos utilizar **Nmap** para escanear el rango de puertos especificado en `localhost`. Una vez encontrados los puertos abiertos, debemos determinar cuál utiliza SSL y proporciona la clave privada SSH.

```console
bandit16@bandit:~$ nmap -sV -p 31000-32000 localhost

Starting Nmap 7.992 ( https://nmap.org ) at 2026-10-12 16:17 CEST
Nmap scan report for localhost (127.0.0.1)
Host is up (0.00026s latency).
Not shown: 996 closed ports
PORT      STATE SERVICE     VERSION
31046/tcp open  echo
31518/tcp open  ssl/echo
31691/tcp open  echo
31790/tcp open  ssl/unknown
31960/tcp open  echo
```

Dos de los puertos utilizan SSL. El puerto `31518` simplemente devuelve lo que le enviamos, por lo que el que necesitamos es el `31790`.

```console
bandit16@bandit:~$ echo "[REDACTED]" | ncat --ssl localhost 31790
Correct!
-----BEGIN OPENSSH PRIVATE KEY-----
b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAABlwAAAAdzc2gtcn
[...]
-----END OPENSSH PRIVATE KEY-----
```

Guardamos la clave devuelta en un archivo (`ssh1617`), establecemos sus permisos en `0600` e iniciamos sesión como `bandit17`.

```console
$ chmod 0600 ssh1617
$ ssh -i ssh1617 bandit17@bandit.labs.overthewire.org -p 2220
```

## Nivel 17 → 18

El objetivo de este nivel es encontrar la contraseña que ha cambiado entre `passwords.old` y `passwords.new`.

Podemos utilizar el comando `diff` para comparar ambos archivos. Nos muestra exactamente la línea que se eliminó y la que la sustituyó.

```console
bandit17@bandit:~$ ls
passwords.new  passwords.old
```

En la salida, `<` marca la línea de `passwords.old` y `>` la línea de `passwords.new`, por lo que la nueva contraseña es la línea que comienza por `>`.

```console
bandit17@bandit:~$ diff passwords.old passwords.new
42c42
< [REDACTED]
---
> [REDACTED]
bandit17@bandit:~$
```

## Nivel 18 → 19

El objetivo de este nivel es leer la contraseña del archivo `readme`.

La dificultad es que la configuración de `.bashrc` cierra la sesión del usuario inmediatamente después de conectarse. Por ello, necesitamos ejecutar un comando directamente al establecer la conexión SSH.

Pasar un comando hace que SSH ejecute `sh` directamente en lugar de iniciar la shell interactiva de inicio de sesión, por lo que el cierre de sesión de `.bashrc` no llega a ejecutarse. La opción `-t` fuerza la asignación de una pseudoterminal, lo que nos proporciona un prompt utilizable. (Ejecutar el comando directamente, por ejemplo, `ssh bandit18@bandit.labs.overthewire.org -p 2220 cat readme`, también funcionaría).

```console
$ ssh bandit18@bandit.labs.overthewire.org -p 2220
  [...]
  Enjoy your stay!

Byebye !
Connection to bandit.labs.overthewire.org closed.
```

```console
$ ssh bandit18@bandit.labs.overthewire.org -p 2220 -t "sh"
                         _                     _ _ _
                        | |__   __ _ _ __   __| (_) |_
                        | '_ \ / _` | '_ \ / _` | | __|
                        | |_) | (_| | | | | (_| | | |_
                        |_.__/ \__,_|_| |_|\__,_|_|\__|

                      This is an OverTheWire game server.
            More information on http://www.overthewire.org/wargames

backend: gibson-1
bandit18@bandit.labs.overthewire.org's password:
$ ls
readme
$ cat readme
[REDACTED]
```

## Nivel 19 → 20

El objetivo de este nivel es utilizar el programa `bandit20-do` para ejecutar un comando como el usuario `bandit20`.

El archivo tiene activado el permiso **setuid**, lo que significa que cuando se ejecuta lo hace con los permisos de su propietario en lugar de con los del usuario actual.

Primero podemos utilizar `whoami` para comprobar con qué usuario ejecuta comandos el programa y, después, utilizarlo para leer el archivo de contraseña perteneciente a `bandit20`.

```console
bandit19@bandit:~$ ls -la
total 36
drwxr-xr-x   2 root     root      4096 Sep 26 21:53 .
drwxr-xr-x 150 root     root      4096 Sep 26 21:56 ..
-rw-r--r--   1 root     root       220 Feb 13  2026 .bash_logout
-rw-r--r--   1 root     root      3851 Sep 26 21:38 .bashrc
-rw-r--r--   1 root     root       807 Feb 13  2026 .profile
-rwsr-x---   1 bandit20 bandit19 14880 Sep 26 21:53 bandit20-do
```

```console
bandit19@bandit:~$ ./bandit20-do
Run a command as another user.
  Example: ./bandit20-do whoami
bandit19@bandit:~$ ./bandit20-do whoami
bandit20
bandit19@bandit:~$ ./bandit20-do cat /etc/bandit_pass/bandit20
[REDACTED]
```

## Nivel 20 → 21

El objetivo de este nivel es utilizar el programa `suconnect` para comunicarnos con un servicio que está escuchando en un puerto.

El programa espera un número de puerto como argumento. Se conecta a ese puerto y comprueba si la contraseña recibida del servicio coincide con la contraseña actual.

Podemos utilizar `nc` para crear un servicio que escuche de forma local y enviarle la contraseña actual.

```console
bandit20@bandit:~$ echo "[REDACTED]" | nc -lp 1234 &
[1] 96

bandit20@bandit:~$ ./suconnect 1234
Read: [REDACTED]
Password matches, sending next password
[REDACTED]
[1]+  Done             echo "[REDACTED]" | nc -lp 1234
```

## Nivel 21 → 22

El objetivo de este nivel es aprovechar una **tarea de cron** que ejecuta periódicamente un script como el usuario `bandit22`.

Primero, inspeccionamos la configuración de cron para descubrir qué script se está ejecutando. Después, inspeccionamos ese script para entender dónde almacena la contraseña.

```console
bandit21@bandit:~$ cat /etc/cron.d/cronjob_bandit22
@reboot bandit22 /usr/bin/cronjob_bandit22.sh &> /dev/null
* * * * * bandit22 /usr/bin/cronjob_bandit22.sh &> /dev/null
```

```console
bandit21@bandit:~$ cat /usr/bin/cronjob_bandit22.sh
#!/bin/bash
chmod 644 /tmp/t7O6lds9S0RqQh9aMcz6ShpAoZKF7fgv
cat /etc/bandit_pass/bandit22 > /tmp/t7O6lds9S0RqQh9aMcz6ShpAoZKF7fgv
```

```console
bandit21@bandit:~$ cat /tmp/t7O6lds9S0RqQh9aMcz6ShpAoZKF7fgv
[REDACTED]
```

## Nivel 22 → 23

El objetivo de este nivel está relacionado de nuevo con una **tarea de cron**, pero esta vez el script genera dinámicamente el nombre del archivo en el que se almacena la contraseña.

Primero, inspeccionamos la configuración de cron y el script que se está ejecutando. El script utiliza `whoami` para obtener el nombre de usuario y después crea un hash MD5 a partir de una cadena específica que contiene ese nombre de usuario.

Para obtener el archivo que contiene la contraseña de `bandit23`, podemos reproducir el mismo cálculo con `md5sum`.

```console
bandit22@bandit:~$ cat /etc/cron.d/cronjob_bandit23
@reboot bandit23 /usr/bin/cronjob_bandit23.sh  &> /dev/null
* * * * * bandit23 /usr/bin/cronjob_bandit23.sh  &> /dev/null
```

```console
bandit22@bandit:~$ cat /usr/bin/cronjob_bandit23.sh
#!/bin/bash

myname=$(whoami)
mytarget=$(echo I am user $myname | md5sum | cut -d ' ' -f 1)

echo "Copying passwordfile /etc/bandit_pass/$myname to /tmp/$mytarget"

cat /etc/bandit_pass/$myname > /tmp/$mytarget
```

```console
bandit22@bandit:~$ echo I am user bandit23 | md5sum | cut -d ' ' -f 1
8ca319486bfbbc3663ea0fbe81326349
```

```console
bandit22@bandit:~$ cat /tmp/8ca319486bfbbc3663ea0fbe81326349
[REDACTED]
```

## Nivel 23 → 24

El objetivo de este nivel es aprovechar una **tarea de cron** que ejecuta periódicamente scripts como el usuario `bandit24`.

Primero, inspeccionamos la configuración de cron para identificar el script que se ejecuta periódicamente. Después, examinamos el script para entender cómo funciona.

El script busca archivos en `/var/spool/bandit24/foo`. Si encuentra un archivo regular cuyo propietario es `bandit23`, ejecuta ese archivo como `bandit24` y después lo elimina.

Esto nos permite crear nuestro propio script y colocarlo en ese directorio. Cuando la tarea de cron ejecute nuestro script, se ejecutará con los permisos de `bandit24`, lo que nos permitirá leer el archivo de contraseña y guardar su contenido en un archivo temporal.

```console
bandit23@bandit:~$ cat /etc/cron.d/cronjob_bandit24
@reboot bandit24 /usr/bin/cronjob_bandit24.sh &> /dev/null
* * * * * bandit24 /usr/bin/cronjob_bandit24.sh &> /dev/null
```

La configuración muestra que el script se ejecuta cada minuto. Ahora podemos inspeccionar su contenido para entender las condiciones en las que se ejecutará nuestro script.

```console
bandit23@bandit:~$ cat /usr/bin/cronjob_bandit24.sh
#!/bin/bash

shopt -s nullglob

myname=$(whoami)

cd /var/spool/"$myname"/foo || exit
echo "Executing and deleting all scripts in /var/spool/$myname/foo:"
for i in * .*;
do
    if [ "$i" != "." ] && [ "$i" != ".." ];
    then
        echo "Handling $i"
        owner="$(stat --format "%U" "./$i")"
        if [ "${owner}" = "bandit23" ] && [ -f "$i" ]; then
            timeout -s 9 60 "./$i"
        fi
        rm -rf "./$i"
    fi
done
```

La parte importante es que el script ejecuta archivos propiedad de `bandit23` del directorio spool de `bandit24`. Podemos aprovechar este comportamiento creando un script que copie la contraseña del siguiente usuario en un lugar que podamos leer.

Primero, creamos un directorio temporal en el que se almacenará la salida. Sus permisos deben permitir que `bandit24` escriba en él y que nosotros podamos leer posteriormente el resultado.

```console
bandit23@bandit:~$ mktemp -d
/tmp/tmp.F0w3BA08JX
bandit23@bandit:~$ cd /tmp/tmp.F0w3BA08JX
bandit23@bandit:/tmp/tmp.F0w3BA08JX$ chmod 777 ./
```

Después, escribimos el script (`script.sh`). Este copia la contraseña de `bandit24` en nuestro directorio y hace que el archivo sea legible.

```bash
#!/bin/bash

cat /etc/bandit_pass/bandit24 > /tmp/tmp.F0w3BA08JX/passwd.txt

chmod 667 /tmp/tmp.F0w3BA08JX/passwd.txt
```

Hacemos que el script sea ejecutable y lo copiamos en el directorio supervisado por la tarea de cron.

```console
bandit23@bandit:/tmp/tmp.F0w3BA08JX$ chmod 777 script.sh
bandit23@bandit:/tmp/tmp.F0w3BA08JX$ cp script.sh /var/spool/bandit24/foo/
```

La tarea de cron se ejecuta cada minuto, por lo que puede que tengamos que esperar un poco. Después, podemos leer el archivo que contiene la contraseña de `bandit24`.

```console
bandit23@bandit:/tmp/tmp.F0w3BA08JX$ ls
passwd.txt  script.sh
bandit23@bandit:/tmp/tmp.F0w3BA08JX$ cat passwd.txt
[REDACTED]
```

## Nivel 24 → 25

El objetivo de este nivel es encontrar la contraseña de `bandit25`, que está protegida por un PIN de cuatro dígitos.

El servicio que escucha en el puerto `30002` espera la contraseña actual de `bandit24` y el PIN correcto en la misma línea, separados por un espacio.

Como el PIN puede ir desde `0000` hasta `9999`, podemos automatizar el proceso con un script de Bash. Utilizamos `seq -w` para generar todas las combinaciones posibles conservando los ceros iniciales, y `echo` para imprimir la contraseña y cada PIN.

Por último, enviamos todas las combinaciones al servicio a través de una tubería utilizando `nc`. El servicio comprueba cada intento y devuelve la siguiente contraseña cuando encuentra el PIN correcto.

```bash
#!/bin/bash

for i in $(seq -w 0000 9999); do
        echo "[REDACTED] $i"
done | nc localhost 30002
```

Guardamos el script como `script.sh` (donde `[REDACTED]` representa la contraseña de `bandit24`) y lo ejecutamos. El servicio recibe todos los PIN posibles hasta encontrar el correcto.

La salida contiene mucho ruido, por lo que filtramos los intentos incorrectos con `grep -v Wrong`.

```console
bandit24@bandit:/tmp/tmp.yBOc3f4XQe$ sh script.sh | grep -v Wrong
I am the pincode checker for user bandit25. Please enter the password for user bandit24 and the secret pincode on a single line, separated by a space.
Correct! The password of user bandit25 is `[REDACTED]`
```

## Nivel 25 → 26

El objetivo de este nivel es iniciar sesión como `bandit26`. Esta vez no tenemos una contraseña, pero el directorio personal de `bandit25` contiene una clave privada SSH.

```console
bandit25@bandit:~$ ls
bandit26.sshkey
```

Si intentamos utilizarla, la conexión se cierra inmediatamente. Para entender por qué, comprobamos qué **shell de inicio de sesión** está configurada para `bandit26` en `/etc/passwd` (es el último campo de la línea). En lugar de una shell interactiva estándar, la cuenta utiliza `/usr/bin/showtext`.

```console
bandit25@bandit:~$ grep bandit26 /etc/passwd
bandit26:x:11026:11026:bandit level 26:/home/bandit26:/usr/bin/showtext
```

A continuación, examinamos el script para entender qué ocurre cuando se accede a la cuenta.

```console
bandit25@bandit:~$ cat /usr/bin/showtext
#!/bin/sh

export TERM=linux

exec more ~/text.txt
exit 0
```

El script establece el tipo de terminal y utiliza `more` para mostrar `text.txt`. Debido a `exec`, `more` sustituye al proceso de la shell, de modo que cuando llega al final del archivo se cierra la sesión. Por eso se nos expulsa inmediatamente.

```console
bandit25@bandit:~$ ssh -i bandit26.sshkey bandit26@localhost -p 2220
[...]
Connection to localhost closed.
```

`more` solo espera una entrada cuando el texto no cabe en la pantalla. Por ello, **reducimos el tamaño de la ventana de la terminal** hasta que tenga una altura de unas pocas líneas y nos conectamos de nuevo con el mismo comando. Esta vez, `more` se detiene en el prompt `--More--` en lugar de salir.

Desde ahí, podemos escapar a una shell:

1. Pulsamos `v` en el prompt `--More--`. `more` abre el archivo en el editor predeterminado, **vim**.
2. Dentro de vim, configuramos la shell que utilizará vim. Por defecto, utilizaría la shell de inicio de sesión del usuario, que es `showtext`, y volvería a expulsarnos:

   ```vim
   :set shell=/bin/bash
   ```

3. Después la iniciamos:

   ```vim
   :shell
   ```

Ahora tenemos una sesión normal de Bash como `bandit26`. Podemos volver a ampliar la terminal y leer el archivo de contraseña.

```console
bandit26@bandit:~$ cat /etc/bandit_pass/bandit26
[REDACTED]
```

Mantén esta shell abierta: el siguiente nivel comienza desde esta misma sesión.

## Nivel 26 → 27

El objetivo de este nivel es utilizar el programa `bandit27-do` para ejecutar comandos con los permisos del usuario `bandit27`.

Primero, listamos los archivos del directorio actual. Después podemos utilizar el programa para ejecutar el comando `id` y comprobar qué permisos de usuario se aplican durante la ejecución.

```console
bandit26@bandit:~$ ls
bandit27-do  text.txt
```

La salida de `id` muestra que el ID de usuario efectivo (`euid`) pertenece a `bandit27`, aunque nuestra cuenta actual sea `bandit26`.

```console
bandit26@bandit:~$ ./bandit27-do id
uid=11026(bandit26) gid=11026(bandit26) euid=11027(bandit27) groups=11026(bandit26)
```

Esto significa que el programa nos permite ejecutar comandos con los privilegios de `bandit27`. Podemos utilizarlo para leer el archivo de contraseña perteneciente a ese usuario.

```console
bandit26@bandit:~$ ./bandit27-do cat /etc/bandit_pass/bandit27
[REDACTED]
bandit26@bandit:~$
```

## Nivel 27 → 28

El objetivo de este nivel es recuperar la contraseña de `bandit28` de un repositorio remoto de Git.

Clonamos el repositorio utilizando `git clone` y la dirección SSH proporcionada por el reto. El repositorio está alojado en el servidor de Bandit y utiliza el puerto `2220`.

```bash
git clone ssh://bandit27-git@bandit.labs.overthewire.org:2220/home/bandit27-git/repo
```

Una vez clonado el repositorio, entramos en el directorio resultante y listamos su contenido. El repositorio contiene un archivo `README` con información sobre el siguiente nivel.

```console
$ ls
README
```

Leemos el archivo para recuperar la contraseña.

```console
$ cat README
The password to the next level is: [REDACTED]
```

## Nivel 28 → 29

El objetivo de este nivel es encontrar la contraseña de `bandit29` en un repositorio de Git.

Comenzamos clonando el repositorio y examinando el archivo `README.md`. Contiene información sobre el siguiente nivel, pero la contraseña se ha sustituido por un texto de marcador de posición.

```bash
git clone ssh://bandit28-git@bandit.labs.overthewire.org:2220/home/bandit28-git/repo
```

Inspeccionamos el archivo para ver qué información está disponible.

```console
$ cat README.md

# Bandit Notes
Some notes for level29 of bandit.

## credentials

- username: bandit29
- password: xxxxxxxxxx
```

La contraseña ya no es visible en la versión actual del archivo. Sin embargo, Git almacena un historial de cambios, lo que significa que una versión anterior todavía podría contener la contraseña original.

Podemos utilizar `git log` para inspeccionar el historial de commits del repositorio e identificar un commit anterior que haya modificado el archivo.

```console
$ git log
commit 4357a6e76c600eb95daf13b1c315b95faab9d4e6 (HEAD -> master, origin/master, origin/HEAD)
Author: Morla Porla <morla@overthewire.org>
Date:   Sat Sep 26 21:53:16 2026 +0000

    fix info leak

commit fac3dcdd94f71fb2d3286d6531d4b8523ec64d30
Author: Morla Porla <morla@overthewire.org>
Date:   Sat Sep 26 21:53:16 2026 +0000

    add missing data

commit a0e6303aa9bc3dd65dd3fcbfe752c5a68dee5a94
Author: Ben Dover <noone@overthewire.org>
Date:   Sat Sep 26 21:53:16 2026 +0000

    initial commit of README.md
```

El commit llamado `add missing data` parece ser una versión anterior que podría contener las credenciales originales. Podemos utilizar `git checkout` con el hash del commit para inspeccionar esa versión.

```console
$ git checkout fac3dcdd94f71fb2d3286d6531d4b8523ec64d30
Note: switching to 'fac3dcdd94f71fb2d3286d6531d4b8523ec64d30'.
[...]
```

Tras cambiar al commit anterior, volvemos a leer el archivo.

```console
$ cat README.md
# Bandit Notes
Some notes for level29 of bandit.

## credentials

- username: bandit29
- password: [REDACTED]
```

La versión anterior contiene la contraseña que se eliminó en el último commit.

## Nivel 29 → 30

El objetivo de este nivel es encontrar la contraseña de `bandit30` en un repositorio de Git.

Clonamos el repositorio e inspeccionamos el archivo `README.md`. A diferencia del nivel anterior, el archivo no contiene una contraseña utilizable. En su lugar, indica explícitamente que no hay contraseñas en la versión actual.

```bash
git clone ssh://bandit29-git@bandit.labs.overthewire.org:2220/home/bandit29-git/repo
```

Comprobamos el contenido del archivo.

```console
$ cat README.md
# Bandit Notes
Some notes for level30 of bandit.

## credentials

- username: bandit30
- password: <no passwords in production!>
```

Los repositorios de Git pueden contener varias ramas, cada una de las cuales representa una línea de desarrollo diferente. La contraseña podría encontrarse en una rama distinta de `master`.

Utilizamos `git branch -a` para listar todas las ramas locales y remotas. La salida muestra una rama remota llamada `dev`, que podemos inspeccionar.

```console
$ git branch -a
* master
  remotes/origin/HEAD -> origin/master
  remotes/origin/dev
  remotes/origin/master
  remotes/origin/sploits-dev
```

Cambiamos a la rama `dev` y volvemos a examinar el archivo.

```console
$ git switch dev
branch 'dev' set up to track 'origin/dev'.
Switched to a new branch 'dev'
```

La nueva rama contiene una versión diferente del README, que incluye la contraseña.

```console
$ cat README.md
# Bandit Notes
Some notes for level30 of bandit.

## credentials

- username: bandit30
- password: [REDACTED]
```

## Nivel 30 → 31

El objetivo de este nivel es encontrar la contraseña de `bandit31` en el repositorio de Git.

Clonamos el repositorio e inspeccionamos el archivo `README.md`. El archivo no contiene la contraseña, por lo que debemos buscar otros objetos de Git que puedan contener información útil.

```bash
git clone ssh://bandit30-git@bandit.labs.overthewire.org:2220/home/bandit30-git/repo
```

El README contiene únicamente un mensaje breve y no proporciona las credenciales.

```console
$ cat README.md
just an epmty file... muahaha
```

Las etiquetas de Git pueden apuntar a objetos o versiones específicos de un repositorio. Podemos listar las etiquetas disponibles con `git tag` e investigar las que parezcan relevantes.

```console
$ git tag
secret
```

El repositorio contiene una etiqueta llamada `secret`. Utilizamos `git show` para mostrar el objeto al que hace referencia esta etiqueta.

```console
$ git show secret
[REDACTED]
```

La salida contiene la contraseña del siguiente nivel.

## Nivel 31 → 32

El objetivo de este nivel es subir mediante push un archivo al repositorio remoto de Git con un nombre y un contenido específicos.

El archivo `README.md` proporciona los requisitos: el archivo debe llamarse `key.txt`, contener el texto `May I come in?` y subirse a la rama `master`.

Primero clonamos el repositorio.

```bash
git clone ssh://bandit31-git@bandit.labs.overthewire.org:2220/home/bandit31-git/repo
```

Leemos el README para entender los requisitos.

```console
$ cat README.md
This time your task is to push a file to the remote repository.

Details:
    File name: key.txt
    Content: 'May I come in?'
    Branch: master
```

Creamos el archivo requerido con el contenido especificado.

```bash
echo "May I come in?" > key.txt
```

A continuación, utilizamos `git add -f` para forzar a Git a añadir el archivo. Esto resulta útil cuando un archivo está excluido por las reglas de ignorado del repositorio.

```console
$ git add -f key.txt
$ git commit -m "Level"
[master e263b48] Level
 1 file changed, 1 insertion(+)
 create mode 100644 key.txt
$ git push
[...]
[REDACTED]
[...]
```

Tras hacer el commit y subir el archivo al repositorio remoto, el servidor acepta el envío y devuelve la contraseña del siguiente nivel.

## Nivel 32 → 33

El objetivo de este nivel es escapar de una shell restringida que convierte a mayúsculas los comandos que introducimos.

Cuando iniciamos sesión, nos encontramos con una shell especial que muestra el mensaje `WELCOME TO THE UPPERCASE SHELL`. Es posible que los comandos normales no funcionen como esperamos porque la shell transforma la entrada antes de ejecutarla.

La clave está en introducir `$0`. En una shell, `$0` normalmente representa el nombre o la ruta de la shell o del script que se está ejecutando. En este reto, utilizarlo nos permite escapar de la shell restringida y obtener otra shell.

```text
WELCOME TO THE UPPERCASE SHELL
>> $0
```

Una vez que hemos escapado del entorno restringido, podemos iniciar Bash directamente utilizando `/bin/bash`.

```console
$ /bin/bash
bandit33@bandit:~$
```

Ahora tenemos acceso a una shell interactiva normal. Podemos leer el archivo de contraseña de `bandit33` para completar el nivel final.

```console
bandit33@bandit:~$ cat /etc/bandit_pass/bandit33
[REDACTED]
bandit33@bandit:~$
```

## Resumen

- **Archivos y texto:** `ls -la`, `cat`, `file`, `find`, `grep`, `sort`, `uniq`, `strings`, `diff`
- **Codificación y compresión:** `base64`, `tr` (ROT13), `xxd`, `gzip`, `bzip2`, `tar`
- **Redes y SSH:** `ssh -i`, `nc`, `openssl s_client`, `nmap`
- **Privilegios y automatización:** binarios setuid, tareas de cron, scripting en Bash
- **Shells restringidas:** `more` + vim, `$0`
- **Git:** `clone`, `log`, `checkout`, ramas, etiquetas, `push`
