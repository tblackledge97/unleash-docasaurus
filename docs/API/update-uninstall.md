# Unleash Stream CLI Update and Uninstall

Unleash live support team will contact you when there is a new update being released.

To update an existing installation of Unleash Stream CLI, you can use the same installation script but with changed parameters.

```shell
wget -O - https://unleash-stream-cli.s3.ap-southeast-2.amazonaws.com/linux-x86/install.sh | bash -s -- update
```

Keep in mind, this will stop and remove currently running streams and will restart the Unleash Stream service.

To completely uninstall Unleash Stream CLI you can run:

```shell
wget -O - https://unleash-stream-cli.s3.ap-southeast-2.amazonaws.com/linux-x86/install.sh | bash -s -- uninstall
```

For any extra assistance, you can also [contact us here](https://unleashlive.com/contact) or you can email us at [support@unleashlive.com](mailto:support@unleashlive.com).
