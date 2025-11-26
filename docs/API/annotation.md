# Annotation API

## Description

The Annotation API allows you to access AI-generated annotation data collected during inspections.  
This documentation outlines the endpoints, their parameters, and how to interact with them.

---

## Authentication

To authorize your request, include your API key in the `Authorization` header:

=== "Shell"
```bash
curl "https://api.unleashlive.com/v1/inspections" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

=== "Python"
```python
import requests

headers = {
    "Authorization": "Bearer YOUR_API_KEY"
}

r = requests.get("https://api.unleashlive.com/v1/inspections", headers=headers)
print(r.json())
```

> **Replace `YOUR_API_KEY` with your actual API key.**

Unleash Live uses API keys for authentication.  
The header format is:

```
Authorization: Bearer YOUR_API_KEY
```

!!! note
    You must replace `YOUR_API_KEY` with your personal API key.

---

# Endpoints

## Get All Inspections

Retrieve a list of all inspections available in the account.

**Request:**  
`GET https://api.unleashlive.com/v1/analytics/inspections`

=== "Shell"
```bash
curl "https://api.unleashlive.com/v1/analytics/inspections" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

=== "Python"
```python
import requests

url = "https://api.unleashlive.com/v1/analytics/inspections"
headers = {"Authorization": "Bearer YOUR_API_KEY"}

response = requests.get(url, headers=headers)
print(response.json())
```

**Response:**
```json
[
  {
    "id": "inspection1",
    "name": "Inspection 1",
    "teamId": "team123",
    "folderId": "folder456",
    "createdAt": 1631026800,
    "tasksCount": 5
  },
  {
    "id": "inspection2",
    "name": "Inspection 2",
    "teamId": "team789",
    "folderId": "folder123",
    "createdAt": 1631113200,
    "tasksCount": 3
  }
]
```

!!! success
    Don’t forget to include your API key in the Authorization header.

---

## Get All Annotations

Retrieve all annotations generated as part of an inspection.

**Request:**  
`GET https://api.unleashlive.com/v1/analytics/annotations/[teamId]/[folderId]`

Replace:

- **[teamId]** → your team identifier  
- **[folderId]** → the folder associated with the inspection  

=== "Shell"
```bash
curl "https://api.unleashlive.com/v1/analytics/annotations" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

=== "Python"
```python
import requests

url = "https://api.unleashlive.com/v1/analytics/annotations"
headers = {"Authorization": "Bearer YOUR_API_KEY"}

response = requests.get(url, headers=headers)
print(response.json())
```

**Response:**
```json
[
  {
    "category": "crack",
    "timestamp": 1234567890,
    "distance": 2.5,
    "area": 15,
    "description": "Long crack near edge",
    "severity": 3,
    "assetId": "asset123",
    "context": {
      "hubHeightM": 80,
      "turbineNo": "T01",
      "bladeManufacturer": "BladesCo",
      "siteName": "Wind Farm Alpha",
      "powerRatingMW": 2.5,
      "bladeLengthM": 50,
      "bladeType": "Type A",
      "rotorDiameterM": 100,
      "manufacturer": "TurbineCorp",
      "wtgType": "Horizontal Axis"
    }
  },
  {
    "category": "corrosion",
    "timestamp": 1234567891,
    "description": "Corrosion on surface",
    "severity": 2
  }
]
```

!!! success
    Be sure your `Authorization` header includes a valid API key.

---

# Data Models

## AnnotationResult

| Field       | Type   | Description                                                              |
| ----------- | ------ | ------------------------------------------------------------------------ |
| category    | string | Category of the annotation                                               |
| timestamp   | number | Timestamp of the inspection event                                        |
| distance    | number | Distance from hub in meters (optional)                                   |
| area        | number | Defect area in square centimeters (optional)                             |
| description | string | Description of the annotation (optional)                                 |
| severity    | number | Severity level (1–5) (optional)                                          |
| assetId     | string | ID of the associated asset (optional)                                    |
| context     | object | Additional contextual information (optional)                             |

---

## Context Object

| Field             | Type   | Description                 |
| ----------------- | ------ | --------------------------- |
| hubHeightM        | number | Hub height in meters        |
| turbineNo         | string | Turbine number              |
| bladeManufacturer | string | Blade manufacturer          |
| siteName          | string | Name of the site            |
| powerRatingMW     | number | Turbine power rating (MW)   |
| bladeLengthM      | number | Blade length in meters      |
| bladeType         | string | Blade type                  |
| rotorDiameterM    | number | Rotor diameter in meters    |
| manufacturer      | string | Turbine manufacturer        |
| wtgType           | string | Wind turbine generator type |
