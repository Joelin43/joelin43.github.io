+++
title = 'Braindance'
description = 'Cyberpunk-themed Linux machine focused on API enumeration, credential exposure, and privilege escalation through sudo.'
date = '2026-11-26'
difficulty = 'Easy' 
draft = false
featured = false
icon = 'fa-solid fa-brain'
+++
# Objective

Braindance is an easy Linux machine focused on web enumeration, source code analysis, and the exposure of sensitive information through an API.

Privilege escalation is achieved by exploiting an insecure sudo permissions configuration.

## Skills

- Port enumeration.
- Web enumeration.
- JavaScript code analysis.
- API endpoint enumeration.
- Credential exposure.
- Privilege escalation through sudo.

---
# 1. Reconnaissance

## Port scanning

We start by performing an Nmap scan to identify the open ports on the machine.

```
nmap -p- --open -sS --min-rate 5000 -n -Pn 10.130.154.58
```

Once the open ports have been identified, we perform a second scan to obtain more detailed information about the services and their versions.

```
nmap -p 22,80 -sCV 10.130.154.58 -oN nmapscan
```

## Open ports found

|Port|Service|
|---|---|
|22/TCP|SSH|
|80/TCP|HTTP|

After finding an available HTTP service, we begin investigating the web application.

---
# 2. Web enumeration

Upon accessing the website, we find a Braindance shop. At first glance, there is no authentication form or any particularly interesting functionality.

![BrainPage](/images/Writeups/Braindance/Brainpage.png)

For this reason, we proceed to analyze the page's source code in search of information that is not visible through the interface.

## Source code analysis

During the review, we notice that each Braindance is associated with a numerical identifier.

```
<div class="row" id="row-2" data-id="2">
    <button onclick="loadNotes(2)">
        <span class="code">NDX-02</span>
        <span class="name">Chrome Tango</span>
    </button>
</div>
```

When clicking on one of these elements, the `loadNotes()` function is executed with the corresponding identifier as an argument.

At the end of the source code, we find the implementation of this function.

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

The most interesting part of this function is the request made using `fetch()`.

```
const r = await fetch('/api/dance.php?id='+id);
```

This request reveals an API endpoint that receives an identifier through the `id` parameter and returns information about the requested Braindance in JSON format.

## API enumeration

We access the endpoint directly from the browser to see how it works.

```
http://10.130.154.58/api/dance.php?id=2
```

![dancephp](/images/Writeups/Braindance/dancephp.png)

Since the identifiers are numerical, we can manually modify the `id` parameter to check whether other records are accessible.

```
http://10.130.154.58/api/dance.php?id=1
```

When querying the record with identifier 1, we find a note containing credentials for accessing the machine.

The application exposes sensitive information through its API, allowing us to obtain credentials without authentication.

---
# 3. Initial access

Using the credentials obtained during web enumeration, we access the machine through the previously identified SSH service.

```
ssh braindancer@10.130.154.58
```

Once inside the machine, we find the `user.txt` file in the user's home directory.

```
braindancer@braindance-shop:~$ ls
user.txt

braindancer@braindance-shop:~$ cat user.txt
THM{REDACTED}
```

This is how we obtain the first flag of the machine.

---
# 4. Privilege escalation

## Sudo permissions enumeration

Once we have gained access to the system, we check which commands our user can execute with elevated privileges.

```
sudo -l
```

We obtain the following result:

```
User braindancer may run the following commands on braindance-shop:
    (root) NOPASSWD: /usr/bin/vim
```

This configuration indicates that the `braindancer` user can run Vim as root without entering a password.

Vim is a text editor that allows us to open and modify files. By running it with root privileges, we can access files that would normally be restricted to our user.

## Obtaining the root flag

By taking advantage of this configuration, we directly open the file containing the root flag.

```
sudo vim /root/root.txt
```

Since Vim is running with root privileges, we can read the contents of the file and obtain the final flag of the machine.

---
# 5. Conclusion

Braindance demonstrates how the exposure of sensitive information through an API, combined with misconfigured sudo permissions, can compromise the security of a system.

Initial access is achieved through source code analysis and API identifier enumeration, while access to the root flag is obtained by taking advantage of Vim's elevated privileges.

## Identified vulnerabilities

- Credential exposure through an API.
- Insecure sudo permissions configuration.
