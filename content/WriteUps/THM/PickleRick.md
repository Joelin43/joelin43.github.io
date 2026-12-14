+++
title = 'Pickle Rick'
description = 'Pickle Rick is an easy Linux machine focused on web enumeration, credential exposure, and remote command execution through a web application.'
date = '2026-12-14'
difficulty = 'Easy' 
draft = false
featured = false
icon = 'fa-solid fa-cucumber'
+++
# Objective

The objective is to obtain three ingredients by exploring the file system and taking advantage of insecure sudo permissions.

## Skills

- Web enumeration.
- HTML source code analysis.
- Directory and file enumeration.
- Credential discovery.
- Remote command execution.
- Privilege escalation through sudo.

---

# 1. Reconnaissance

We start by accessing the website through the browser. The main page contains a message from Rick asking us to find three ingredients to turn him back into a human.

![Main Page](/images/Writeups/PickleRick/MainPage.png)

## Source code analysis

We inspect the HTML source code in search of information that is not visible through the interface.

![Source code](/images/Writeups/PickleRick/SourceCode.png)

Inside an HTML comment, we find the following username:

```text
R1ckRul3s
```

---

# 2. Web enumeration

## Directory enumeration

We use Gobuster to discover files and directories within the web application.

```bash
gobuster dir -u http://10.130.153.94 -x php,html,css,js,txt -w /usr/share/seclists/Discovery/Web-Content/common.txt
```

![Gobuster](/images/Writeups/PickleRick/Gobuster.png)

Among the discovered resources, `login.php` and `robots.txt` are particularly interesting.

## Credential discovery

We access the `robots.txt` file and find a string that could be the password associated with the previously discovered username.

![Robots file](/images/Writeups/PickleRick/Robots.png)

```text
Username: R1ckRul3s
Password: Wubbalubbadubdub
```

---

# 3. Initial access

Using the credentials obtained during web enumeration, we authenticate through `login.php`.

After logging in, we find a command panel that allows us to execute commands on the server. We check which user is executing these commands.

```bash
id
```

![Command execution](/images/Writeups/PickleRick/CommandExecution.png)

The commands are executed as `www-data`, confirming that we have remote command execution through the web application.

## Obtaining the first ingredient

We enumerate the current directory and find a file named `Sup3rS3cretPickl3Ingred.txt`.

![Web directory](/images/Writeups/PickleRick/Directory.png)
 

![cat.png](/images/Writeups/PickleRick/cat.png)

If we try to use `cat` the page while say that the command is dissabled.

Since the file is located within the web directory, we can access it directly through the browser.

```text
http://10.130.153.94/Sup3rS3cretPickl3Ingred.txt
```

This is how we obtain the first ingredient.

```text
REDACTED
```

## File system enumeration

We also find a file named `clue.txt`. To read its contents, we use `cp` with `/dev/stdout` as an alternative to `cat`.

```bash
cp clue.txt /dev/stdout
```

![Clue file](/images/Writeups/PickleRick/clue.png)

The message suggests that the remaining ingredients are located elsewhere in the file system.

We list the contents of `/home` to identify the available user directories.

```bash
ls /home
```

![User directories](/images/Writeups/PickleRick/Users.png)

We find the `rick` and `ubuntu` directories. We proceed to investigate Rick's home directory.

```bash
ls -la /home/rick
```

![Rick home directory](/images/Writeups/PickleRick/RickFolder.png)

## Obtaining the second ingredient

Inside Rick's home directory, we find a file named `second ingredients`.

We use the same technique to read its contents. The backslash escapes the space in the filename.

```bash
cp /home/rick/second\ ingredients /dev/stdout
```

This allows us to obtain the second ingredient.

```text
REDACTED
```

---

# 4. Privilege escalation

## Sudo permissions enumeration

Once we have obtained the first two ingredients, we check which commands the current user can execute with elevated privileges.

```bash
sudo -l
```

![Sudo permissions](/images/Writeups/PickleRick/sudol.png)

We find the following permission:

```text
(ALL) NOPASSWD: ALL
```

This configuration allows `www-data` to execute any command through sudo without entering a password.

## Obtaining the third ingredient

Taking advantage of these permissions, we list the contents of the root directory.

```bash
sudo ls -la /root
```

![Root directory](/images/Writeups/PickleRick/RootFolder.png)

We find a file named `3rd.txt`. By executing `cp` with root privileges, we can read the contents of this restricted file.

```bash
sudo cp /root/3rd.txt /dev/stdout
```

We obtain the final ingredient and complete the machine.

```text
REDACTED
```

---

# 5. Conclusion

Pickle Rick demonstrates how exposed credentials, a web command interface, and misconfigured sudo permissions can compromise a Linux system.

Initial access is achieved through web enumeration and credential discovery, while the final ingredient is obtained by executing commands with elevated privileges.

## Identified vulnerabilities

- Credential exposure through publicly accessible web resources.
- Remote command execution through the web application.
- Insecure sudo permissions configuration.
