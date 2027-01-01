# OfflineDevc — CTF Writeups Portfolio

A minimal dark-themed GitHub Pages site showcasing CTF writeups from TryHackMe and HackTheBox.

**Live site:** https://OfflineDevc.github.io

## Writeups Included

| Machine | Platform | Operating System | Difficulty | Key Attack Vectors & Techniques |
|---|---|---|---|---|
| **Skynet** | THM | Linux (Ubuntu) | Easy | Anonymous SMB, SquirrelMail Hydra, Cuppa CMS RFI, Tar Wildcard SUID Rootbash |
| **Daily Bugle** | THM | Linux (CentOS) | Hard | Joomla SQLi (CVE-2017-8917), John Hash Crack, GTFOBins Sudo Yum |
| **Deaddrop** | THM | Linux / AD | Medium | SQLi Auth Bypass, Node.js RCE, APK JADX Reversing, SOCKS Pivot, bloodyAD ACL |
| **Domino** | THM | Linux (Ubuntu) | Medium | NexusCorp Portal IDOR, JWT Tampering, LFI, AES Backup Decrypt, Cron Script Hijack |
| **Mr. Robot CTF** | THM | Linux (Ubuntu) | Medium | Robots.txt Disclosure, WPScan Brute-force, Theme PHP RCE, SUID Nmap Shell |
| **Relevant** | THM | Windows (Server 2016) | Medium | Writable SMB Share, ASPX Reverse Shell, SeImpersonate PrintSpoofer Privesc |
| **Silent Monitor** | THM | Linux (Ubuntu) | Medium | Monitoring Portal SQLi, Command Injection, KeePass KDBX Extraction, Hashcat |
| **Brainpan 1** | THM | Linux (Wine x86) | Hard | 32-bit Stack Buffer Overflow, Immunity Debugger, Mona Gadget, Sudo NOPASSWD |
| **Forward** | THM | Windows (Server 2019 AD) | Medium | BloodHound Recon, Kerberoasting, NetExec Spray, RBCD Machine Takeover |
| **Internal** | THM | Linux (Ubuntu) | Hard | WordPress WPScan, Docker Container Pivot, Jenkins Hydra HTTP-POST, SSH Tunnel |
| **Retro** | THM | Windows (Server 2016) | Hard | WordPress Credential Leak, Theme 404.php RCE, JuicyPotato Token Impersonation |

### PortSwigger Web Security Academy (40 Labs — 2 Apprentice · 35 Practitioner · 3 Expert)

