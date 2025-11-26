# Unleash Stream CLI – List & Manage Streams

From this point on, you can add additional streams for different devices or monitor and check the status of the currently running ones. To do so, run:

```shell
unleash-stream-cli list
```

This command will provide information about the status of the currently added streams and also allow for direct management if needed.

This command will return the following information:

* source URL
* destination URL
* streaming process log file path
* PID of the streaming process
* status (running, stopped, failed)
* number of failed attempts (Unleash Stream CLI will stop retrying after 5 failed attempts to restream)

To gain more insight into the status of the stream or troubleshoot any issues, it is helpful to examine the streaming process log file. Any networking problems or stream stability issues should be evident from the information provided in the log file.

If you encounter any difficulties that cannot be easily resolved, please reach out to Unleash live Support at [support@unleashlive.com](mailto:support@unleashlive.com) or directly contact your Unleash live Account Manager.

---

## Additional Stream Management

For additional management of the streams, it is possible to:

* stop
* start previously added but stopped or failed streams
* remove added streams from the list after stopping

To manage the streams, you need to provide the Unleashlive Device ID when calling the corresponding `unleash-stream-cli` methods. The Unleashlive Device ID can be obtained from the device configuration view on the stream page of your Unleashlive account. It is in the format of `WXXXXXXXXXXXXXXX`, where 'W' is followed by 15 lowercase alphanumeric characters.

To find the Unleashlive Device ID, refer to the fragment provided here: [Unleash live Devices.](#unleash-live-devices)

---

### Example: Stop a Stream

To stop the device `W123a4b5678c9de0` from streaming, use:

```shell
unleash-stream-cli stop 'W123a4b5678c9de0'
```
