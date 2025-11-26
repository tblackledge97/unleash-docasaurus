# Unleash Stream CLI – Add Stream

Once the devices are created and ready to use, you can begin sending your local streams to Unleash live. The Unleash Stream CLI supports a variety of streams from different devices (RTMP, RTSP, HTTP, UDP) and allows them to run in the background. It also automatically restarts the streams if any issues are encountered during the streaming process.

The Unleash Stream CLI provides the ability to manage multiple streams. To start restreaming, ensure that your camera/stream is accessible and that you have its stream URL. The URL can be in the format of RTMP, RTSP, or HTTP (such as an m3u8 playlist).

---

## Add Stream

To add the stream and start restreaming to a selected Unleash live device, execute:

```shell
unleash-stream-cli add 'SOURCE_URL' -D 'UNLEASHLIVE_DEVICE_STREAM_URL'
```

**Parameters:**

* `SOURCE_URL`: Your local stream URL that you want to restream.
* `UNLEASHLIVE_DEVICE_STREAM_URL`: The URL from the Unleash live Device Management section for the selected device. See [Unleash live Devices](#unleash-live-devices).

---

### Examples of valid source URLs

* `'rtmp://192.168.0.1:1935/main'`
* `'rtsp://username:password@10.0.0.1:443/subStream'`
* `'https://cams.remote.com/cdn/chunks.m3u8'`

> **Note:** Ensure that you put the source URL in quotes (either `'` or `"`) especially when using RTSP with user/password authentication or when the URL contains special characters. The same applies to the Unleash live Device Stream URL parameter.

---

### Verify Stream

The stream should appear on the [Unleash live stream page](https://cloud.unleashlive.com/secure/live) as your created device shortly after adding it via the CLI.
