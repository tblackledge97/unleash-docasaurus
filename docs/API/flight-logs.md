# Flight Logs API

## Description

All endpoints in this section require a valid authentication token.  
Refer to the **Authentication** section to learn how to obtain and use tokens.

This API allows retrieval of flight logs at the company or team level.  
Each record describes a flight log file; to view its contents, download and parse the file.

---

## Endpoints

### List Company Flight Logs

`GET /v1/flights/company`

- Lists all flight logs for the entire company.  
- Response is **not** paginated.

### List Team Flight Logs

`GET /v1/flights/team`

- Lists flight logs for the user's current team (inferred from auth token).  
- Response is **paginated**.  
- Supports `limit` and `nextToken` query parameters.

### List Team Flight Logs (Non-Paginated)

`GET /v1/flights`

- Lists all flight logs for the user's team.  
- Response is **not** paginated.

---

## Flight Log File Model

Each flight log entry inside the `items` array has the following structure:

```ts
export interface FlightLogFileModel {
  s3Path: string;
  name: string;
  teamName: string;
  pilotName: string;
  deviceId: string;
  version: string; // e.g., "djiv4", "djiv5", "afl"
  flightStartDate?: string; // ISO 8601 or Unix ms timestamp
  flightEndDate: string; // ISO 8601 or Unix ms timestamp
  flightDuration?: string; // Duration in seconds
  flightDistance?: string; // Distance in meters
  takeOffLocation?: { lat: number; long: number };
  teamId: string;
  companyId: string;
  id: string;
}
```

---

## Response Format

### Paginated Response  
(Used by `GET /v1/flights/team`)

```json
{
  "items": [ ... ],
  "nextToken": "some_token_string"
}
```

`nextToken` is `null` when there are no more pages.

### Non-Paginated Response  
(Used by `GET /v1/flights/company` and `GET /v1/flights`)

```json
{
  "items": [ ... ]
}
```

---

## Query Parameters

| Name       | Type    | Required | Description                                                                                 |
|-----------|---------|----------|---------------------------------------------------------------------------------------------|
| dateFrom  | Integer | No       | Return logs created **at or after** this UNIX timestamp (ms).                              |
| dateTo    | Integer | No       | Return logs created **at or before** this UNIX timestamp (ms).                             |
| version   | String  | No       | Filter by version (`afl`, `djiv4`, `djiv5`).                                                |
| limit     | Integer | No       | Max logs per page (**paginated endpoint only**).                                           |
| nextToken | String  | No       | Token for next page (**paginated endpoint only**).                                         |

---

## Example Usage

- Company logs from a specific date:  
  `https://api.unleashlive.com/v1/flights/company?dateFrom=1709654015526`

- Company logs until a specific date:  
  `https://api.unleashlive.com/v1/flights/company?dateTo=1709654015526`

- Company logs within a date range:  
  `https://api.unleashlive.com/v1/flights/company?dateFrom=1709654015525&dateTo=1709654015528`

- Team logs (non-paginated) from a date:  
  `https://api.unleashlive.com/v1/flights?dateFrom=1709654015526`

- First 10 paginated team logs:  
  `https://api.unleashlive.com/v1/flights/team?limit=10`

---

## Example: List Logs (Node.js)

```javascript
export async function listFlightLogs(signInResponse) {
  const requestOptions = {
    hostname: API_URL,
    port: 443,
    path: '/v1/flights/company',
    method: 'GET',
    headers: {
      'content-type': 'application/json',
      'x-amz-cognito-security-token': signInResponse.response.token.idToken
    },
  };
  return await sendGet(requestOptions);
}
```

---

## Example: Download Flight Log File

- **CDN Base URL:** `https://flights.unleashlive.com`  
- Construct full URL using the returned `s3Path`  
  Example:  
  `https://flights.unleashlive.com/36be4d24.../DJIFlightRecord_2025-04-15_[14-52-48].txt`

```javascript
import https from "https";
import fs from "fs";

export function download(cdn, filePath, localFilename) {
  const fullUrl = [cdn, filePath].join("/");
  const file = fs.createWriteStream(localFilename);

  return new Promise((resolve, reject) => {
    https.get(fullUrl, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download. Status code: ${response.statusCode}`));
        return;
      }
      response.pipe(file);
      file.on("finish", () => { file.close(resolve); });
    }).on("error", (err) => {
      fs.unlink(localFilename, () => {});
      reject(err);
    });
  });
}

function getFileNameFromPath(filePath) {
  if (!filePath) return 'downloaded_log.txt';
  return filePath.split('/').pop();
}

async function main() {
  try {
    const signInResponse = await signIn(USER_NAME, PASSWORD);
    const flightLogResponse = await listFlightLogs(signInResponse);
    if (!flightLogResponse || !flightLogResponse.items.length) return;

    const firstItem = flightLogResponse.items[0];
    const localFileName = getFileNameFromPath(firstItem.s3Path);

    await download(FLIGHTS_CDN, firstItem.s3Path, localFileName);
  } catch (e) {
    console.error("An error occurred:", e);
  }
}

main();
```

