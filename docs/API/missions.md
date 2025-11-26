# Missions API Documentation

---

## Upload Mission

Uploading a mission is performed using a basic POST request:

**Endpoint:**  
`POST /v1/mission`

> Example file: `mission/examples/upload.js`

```javascript
export async function uploadMission(signInResponse) {
  const requestOptions = {
    hostname: API_URL,
    port: 443,
    path: '/v1/mission',
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-amz-cognito-security-token': signInResponse.response.token.idToken
    },
  };
  return await sendPost(requestOptions, BODY);
}

try {
  const signInResponse = await signIn(USER_NAME, PASSWORD);
  const uploadResponse = await uploadMission(signInResponse);
  console.log(uploadResponse);
} catch (e) {
  console.error(e);
}
```

---

### Description

- This request uploads a mission using authentication obtained via Cognito.  
- `sendPost` is a helper function to send POST requests.  
- `BODY` should contain the JSON payload representing the mission data.  
- The header `x-amz-cognito-security-token` must include a valid JWT token from the sign-in response.
