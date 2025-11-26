# Unleash Live API Reference

_Last Updated: 2025-11-12_

Welcome to the **Unleash live API suite** — where innovation meets efficiency!  
This page provides links to detailed documentation for each API section and CLI tool.

---

## Available Sections

- [Authentication](authentication.md)
- [Media Drive API](media-drive.md)
- [Flight Logs API](flight-logs.md)
- [Missions API](missions.md)
- [Analytics API](analytics.md)
- [Jobs & Tasks API](user-tasks.md)
- [Unleash Stream CLI](unleash-stream-cli.md)
- [Unleash AI CLI](unleash_ai_cli.md)
- [Error Codes](errors.md)
- [FAQ](faq.md)

---

## Unleash Stream CLI

**Version:** 1.0.0

The **Unleash Stream CLI** is a command-line tool for interacting with the Unleash Live streaming platform.  
Users can manage **RTMP / RTSP / UDP** streams and connect them directly to their Unleash live account.

The CLI is composed of:

- Stream service (runs in the background)
- Command-line management tool

It ensures continuous streaming once configured.

> Additional documentation—prerequisites, installation, device setup, commands, restreaming, stream management, and uninstall/update—can be added in dedicated files.

---

## Error Codes

Unleash Live API uses the following error codes:

| Error Code | Meaning |
|------------|---------|
| **400** | Bad Request — Wrong or missing parameters |
| **403** | Forbidden — Your API key is invalid or access is denied |
| **422** | Validation Failed — Parameter content failed validation |
| **500** | Internal Server Error — A server issue occurred; try again later |
| **503** | Service Unavailable — Server temporarily offline; retry later |

### Example Error Response

```shell
curl -X GET -H "x-api-key: none" https://api.unleashlive.com/v1/analytics/version
```

```python
import urllib3
http = urllib3.PoolManager()
r = http.request('GET', 'https://api.unleashlive.com/v1/analytics/version', headers={'x-api-key': ''})
r.data
```

```json
{"message":"Forbidden"}
```

Standard error messages are returned when an API request is incorrect or incomplete.

---

## FAQ

For common questions, visit:  
➡️ **https://knowledge.unleashlive.com**

For further assistance:  
📨 Email: **support@unleashlive.com**  
📞 Contact Form: **https://unleashlive.com/contact**

