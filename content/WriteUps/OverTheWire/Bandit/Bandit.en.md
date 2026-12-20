+++
title = 'Bandit'
description = 'OverTheWire Bandit wargame, levels 0 to 33'
date = '2026-10-27'
difficulty = 'Easy'   # Easy | Medium | Hard | Insane
draft = false
featured = false
icon = 'fa-solid fa-ghost'
+++

[Bandit](https://overthewire.org/wargames/bandit/) is a beginner-friendly wargame from OverTheWire that teaches the Linux command line and some basic security concepts, one SSH login at a time. This writeup covers levels 0 to 33.

The passwords are redacted on purpose (`[REDACTED]`): the commands and the reasoning are all here, but the solutions are not handed out.

## Level 0

The goal of this level is for you to log into the game using SSH.

For this level all we have to do is connect to the user **bandit0** using SSH.

```console
$ ssh bandit0@bandit.labs.overthewire.org -p 2220
```

Once we connect it asks for a password, which is **bandit0**.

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

We see a **readme** file and read it.

```console
$ cat readme
[...]
[REDACTED]
```

## Level 1 → 2

The goal for this level is to read a file with a **minus sign** for the name.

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

To read it we use `cat` with a path. A bare `cat -` would read from standard input, so we prefix the name with `./`.

```console
bandit1@bandit:~$ cat ./-
[REDACTED]
```

## Level 2 → 3

The goal for this level is to read a file whose name contains spaces.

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

To read a file with spaces in its name we wrap the name in quotes. The `./` prefix is still needed because the name starts with dashes, which `cat` would otherwise treat as options.

```console
bandit2@bandit:~$ cat "./--spaces in this filename--"
[REDACTED]
```

## Level 3 → 4

The goal for this level is to find a hidden file in the **inhere** directory.

```console
bandit3@bandit:~$ cd inhere/
```

Hidden files start with a dot. To list them we use the `-a` option of `ls`.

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

## Level 4 → 5

The goal for this level is to find the only human-readable file in the **inhere** directory.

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

The `file` command tells us what type of data a file contains.

To check all the files at once we use the wildcard `*`. The only one reported as ASCII text is the one that contains the password. Note the `./` prefix again, because the names start with a dash.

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

## Level 5 → 6

The goal for this level is to find a file somewhere under the **inhere** directory that has all of the following properties:

- human-readable
- 1033 bytes in size
- not executable

```console
bandit5@bandit:~/inhere$ ls
maybehere00  maybehere03  maybehere06  maybehere09  maybehere12  maybehere15  maybehere18  maybehere01  maybehere04  maybehere07  maybehere10  maybehere13  maybehere16  maybehere19  maybehere02  maybehere05  maybehere08  maybehere11  maybehere14  maybehere17
```

We can use the `find` command to search with some specific parameters.

- `-type f`: only regular files.
- `-size 1033c`: files of exactly 1033 bytes (the `c` suffix means bytes).
- `! -executable`: excludes executable files.

```console
bandit5@bandit:~/inhere$ find . -type f -size 1033c ! -executable
./maybehere07/.file2
bandit5@bandit:~/inhere$ cat maybehere07/.file2
[REDACTED]
```

## Level 6 → 7

The goal for this level is to find a file stored **somewhere on the server** that has all of the following properties:

- owned by user bandit7
- owned by group bandit6
- 33 bytes in size

We use `find` again, with different parameters:

- `find /`: start searching from the root directory.
- `-user bandit7`: the file owner.
- `-group bandit6`: the group the file belongs to.
- `-size 33c`: the size of the file (33 bytes).
- `2>/dev/null`: discards error messages  "Permission denied".

```console
bandit6@bandit:~$ find / -user bandit7 -group bandit6 -size 33c 2>/dev/null
/var/lib/dpkg/info/bandit7.password
```

```console
bandit6@bandit:~$ cat /var/lib/dpkg/info/bandit7.password
[REDACTED]
```

## Level 7 → 8

The password for the next level is stored in the file **data.txt** next to the word **millionth**.

We filter the file with `grep`, looking for the word **`millionth`**.

```console
bandit7@bandit:~$ cat data.txt | grep 'millionth'
millionth       [REDACTED]
```

## Level 8 → 9

The password for the next level is stored in the file **data.txt** and is the only line of text that occurs only once.

- `sort`: sorts the lines alphabetically, so identical lines end up next to each other.

- `uniq -u`: prints only the lines that are not repeated. It only compares adjacent lines, which is why we sort first.

```console
bandit8@bandit:~$ cat data.txt | sort | uniq -u
[REDACTED]
bandit8@bandit:~$
```

## Level 9 → 10

The password for the next level is stored in the file **data.txt** in one of the few human-readable strings, preceded by several ‘=’ characters.

We use **`strings`** to extract the human-readable text and then filter with **`grep`**, searching for the `==` sequence.

```console
bandit9@bandit:~$ cat data.txt | strings | grep '=='
^========== the
========== password
========== is
========== [REDACTED]
```

## Level 10 → 11

The password for the next level is stored in the file **data.txt**, which contains base64 encoded data.

To decode it we use **`base64 -d`**.

```console
bandit10@bandit:~$ cat data.txt | base64 -d
The password is [REDACTED]
bandit10@bandit:~$
```

## Level 11 → 12

The goal for this level is to decode the contents of `data.txt`, which has been obfuscated using **ROT13**.

ROT13 replaces each letter with the one 13 positions further in the alphabet. Since the alphabet has 26 letters, applying it twice returns the original text. We can use `tr` to translate the characters and recover it.

```console
bandit11@bandit:~$ cat data.txt | tr 'A-Za-z' 'N-ZA-Mn-za-m'
The password is [REDACTED]
```

## Level 12 → 13

The goal for this level is to recover the password from `data.txt`. The file is a hexdump of a file that has been repeatedly compressed and archived using different formats (`gzip`, `bzip2`, `tar`).

First, we create a temporary directory with `mktemp -d` and work there, since we can't write in our home directory.

```console
bandit12@bandit:~$ mktemp -d
/tmp/tmp.UGioqucwZo
bandit12@bandit:~$ cd /tmp/tmp.UGioqucwZo
bandit12@bandit:/tmp/tmp.UGioqucwZo$ cp ~/data.txt .
```

We convert the hexdump back to binary with `xxd -r`.

```console
bandit12@bandit:/tmp/tmp.UGioqucwZo$ xxd -r data.txt data
bandit12@bandit:/tmp/tmp.UGioqucwZo$ file data
data: gzip compressed data, was "data2.bin", last modified: Sat Sep 26 21:52:56 2026, max compression, from Unix
```

At each step we identify the format with `file` and decompress accordingly. `gzip` and `bzip2` refuse to work on files without their usual extension, so we rename the file first (`.gz`, `.bz2`). `tar` doesn't care about the extension. The names stored inside the archives (`data5.bin`, `data6.bin`...) say nothing about the real format, so we always trust `file`.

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

### tar archive

```console
bandit12@bandit:/tmp/tmp.UGioqucwZo$ mv data4 data4.tar
bandit12@bandit:/tmp/tmp.UGioqucwZo$ tar -xvf data4.tar
data5.bin
bandit12@bandit:/tmp/tmp.UGioqucwZo$ file data5.bin
data5.bin: POSIX tar archive (GNU)
```

We repeat the process until we find the ASCII text file.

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

The full chain of formats was:

`hexdump → gzip → bzip2 → gzip → tar → tar → bzip2 → tar → gzip → ASCII text`

```console
bandit12@bandit:/tmp/tmp.UGioqucwZo$ cat data8
The password is [REDACTED]
```

## Level 13 → 14

The goal for this level is to use a private SSH key to connect to the next user.

We can see that the `sshkey.private` file contains an **OpenSSH private key**. Instead of using a password, we can use this key to authenticate as `bandit14`.

```console
bandit13@bandit:~$ ls
HINT  sshkey.private

bandit13@bandit:~$ cat sshkey.private
-----BEGIN OPENSSH PRIVATE KEY-----
b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAABlwAAAAdzc2gtcn
[...]
-----END OPENSSH PRIVATE KEY-----
```

We copy the contents of the key into a file on our own machine (`ssh1314`), restrict its permissions to `0600` (SSH refuses keys that other users can read) and connect as `bandit14` with the `-i` option.

```console
$ chmod 0600 ssh1314
$ ssh -i ssh1314 bandit14@bandit.labs.overthewire.org -p 2220
```

```console
bandit14@bandit:~$ cat /etc/bandit_pass/bandit14
[REDACTED]
```

## Level 14 → 15

The goal for this level is to send the current password to a service running on **localhost** on port `30000`.

For this we can use `nc` (Netcat), which allows us to establish a connection to a TCP port and send data to the service.

```console
bandit14@bandit:~$ nc localhost 30000
[REDACTED]
Correct!
[REDACTED]
```

## Level 15 → 16

The goal for this level is similar to the previous one, but this time the service requires an **SSL/TLS connection**.

We can use `openssl s_client` to connect to the service and establish the encrypted connection.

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

- `openssl`: command-line tool for the OpenSSL library.
- `s_client`: subcommand that acts as an SSL/TLS client.
- `-connect localhost:30001`: the host and port to connect to. A service speaking SSL/TLS is expected on that port.

Once connected, we type the current password and the server answers with the next one.

## Level 16 → 17

The goal for this level is to find which port in the range `31000-32000` is running the service we need.

We can use **Nmap** to scan the specified range of ports on `localhost`. Once we find the open ports, we have to determine which one is using SSL and provides the private SSH key.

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

Two of the ports speak SSL. Port `31518` simply echoes back what we send, so `31790` is the one we need.

```console
bandit16@bandit:~$ echo "[REDACTED]" | ncat --ssl localhost 31790
Correct!
-----BEGIN OPENSSH PRIVATE KEY-----
b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAABlwAAAAdzc2gtcn
[...]
-----END OPENSSH PRIVATE KEY-----
```

We save the returned key to a file (`ssh1617`), set its permissions to `0600` and log in as `bandit17`.

```console
$ chmod 0600 ssh1617
$ ssh -i ssh1617 bandit17@bandit.labs.overthewire.org -p 2220
```

## Level 17 → 18

The goal for this level is to find the password that has changed between `passwords.old` and `passwords.new`.

We can use the `diff` command to compare both files. It shows the exact line that was removed and the line that replaced it.

```console
bandit17@bandit:~$ ls
passwords.new  passwords.old
```

In the output, `<` marks the line from `passwords.old` and `>` the line from `passwords.new`, so the new password is the line starting with `>`.

```console
bandit17@bandit:~$ diff passwords.old passwords.new
42c42
< [REDACTED]
---
> [REDACTED]
bandit17@bandit:~$
```

## Level 18 → 19

The goal for this level is to read the password from the `readme` file.

The difficulty is that the `.bashrc` configuration logs the user out immediately after connecting. Because of this, we need to execute a command directly when establishing the SSH connection.

Passing a command makes SSH run `sh` directly instead of starting the interactive login shell, so the logout in `.bashrc` never runs. The `-t` option forces a pseudo-terminal, which gives us a usable prompt. (Running the command directly, e.g. `ssh bandit18@bandit.labs.overthewire.org -p 2220 cat readme`, would also work.)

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

## Level 19 → 20

The goal for this level is to use the `bandit20-do` program to execute a command as the user `bandit20`.

The file has the **setuid** permission enabled, which means that when it is executed, it runs with the permissions of its owner instead of the permissions of the current user.

We can first use `whoami` to verify which user the program executes commands as, and then use it to read the password file belonging to `bandit20`.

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

## Level 20 → 21

The goal for this level is to use the `suconnect` program to communicate with a service listening on a port.

The program expects a port number as an argument. It connects to that port and checks whether the password received from the service matches the current password.

We can use `nc` to create a listening service locally and send the current password to it.

```console
bandit20@bandit:~$ echo "[REDACTED]" | nc -lp 1234 &
[1] 96

bandit20@bandit:~$ ./suconnect 1234
Read: [REDACTED]
Password matches, sending next password
[REDACTED]
[1]+  Done             echo "[REDACTED]" | nc -lp 1234
```

## Level 21 → 22

The goal for this level is to take advantage of a **cron job** that periodically executes a script as the user `bandit22`.

First, we inspect the cron configuration to find which script is being executed. Then, we inspect that script to understand where it stores the password.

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

## Level 22 → 23

The goal for this level is again related to a **cron job**, but this time the script dynamically generates the name of the file where the password is stored.

We first inspect the cron configuration and the script being executed. The script uses `whoami` to obtain the username and then creates an MD5 hash from a specific string containing that username.

To obtain the file containing the password for `bandit23`, we can reproduce the same calculation with `md5sum`.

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

## Level 23 → 24

The goal of this level is to take advantage of a **cron job** that periodically executes scripts as the user `bandit24`.

First, we inspect the cron configuration to identify the script that runs periodically. Then we examine the script to understand how it works.

The script searches for files in `/var/spool/bandit24/foo`. If it finds a regular file owned by `bandit23`, it executes that file as `bandit24` and then deletes it.

This allows us to create our own script and place it in that directory. When the cron job executes our script, it will run with the permissions of `bandit24`, allowing us to read the password file and save its contents in a temporary file.

```console
bandit23@bandit:~$ cat /etc/cron.d/cronjob_bandit24
@reboot bandit24 /usr/bin/cronjob_bandit24.sh &> /dev/null
* * * * * bandit24 /usr/bin/cronjob_bandit24.sh &> /dev/null
```

The configuration shows that the script runs every minute. We can now inspect its contents to understand the conditions under which our script will be executed.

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

The important part is that the script executes files owned by `bandit23` from the `bandit24` spool directory. We can exploit this behavior by creating a script that copies the next user's password to a place we can read.

First, we create a temporary directory where the output will be stored. Its permissions must allow `bandit24` to write there and us to read the result afterwards.

```console
bandit23@bandit:~$ mktemp -d
/tmp/tmp.F0w3BA08JX
bandit23@bandit:~$ cd /tmp/tmp.F0w3BA08JX
bandit23@bandit:/tmp/tmp.F0w3BA08JX$ chmod 777 ./
```

Then we write the script (`script.sh`). It copies the password of `bandit24` into our directory and makes the file readable.

```bash
#!/bin/bash

cat /etc/bandit_pass/bandit24 > /tmp/tmp.F0w3BA08JX/passwd.txt

chmod 667 /tmp/tmp.F0w3BA08JX/passwd.txt
```

We make the script executable and copy it into the directory monitored by the cron job.

```console
bandit23@bandit:/tmp/tmp.F0w3BA08JX$ chmod 777 script.sh
bandit23@bandit:/tmp/tmp.F0w3BA08JX$ cp script.sh /var/spool/bandit24/foo/
```

The cron job runs every minute, so we may have to wait a little. After that, we can read the file containing the password for `bandit24`.

```console
bandit23@bandit:/tmp/tmp.F0w3BA08JX$ ls
passwd.txt  script.sh
bandit23@bandit:/tmp/tmp.F0w3BA08JX$ cat passwd.txt
[REDACTED]
```

## Level 24 → 25

The goal of this level is to find the password for `bandit25`, which is protected by a four-digit PIN.

The service listening on port `30002` expects the current password of `bandit24` and the correct PIN on the same line, separated by a space.

Since the PIN can range from `0000` to `9999`, we can automate the process with a Bash script. We use `seq -w` to generate every possible combination while preserving leading zeros, and `echo` to print the password and each PIN.

Finally, we pipe all the combinations to the service using `nc`. The service checks each attempt and returns the next password when the correct PIN is found.

```bash
#!/bin/bash

for i in $(seq -w 0000 9999); do
        echo "[REDACTED] $i"
done | nc localhost 30002
```

We save the script as `script.sh` (with `[REDACTED]` standing for the `bandit24` password) and run it. The service receives every possible PIN until it finds the correct one.

The output is very noisy, so we filter out the wrong attempts with `grep -v Wrong`.

```console
bandit24@bandit:/tmp/tmp.yBOc3f4XQe$ sh script.sh | grep -v Wrong
I am the pincode checker for user bandit25. Please enter the password for user bandit24 and the secret pincode on a single line, separated by a space.
Correct! The password of user bandit25 is `[REDACTED]`
```

## Level 25 → 26

The goal of this level is to log in as `bandit26`. We don't have a password this time, but the home directory of `bandit25` contains a private SSH key.

```console
bandit25@bandit:~$ ls
bandit26.sshkey
```

If we try to use it, the connection is closed right away. To understand why, we check which **login shell** is configured for `bandit26` in `/etc/passwd` (it is the last field of the line). Instead of a standard interactive shell, the account uses `/usr/bin/showtext`.

```console
bandit25@bandit:~$ grep bandit26 /etc/passwd
bandit26:x:11026:11026:bandit level 26:/home/bandit26:/usr/bin/showtext
```

Next, we examine the script to understand what happens when the account is accessed.

```console
bandit25@bandit:~$ cat /usr/bin/showtext
#!/bin/sh

export TERM=linux

exec more ~/text.txt
exit 0
```

The script sets the terminal type and uses `more` to display `text.txt`. Because of `exec`, `more` replaces the shell process, so when it reaches the end of the file the session closes. That is why we are kicked out immediately.

```console
bandit25@bandit:~$ ssh -i bandit26.sshkey bandit26@localhost -p 2220
[...]
Connection to localhost closed.
```

`more` only waits for input when the text doesn't fit on the screen. So we **shrink the terminal window** until it is just a few lines tall and connect again with the same command. This time `more` stops at a `--More--` prompt instead of exiting.

From there, we can escape to a shell:

1. Press `v` at the `--More--` prompt. `more` opens the file in the default editor, **vim**.
2. Inside vim, set the shell that vim will use. By default it would use the user's login shell, which is `showtext`, and we would be thrown out again:

   ```vim
   :set shell=/bin/bash
   ```

3. Then we launch it:

   ```vim
   :shell
   ```

We now have a normal Bash session as `bandit26`. We can enlarge the terminal again and read the password file.

```console
bandit26@bandit:~$ cat /etc/bandit_pass/bandit26
[REDACTED]
```

Keep this shell open: the next level starts from this same session.

## Level 26 → 27

The goal of this level is to use the `bandit27-do` program to execute commands with the permissions of the user `bandit27`.

First, we list the files in the current directory. We can then use the program to execute the `id` command and verify which user permissions are applied during execution.

```console
bandit26@bandit:~$ ls
bandit27-do  text.txt
```

The output of `id` shows that the effective user ID (`euid`) belongs to `bandit27`, even though our current account is `bandit26`.

```console
bandit26@bandit:~$ ./bandit27-do id
uid=11026(bandit26) gid=11026(bandit26) euid=11027(bandit27) groups=11026(bandit26)
```

This means that the program allows us to execute commands with the privileges of `bandit27`. We can use it to read the password file belonging to that user.

```console
bandit26@bandit:~$ ./bandit27-do cat /etc/bandit_pass/bandit27
[REDACTED]
bandit26@bandit:~$
```

## Level 27 → 28

The goal of this level is to retrieve the password for `bandit28` from a remote Git repository.

We clone the repository using `git clone` and the SSH address provided by the challenge. The repository is hosted on the Bandit server and uses port `2220`.

```bash
git clone ssh://bandit27-git@bandit.labs.overthewire.org:2220/home/bandit27-git/repo
```

Once the repository has been cloned, we enter the resulting directory and list its contents. The repository contains a `README` file with information about the next level.

```console
$ ls
README
```

We read the file to retrieve the password.

```console
$ cat README
The password to the next level is: [REDACTED]
```

## Level 28 → 29

The goal of this level is to find the password for `bandit29` in a Git repository.

We begin by cloning the repository and examining the `README.md` file. It contains information about the next level, but the password has been replaced with placeholder text.

```bash
git clone ssh://bandit28-git@bandit.labs.overthewire.org:2220/home/bandit28-git/repo
```

We inspect the file to see what information is available.

```console
$ cat README.md

# Bandit Notes
Some notes for level29 of bandit.

## credentials

- username: bandit29
- password: xxxxxxxxxx
```

The password is no longer visible in the current version of the file. However, Git stores a history of changes, which means that an earlier version may still contain the original password.

We can use `git log` to inspect the repository's commit history and identify a previous commit that modified the file.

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

The commit named `add missing data` appears to be an earlier version that may contain the original credentials. We can use `git checkout` with its commit hash to inspect that version.

```console
$ git checkout fac3dcdd94f71fb2d3286d6531d4b8523ec64d30
Note: switching to 'fac3dcdd94f71fb2d3286d6531d4b8523ec64d30'.
[...]
```

After switching to the earlier commit, we read the file again.

```console
$ cat README.md
# Bandit Notes
Some notes for level29 of bandit.

## credentials

- username: bandit29
- password: [REDACTED]
```

The previous version contains the password that was removed from the latest commit.

## Level 29 → 30

The goal of this level is to find the password for `bandit30` in a Git repository.

We clone the repository and inspect the `README.md` file. Unlike the previous level, the file does not contain a usable password. Instead, it explicitly indicates that there are no passwords in the current version.

```bash
git clone ssh://bandit29-git@bandit.labs.overthewire.org:2220/home/bandit29-git/repo
```

We check the contents of the file.

```console
$ cat README.md
# Bandit Notes
Some notes for level30 of bandit.

## credentials

- username: bandit30
- password: <no passwords in production!>
```

Git repositories can contain several branches, each representing a different line of development. The password may be present in a branch other than `master`.

We use `git branch -a` to list all local and remote branches. The output shows a remote branch called `dev`, which we can inspect.

```console
$ git branch -a
* master
  remotes/origin/HEAD -> origin/master
  remotes/origin/dev
  remotes/origin/master
  remotes/origin/sploits-dev
```

We switch to the `dev` branch and examine the file again.

```console
$ git switch dev
branch 'dev' set up to track 'origin/dev'.
Switched to a new branch 'dev'
```

The new branch contains a different version of the README, which includes the password.

```console
$ cat README.md
# Bandit Notes
Some notes for level30 of bandit.

## credentials

- username: bandit30
- password: [REDACTED]
```

## Level 30 → 31

The goal of this level is to find the password for `bandit31` in the Git repository.

We clone the repository and inspect the `README.md` file. The file does not contain the password, so we need to look for other Git objects that might hold useful information.

```bash
git clone ssh://bandit30-git@bandit.labs.overthewire.org:2220/home/bandit30-git/repo
```

The README contains only a short message and does not provide the credentials.

```console
$ cat README.md
just an epmty file... muahaha
```

Git tags can point to specific objects or versions of a repository. We can list the available tags with `git tag` and investigate any that look relevant.

```console
$ git tag
secret
```

The repository contains a tag named `secret`. We use `git show` to display the object referenced by this tag.

```console
$ git show secret
[REDACTED]
```

The output contains the password for the next level.

## Level 31 → 32

The goal of this level is to push a file to the remote Git repository with a specific name and content.

The `README.md` file provides the requirements: the file must be named `key.txt`, contain the text `May I come in?`, and be pushed to the `master` branch.

We first clone the repository.

```bash
git clone ssh://bandit31-git@bandit.labs.overthewire.org:2220/home/bandit31-git/repo
```

We read the README to understand the requirements.

```console
$ cat README.md
This time your task is to push a file to the remote repository.

Details:
    File name: key.txt
    Content: 'May I come in?'
    Branch: master
```

We create the required file with the specified content.

```bash
echo "May I come in?" > key.txt
```

Next, we use `git add -f` to force Git to add the file. This is useful when a file is excluded by the repository's ignore rules.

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

After committing and pushing the file to the remote repository, the server accepts the submission and returns the password for the next level.

## Level 32 → 33

The goal of this level is to escape from a restricted shell that converts the commands we enter to uppercase.

When we log in, we are presented with a special shell that displays the message `WELCOME TO THE UPPERCASE SHELL`. Normal commands may not work as expected because the shell transforms the input before executing it.

The key is to enter `$0`. In a shell, `$0` normally represents the name or path of the currently running shell or script. In this challenge, using it allows us to escape the restricted shell and obtain another shell.

```text
WELCOME TO THE UPPERCASE SHELL
>> $0
```

Once we have escaped the restricted environment, we can start Bash directly using `/bin/bash`.

```console
$ /bin/bash
bandit33@bandit:~$
```

We now have access to a normal interactive shell. We can read the password file for `bandit33` to complete the final level.

```console
bandit33@bandit:~$ cat /etc/bandit_pass/bandit33
[REDACTED]
bandit33@bandit:~$
```

## Summary

- **Files and text:** `ls -la`, `cat`, `file`, `find`, `grep`, `sort`, `uniq`, `strings`, `diff`
- **Encodings and compression:** `base64`, `tr` (ROT13), `xxd`, `gzip`, `bzip2`, `tar`
- **Networking and SSH:** `ssh -i`, `nc`, `openssl s_client`, `nmap`
- **Privileges and automation:** setuid binaries, cron jobs, Bash scripting
- **Restricted shells:** `more` + vim, `$0`
- **Git:** `clone`, `log`, `checkout`, branches, tags, `push`
