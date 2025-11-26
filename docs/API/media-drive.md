# Media Drive API Documentation

---

## Pre-requisites

- Node 19.x  
- Valid Account in [cloud.unleashlive.com](https://cloud.unleashlive.com/auth/sign-in)

---

## Operation Types

Media Drive API is built with GraphQL support. Operation types:

| Name       | Description                             |
| ---------- | --------------------------------------- |
| `Mutation` | Create, Update, Delete media drive item |
| `Query`    | Get, List existing items                |

---

## Data Types

### Media Drive Item

| Name          | Type   | Constraints | Description                                                                   |
| ------------- | ------ | ----------- | ----------------------------------------------------------------------------- |
| `id`          | String | optional    | Item Id                                                                       |
| `teamId`      | String | optional    | Item teamId resource belongs to                                               |
| `parentId`    | String | optional    | Parent item Id. (Represents folder id)                                        |
| `tags`        | String | optional    | Assigned tags to the item                                                     |
| `type`        | Enum   | optional    | [Enum of custom types](#LibraryItemType)                                      |
| `location`    | String | optional    | Hierarchy representation (IDs separated by `#`)                               |
| `deviceId`    | String | optional    | Device used to create item (if any)                                          |
| `name`        | String | optional    | Name of the item                                                             |
| `createdAt`   | String | optional    | UTC Timestamp of item creation                                                |
| `updatedAt`   | String | optional    | UTC Timestamp of item last update                                             |
| `ownerId`     | String | optional    | Author user ID                                                               |
| `s3Path`      | String | optional    | Physical location of a file assigned with an item                             |
| `metadata`    | Object | optional    | [File Metadata](#libraryItemMetadata)                                         |
| `mimeType`    | String | optional    | [Custom mime types](#libraryItemCustomMimeTypes)                              |
| `annotations` | String | optional    | Stringified [Annotations object](#libraryItemAnnotationsObject)               |

---

### Media Drive Metadata

| Name                         | Type         | Constraints | Description |
| ---------------------------- | ------------ | ----------- | ----------- |
| `size`                       | Number       | Optional    | ...         |
| `childItemsNumber`           | Int          | Optional    | ...         |
| `addonId`                    | String       | Optional    | ...         |
| `deviceId`                   | String       | Optional    | ...         |
| `annotationCount`            | Int          | Optional    | ...         |
| `make`                       | String       | Optional    | ...         |
| `model`                      | String       | Optional    | ...         |
| `orientation`                | Int          | Optional    | ...         |
| `software`                   | String       | Optional    | ...         |
| `camaperturevalue`           | Float        | Optional    | ...         |
| `camfnumber`                 | Float        | Optional    | ...         |
| `camfocallength`             | Float        | Optional    | ...         |
| `camfocallengthin35mmformat` | Int          | Optional    | ...         |
| `camiso`                     | Int          | Optional    | ...         |
| `gpsalt`                     | Float        | Optional    | ...         |
| `gpsaltref`                  | Int          | Optional    | ...         |
| `gpslat`                     | Float        | Optional    | ...         |
| `gpslatref`                  | String       | Optional    | ...         |
| `gpslng`                     | Float        | Optional    | ...         |
| `gpslngref`                  | String       | Optional    | ...         |
| `baseAltitude`               | Float        | Optional    | ...         |
| `exifimagewidth`             | Int          | Optional    | ...         |
| `exifimageheight`            | Int          | Optional    | ...         |
| `gimbalpitchdegree`          | Float        | Optional    | ...         |
| `automationid`               | String       | Optional    | ...         |
| `createdate`                 | AWSTimestamp | Optional    | ...         |
| `modifydate`                 | AWSTimestamp | Optional    | ...         |
| `lastmodified`               | AWSTimestamp | Optional    | ...         |
| `type`                       | String       | Optional    | ...         |
| `width`                      | Int          | Optional    | ...         |
| `height`                     | Int          | Optional    | ...         |
| `bounds`                     | [[Float]]    | Optional    | ...         |
| `oldpath`                    | String       | Optional    | ...         |
| `oldPath`                    | String       | Optional    | ...         |
| `is360`                      | Boolean      | Optional    | ...         |
| `duration`                   | Float        | Optional    | ...         |
| `isPanoramic`                | Boolean      | Optional    | ...         |
| `additionalProperties`       | AWSJSON      | Optional    | ...         |

---

### Media Drive Custom MimeType possible values

| Name                                   | Description                                     |
| -------------------------------------- | ----------------------------------------------- |
| `application/vnd.unleashlive.folder`   | Folder item                                     |
| `application/vnd.unleashlive.model`    | Model wrapper                                   |
| `application/vnd.unleashlive.model.2d` | 2D model                                        |
| `application/vnd.unleashlive.model.3d` | 3D model                                        |
| `application/vnd.unleashlive.model.vr` | VR model                                        |
| `application/vnd.unleashlive.model.pc` | Point Cloud model                               |

---

### Media Drive item.type possible values

| Key  | Value            |
| ---- | ---------------- |
| `I`  | Image            |
| `V`  | Video            |
| `M`  | Model            |
| `R`  | Report           |
| `FL` | Flight log       |
| `D`  | General document |
| `U`  | Undefined type   |

---

### Media Drive Annotations Object type

| Key         | Value                           |
| ----------- | ------------------------------- |
| `{addonId}` | [Annotation](#AnnotationObject) |

#### Media Drive Annotation Object type

| Key           | Type                                | Constrains |
| ------------- | ----------------------------------- | ---------- |
| `addonId`     | String                              | Required   |
| `labels`      | [Image labels map](#ImageLabelsMap) | Optional   |
| `sessionInfo` | [Sessions info](#SessionsInfo)      | Optional   |

#### Media Drive ImageLabelsMap type

| Key    | Value                       |
| ------ | --------------------------- |
| `{id}` | [SingleLabel](#SingleLabel) |

#### Media Drive SessionsInfo type

| Name          | Type               | Constraints | Description |
| ------------- | ------------------ | ----------- | ----------- |
| `title`       | String             | Optional    | ...         |
| `value`       | String or String[] | Required    | ...         |
| `order`       | String             | Optional    | ...         |
| `placeholder` | String             | Optional    | ...         |

#### Media Drive SingleLabel type

| Key          | Type                       | Constrains |
| ------------ | -------------------------- | ---------- |
| `shapeType`  | [Shape types](#ShapeTypes) | Required   |
| `category`   | String                     | Required   |
| `severity`   | Number                     | Optional   |
| `comment`    | String                     | Optional   |
| `color`      | String                     | Optional   |
| `updatedAt`  | UTC Timestamp              | Required   |
| `bbox`       | Number[]                   | Optional   |
| `area`       | Number                     | Optional   |
| `distance`   | Number                     | Optional   |
| `isAI`       | Boolean                    | Optional   |
| `isAccepted` | Boolean                    | Optional   |
| `isModified` | Boolean                    | Optional   |

#### Media Drive ShapeTypes enum

| Key         | Value       |
| ----------- | ----------- |
| `Polygon`   | `POLYGON`   |
| `Rectangle` | `RECTANGLE` |
| `Point`     | `POINT`     |

---

## Authenticate Requests

All requests must include a valid JWT token in the `authorization` header.

---

### Example GraphQL Query: Get media

```graphql
query GetLibraryItem {
  get(
    item: {id: "ItemId1"}
  ) {
    teamId
    location
    type
    tags
    createdAt
    deviceId
    id
    name
    parentId
    s3Path
    updatedAt
    mimeType
    annotations
    metadata {
      addonId
      camaperturevalue
      camfnumber
      camfocallength
      camfocallengthin35mmformat
      camiso
      childItemsNumber
      exifimageheight
      exifimagewidth
      gpsalt
      gpslat
      gpslatref
      gpslng
      gpslngref
      height
      isPanoramic
      lastmodified
      make
      model
      orientation
      size
      software
      type
      width
    }
  }
}
```
