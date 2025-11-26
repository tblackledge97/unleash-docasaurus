# Analytics API

## Description

This API exposes Unleash live **read-only** endpoints, allowing developers and users to retrieve AI-generated analytics data.

API access is an optional addon — please contact your account manager for more information or to request a demo.

---

## Base URL

```
https://api.unleashlive.com/v1
```

---

## Headers

All requests require the following header:

| Header      | Required | Description                      |
| ----------- | -------- | -------------------------------- |
| `x-api-key` | Yes      | Your individual customer API key |

### Example usage

=== "Shell"
```bash
curl -X GET -H "x-api-key: <API-KEY>" <URL>
```

=== "Python"
```python
import urllib3
http = urllib3.PoolManager()
r = http.request('GET', '<ENDPOINT>', headers={'x-api-key': '<API-KEY>'})
print(r.data)
```

---

## Parameters

### Variables

| Name                 | Type    | Required | Description              | Example          |
| -------------------- | ------- | -------- | ------------------------ | ---------------- |
| deviceId             | string  | Yes      | Unique device ID         | Wabcdb35be35bb72 |
| unixUTCTimeStampFrom | integer | Yes      | Unix epoch (ms)          | 1597630156000    |
| unixUTCTimeStampTo   | integer | Yes      | Unix epoch (ms)          | 1597630156000    |
| pageNumber           | integer | Yes      | Page number (starts at 1) | 1                |

> **Note:** Responses are paginated starting from page **1**.

---

# Endpoints

## Version

Retrieve the current API version.

**Request:**  
`GET /analytics/version`

=== "Shell"
```bash
curl -X GET -H "x-api-key: <API-KEY>" https://api.unleashlive.com/v1/analytics/version
```

=== "Python"
```python
import urllib3
http = urllib3.PoolManager()
r = http.request('GET', 'https://api.unleashlive.com/v1/analytics/version', headers={'x-api-key': '<API-KEY>'})
print(r.data)
```

**Response:**
```json
{"1.0.1"}
```

---

## Devices

Retrieve all valid devices for a given API key.

**Request:**  
`GET /analytics/devices`

=== "Shell"
```bash
curl -X GET -H "x-api-key: <API-KEY>" https://api.unleashlive.com/v1/analytics/devices
```

=== "Python"
```python
import urllib3
http = urllib3.PoolManager()
r = http.request('GET', 'https://api.unleashlive.com/v1/analytics/devices', headers={'x-api-key': '<API-KEY>'})
print(r.data)
```

**Response:**
```json
["Wb8fabc31378ce07","W022abc5be35bb72","Weea288bc1faaddd"]
```

---

## Sessions

Retrieve all sessions for the authenticated API key.

**Request:**  
`GET /analytics/sessions`

=== "Shell"
```bash
curl -X GET -H "x-api-key: <API-KEY>" https://api.unleashlive.com/v1/analytics/sessions
```

=== "Python"
```python
import urllib3
http = urllib3.PoolManager()
r = http.request('GET', 'https://api.unleashlive.com/v1/analytics/sessions', headers={'x-api-key': '<API-KEY>'})
print(r.data)
```

**Response:**
```json
["1595418530512","1595452859625","1595492155987"]
```

---

## Size-Optimized Data

Retrieve raw analytics data between two timestamps.

**Request:**  
`GET /analytics/{deviceId}/{unixUTCTimeStampFrom}/{unixUTCTimeStampTo}/{pageNumber}`

=== "Shell"
```bash
curl -X GET \
  -H "x-api-key: <API-KEY>" \
  https://api.unleashlive.com/v1/analytics/{deviceId}/{unixUTCTimeStampFrom}/{unixUTCTimeStampTo}/{pageNumber}
```

=== "Python"
```python
import urllib3
http = urllib3.PoolManager()
url = "https://api.unleashlive.com/v1/analytics/{deviceId}/{unixUTCTimeStampFrom}/{unixUTCTimeStampTo}/{pageNumber}"
r = http.request('GET', url, headers={'x-api-key': '<API-KEY>'})
print(r.data)
```

**Response:**
```json
{
  "keys": ["class_name","count","device_id","frame_number","model_id","session_id","source_file_name","timestamp"],
  "total_num_pages": 1,
  "data": [
    ["person",1,"Wabcdb35be35bb72",110251,"starter-ai","1597622730877","Wabcdb35be35bb72?token=sneaky-firefox-288","2020-08-17T02:08:49.000Z"],
    ["person",3,"Wabcdb35be35bb72",110252,"starter-ai","1597622730878","Wabcdb35be35bb72?token=sneaky-firefox-288","2020-08-17T02:08:49.000Z"]
  ]
}
```

### Response Fields

| Field           | Type           | Description                       |
| --------------- | -------------- | --------------------------------- |
| keys            | list of string | Keys used in the `data` array     |
| total_num_pages | integer        | Number of available pages         |
| data            | list           | Analytics result rows             |

---

## Tableau-Formatted Data

Retrieve analytics data formatted for Tableau.

**Request:**  
`GET /analytics/tableau/{deviceId}/{unixUTCTimeStampFrom}/{unixUTCTimeStampTo}/{pageNumber}`

=== "Shell"
```bash
curl -X GET \
  -H "x-api-key: <API-KEY>" \
  https://api.unleashlive.com/v1/analytics/tableau/{deviceId}/{unixUTCTimeStampFrom}/{unixUTCTimeStampTo}/{pageNumber}
```

=== "Python"
```python
import urllib3
http = urllib3.PoolManager()
url = "https://api.unleashlive.com/v1/analytics/tableau/{deviceId}/{unixUTCTimeStampFrom}/{unixUTCTimeStampTo}/{pageNumber}"
r = http.request('GET', url, headers={'x-api-key': '<API-KEY>'})
print(r.data)
```

**Response:**
```json
{
  "total_num_pages": 1,
  "data": [
    {
      "timestamp": "2020-08-17T02:08:49.000Z",
      "class_name": "person",
      "count": 1,
      "device_id": "Wabcdb35be35bb72",
      "source_file_name": "Wabcdb35be35bb72?token=sneaky-firefox-288",
      "frame_number": 110251,
      "model_id": "starter-ai",
      "session_id": "1597622730877"
    },
    {
      "timestamp": "2020-08-17T02:08:49.000Z",
      "class_name": "truck",
      "count": 1,
      "device_id": "Wabcdb35be35bb72",
      "source_file_name": "Wabcdb35be35bb72?token=sneaky-firefox-288",
      "frame_number": 110252,
      "model_id": "starter-ai",
      "session_id": "1597622730877"
    }
  ]
}
```

### Response Fields

| Field           | Type    | Description                                 |
| --------------- | ------- | ------------------------------------------- |
| total_num_pages | integer | Number of pages available                    |
| data            | list    | Tableau-formatted analytics records         |
