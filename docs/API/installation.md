# Unleash Stream CLI Installation

This documentation explains how to install the **Unleash Stream CLI** on Linux systems.

---

## Installation on x86-based Linux

Run the following command to install the CLI:

```shell
wget -O - https://unleash-stream-cli.s3.ap-southeast-2.amazonaws.com/install.sh | bash -s -- install
```

> **Quick Tip:** Click on **shell** at the top right of the documentation to view the script.

---

## Other Platforms

Installers are also available for:

- aarm64 Linux  
- macOS

---

## Post-Installation

The installation script:

1. Downloads the `unleash-stream-cli` binary locally for your system.  
2. Starts the service in **systemd** mode.

Before using `unleash-stream-cli`, ensure that `~/.local/bin/unleash-stream-cli` is included in your system `PATH`.

Check your current PATH:

```shell
echo $PATH
```