| Lab | Category | Difficulty | Key Attack Vectors & Techniques |
|---|---|---|---|
| **Lab 01: IDOR** | Access Control | Apprentice | Sequential Chat Transcript Enumeration (`x.txt` → `1.txt`) |
| **Lab 02: Multi-Step Access Control** | Access Control | Practitioner | Unprotected `confirmed=true` Confirmation Step Replay (`/admin-roles`) |
| **Lab 03: 2FA Broken Logic** | Authentication | Practitioner | Client-Controlled `verify` Cookie Tampering, 4-Digit OTP Brute Force |
| **Lab 04: Password Reset Poisoning** | Authentication | Practitioner | `X-Forwarded-Host` Middleware Injection, Reset Token Hijack |
| **Lab 05: Insufficient Workflow Validation** | Business Logic | Practitioner | Payment Bypass via Direct `GET /cart/order-confirmation` Replay |
| **Lab 06: Infinite Money Logic Flaw** | Business Logic | Practitioner | `SIGNUP30` + Gift Card Arbitrage Loop via Burp Macros & Intruder |
| **Lab 07: Mass Assignment** | API Security | Practitioner | Hidden `chosen_discount` JSON Injection in `POST /api/checkout` |
| **Lab 08: Server-Side Parameter Pollution** | SSPP / API | Practitioner | `%26field=reset_token` Internal Query Pollution on `/forgot-password` |
| **Lab 09: Multi-Endpoint Race Conditions** | Race Conditions | Practitioner | HTTP/2 Single-Packet Parallel `POST /cart` + `POST /cart/checkout` |
| **Lab 10: Rate Limit Race Conditions** | Race Conditions | Practitioner | Turbo Intruder `Engine.BURP2` Single-Packet Login Brute Force |
| **Lab 11: Blind SQLi (Conditional Errors)** | Injection | Practitioner | Oracle `1/0` Runtime Error Oracle (`500` vs `200`) on `TrackingId` |
| **Lab 12: Blind SQLi (OOB Exfiltration)** | Injection | Practitioner | Oracle `EXTRACTVALUE`/`xmltype` XXE DNS Exfiltration via Collaborator |
| **Lab 13: NoSQL Operator Injection** | Injection | Practitioner | MongoDB `$ne` / `$where` JS Injection, `Object.keys(this)` Enumeration |
| **Lab 14: Blind OS Command Injection (OOB)** | Injection | Practitioner | `nslookup` Command Substitution DNS Exfiltration via Collaborator |
| **Lab 15: Polyglot Web Shell Upload** | File Upload / RCE | Practitioner | `exiftool` JPEG EXIF Comment PHP Injection (`/files/avatars/shell.php`) |
| **Lab 16: Web Shell Upload (Race Condition)** | File Upload / RCE | Expert | Upload-First/Validate-Later Race Window (`POST` vs 9 Parallel `GET`s) |
| **Lab 17: SSRF via Open Redirection** | SSRF | Practitioner | `stockApi` + `/product/nextProduct?path=` Redirect Chain to Internal Admin |
| **Lab 18: SSRF with Whitelist Filter** | SSRF | Expert | URL Parsing Discrepancy (`localhost%2523@stock.weliketoshop.net`) Bypass |
| **Lab 19: Blind XXE via External DTD** | XXE Injection | Practitioner | Malicious External DTD Parameter Entity OOB Exfiltration (`/etc/hostname`) |
| **Lab 20: Path Traversal (Start of Path)** | Path Traversal | Practitioner | Prefix-Only `/var/www/images/` Bypass via `../../../etc/passwd` |
| **Lab 21: JWT Algorithm Confusion** | JWT Attacks | Expert | Exposed `/jwks.json` RSA Key → Forged `HS256` Admin Token |
| **Lab 22: OAuth Token Theft via Open Redirect** | OAuth 2.0 | Practitioner | `redirect_uri` Traversal + `/post/next` → `#access_token` Theft & `/me` API Key |
| **Lab 23: XSS to Bypass CSRF Defenses** | XSS / CSRF | Practitioner | Two-Stage `fetch()` Stored XSS Stealing CSRF Token for Email Takeover |
| **Lab 24: DOM XSS (Web Messages + `JSON.parse`)** | DOM XSS | Practitioner | Unvalidated `postMessage` Listener + `javascript:print()` Sink |
| **Lab 25: CORS Trusted `null` Origin** | CORS | Apprentice | Sandboxed `data:` `<iframe>` Sending `Origin: null` to `/accountDetails` |
| **Lab 26: Server-Side Prototype Pollution** | Prototype Pollution | Practitioner | `__proto__.isAdmin = true` on `/my-account/change-address` → `/admin` |
| **Lab 27: HTTP Request Smuggling** | Request Smuggling | Practitioner | CL.TE Desync Smuggling `POST /post/comment` to Capture Admin Session |
| **Lab 28: Web Cache Deception (Normalization)** | Cache Deception | Practitioner | `/resources/..%2fmy-account?hello` Origin Normalization → Cached API Key |
| **Lab 29: Indirect Prompt Injection** | Web LLM Attacks | Practitioner | Poisoned Product Review Triggering `delete_account` on `carlos` |
| **Lab 30: MCP Session ID Authentication** | MCP Security | Practitioner | Sequential `Mcp-Session-Id` Enumeration (`279692`) → Admin `delete_user` |
| **Lab 31: Private GraphQL Fields Exposure** | GraphQL API | Practitioner | InQL Schema Scan → `getUser(id: 1)` Password Leak → Admin Delete `carlos` |
| **Lab 32: GraphQL Brute Force Bypass** | GraphQL API | Practitioner | 100 Aliased `login` Mutations in Single Request → `carlos` Token |
| **Lab 33: Cross-Site WebSocket Hijacking** | WebSockets | Practitioner | Missing CSRF/Origin Check on `/chat` → Collaborator Chat Exfiltration |
| **Lab 34: Modifying Serialized Data Types** | Deserialization | Practitioner | PHP Type Juggling (`access_token: i:0;`) on `User` Cookie → Admin Takeover |
| **Lab 35: Java Deserialization (Apache Commons)** | Deserialization | Practitioner | `ysoserial` `CommonsCollections4` Gadget Chain → RCE (`rm morale.txt`) |
| **Lab 36: Basic SSTI (Code Context)** | SSTI | Practitioner | Tornado `7*7}}` Escape + `os.popen` RCE (`rm morale.txt`) |
| **Lab 37: SSTI via User-Supplied Objects** | SSTI | Practitioner | Django Context Object Fuzzing (`settings`) → `SECRET_KEY` Leak |
| **Lab 38: Web Cache Poisoning (Unkeyed Header)** | Cache Poisoning | Practitioner | `X-Forwarded-Host` Injection on `GET /` → Malicious `tracking.js` |
| **Lab 39: Parameter Cloaking** | Cache Poisoning | Practitioner | `utm_content` + Rails `;callback=alert(1)` → Poisoned `geolocate.js` |
| **Lab 40: Info Disclosure in Version Control** | Info Disclosure | Practitioner | Exposed `/.git/` Download → `git show` Hard-Coded `ADMIN_PASSWORD` |

## Author Profiles

- [GitHub](https://github.com/OfflineDevc)
- [TryHackMe](https://tryhackme.com/p/Distowel)
- [HackTheBox](https://profile.hackthebox.com/profile/01a11ceb-de8c-7382-a00c-8fab28836ef1)
- [LinkedIn](https://www.linkedin.com/in/kun-poonkasetvatana-4b6317326/)

> All writeups are for educational and security research purposes only. All flags and sensitive credentials are sanitized and redacted.
