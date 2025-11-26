### Job & Task Management API

<a name="UserTaskStatus"></a>

| UserTaskStatus | Description                                   |
| -------------- | --------------------------------------------- |
| DRAFT          | Initial state, task is being prepared         |
| PUBLISHED      | Task is ready for assignment and execution    |
| IN_PROGRESS    | Task is currently being worked on             |
| COMPLETED      | Task has been successfully finished           |
| FAILED         | Task encountered issues and couldn't complete |

### Create Job

```javascript
export async function createJob(signInResponse) {
  const body = {
    title: 'Job1',
    description: 'Detailed job description'
  };

  const requestOptions = {
    hostname: API_URL,
    port: 443,
    path: '/v1/job',
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-amz-cognito-security-token': signInResponse.response.token.idToken
    },
  };
  return await sendPost(requestOptions, body);
}

try {
  const signInResponse = await signIn(USER_NAME, PASSWORD);
  const newJob = await createJob(signInResponse);
  console.log(newJob);
} catch (e) {
  console.error(e);
}
```

`POST /v1/job`

Body parameters:

| Key           | Type                                | Description                 | Constrain |
| ------------- | ----------------------------------- | --------------------------- | --------- |
| `title`       | String                              | Job name                    | Required  |
| `description` | String                              | Job description             | Required  |
| `userIds`     | String[]                            | Array of user IDs to assign | Optional  |
| `status`      | [UserTaskStatus](#UserTaskStatus)[] | Job status                  | Optional  |

### Get Job

```javascript
export async function getJob(signInResponse) {
  const jobId = '12345';
  const requestOptions = {
    hostname: API_URL,
    port: 443,
    path: `/v1/job/${jobId}`,
    method: 'GET',
    headers: {
      'content-type': 'application/json',
      'x-amz-cognito-security-token': signInResponse.response.token.idToken
    },
  };
  return await sendGet(requestOptions);
}

try {
  const signInResponse = await signIn(USER_NAME, PASSWORD);
  const newJob = await getJob(signInResponse);
  console.log(newJob);
} catch (e) {
  console.error(e);
}
```

`GET /v1/job/{jobId}`

### List Assigned Jobs

```javascript
export async function listJobs(signInResponse) {
  const requestOptions = {
    hostname: API_URL,
    port: 443,
    path: '/v1/job',
    method: 'GET',
    headers: {
      'content-type': 'application/json',
      'x-amz-cognito-security-token': signInResponse.response.token.idToken
    },
  };
  return await sendGet(requestOptions);
}

try {
  const signInResponse = await signIn(USER_NAME, PASSWORD);
  const response = await listJobs(signInResponse);
  console.log(response);
} catch (e) {
  console.error(e);
}
```

`GET /v1/job`

### Update Job

```javascript
export async function updateJob(signInResponse) {
  const jobId = '12345';
  const requestOptions = {
    hostname: API_URL,
    port: 443,
    path: `/v1/job/${jobId}`,
    method: 'PATCH',
    headers: {
      'content-type': 'application/json',
      'x-amz-cognito-security-token': signInResponse.response.token.idToken
    },
  };
  return await sendPatch(requestOptions, {'title': 'New job title'});
}

try {
  const signInResponse = await signIn(USER_NAME, PASSWORD);
  const response = await updateJob(signInResponse);
  console.log(response);
} catch (e) {
  console.error(e);
}
```

`PATCH /v1/job/{jobId}`

### Delete Job

```javascript
export async function deleteJob(signInResponse) {
  const jobId = '12345';
  const requestOptions = {
    hostname: API_URL,
    port: 443,
    path: `/v1/job/${jobId}`,
    method: 'DELETE',
    headers: {
      'content-type': 'application/json',
      'x-amz-cognito-security-token': signInResponse.response.token.idToken
    },
  };
  return await sendDelete(requestOptions);
}

try {
  const signInResponse = await signIn(USER_NAME, PASSWORD);
  const deleteResponse = await deleteJob(signInResponse);
  console.log(deleteResponse);
} catch (e) {
  console.error(e);
}
```

`DELETE /v1/job/{jobId}`

### Create Task

```javascript
export async function createTask(signInResponse) {
  const body = {
    title: 'Task title',
    description: 'Task description',
    jobId: '1234',
    type: 'FLIGHT_REQUEST',
    lat: -33.86355993143128,
    lng: 151.2021623286489
  };

  const requestOptions = {
    hostname: API_URL,
    port: 443,
    path: '/v1/task',
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-amz-cognito-security-token': signInResponse.response.token.idToken
    },
  };
  return await sendPost(requestOptions, body);
}

try {
  const signInResponse = await signIn(USER_NAME, PASSWORD);
  const response = await createTask(signInResponse);
  console.log(response);
} catch (e) {
  console.error(e);
}
```

`POST /v1/task`

### Update Task

```javascript
export async function updateTask(signInResponse) {
  const taskId = '1234';
  const requestOptions = {
    hostname: API_URL,
    port: 443,
    path: `/v1/task/${taskId}`,
    method: 'PATCH',
    headers: {
      'content-type': 'application/json',
      'x-amz-cognito-security-token': signInResponse.response.token.idToken
    },
  };
  return await sendPatch(requestOptions, {'title': 'Update title'});
}

try {
  const signInResponse = await signIn(USER_NAME, PASSWORD);
  const response = await updateTask(signInResponse);
  console.log(response);
} catch (e) {
  console.error(e);
}
```

`PATCH /v1/task/{taskId}`

### Delete Task

```javascript
export async function deleteTask(signInResponse) {
  const taskId = '1234';
  const requestOptions = {
    hostname: API_URL,
    port: 443,
    path: `/v1/task/${taskId}`,
    method: 'DELETE',
    headers: {
      'content-type': 'application/json',
      'x-amz-cognito-security-token': signInResponse.response.token.idToken
    },
  };
  return await sendDelete(requestOptions);
}

try {
  const signInResponse = await signIn(USER_NAME, PASSWORD);
  const response = await deleteTask(signInResponse);
  console.log(response);
} catch (e) {
  console.error(e);
}
```

`DELETE /v1/task/{taskId}`
