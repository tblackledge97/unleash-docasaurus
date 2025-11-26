# Unleash Stream CLI Device Setup

When the unleash-stream service is running, you can communicate with the service using Unleash-stream-cli commands that allow you to add, remove, start, or stop the streams.

First, ensure that you have access to your Unleash live account and that you have created devices in your profile to mirror your local cameras or streaming devices.

To create a device, follow the [link](https://cloud.unleashlive.com/secure/profile), go to the devices section, and click on "Add Device". This [article](https://knowledge.unleashlive.com/adding-a-device/camera-for-the-first-time) provides more detailed directions for adding a new device for the first time.

Each created device has its unique Stream URL to which you can stream. To see it, navigate to the [stream page](https://cloud.unleashlive.com/secure/live) and click the `Manage` button next to the relevant device.  
This stream URL contains important information about your device that you will use to send your local stream to the Unleash live platform.

Example stream URL looks like this:

```shell
rtmp://stream.unleashlive.com/rtmp/W123a4b5678c9de0?token=fluffy-black-dog-11
```

It contains the Unleash live domain and RTMP parts, followed by the Device ID (which starts with W), and then the generated account token for authorization (using the token parameter, for example `fluffy-black-dog-11`).

These pieces of information will allow us to add the new stream using the unleash-stream CLI.
