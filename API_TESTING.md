# API Testing Examples

This file contains example curl and PowerShell commands to test all API endpoints.

## PowerShell Examples (Windows)

### 1. Health Check

```powershell
(Invoke-WebRequest -Uri "http://localhost:3000").Content
```

### 2. List All Entries (with pagination)

```powershell
(Invoke-WebRequest -Uri "http://localhost:3000/api/entries?page=1&limit=10").Content
```

### 3. Get Single Entry

```powershell
(Invoke-WebRequest -Uri "http://localhost:3000/api/entries/1").Content
```

### 4. Create New Entry

```powershell
$body = @{
    title = "The Matrix"
    type = "Movie"
    director = "The Wachowskis"
    budget = 63000000
    location = "Sydney, Australia"
    duration = 136
    year = 1999
} | ConvertTo-Json

(Invoke-WebRequest -Uri "http://localhost:3000/api/entries" -Method POST -Body $body -ContentType "application/json").Content
```

### 5. Update Entry

```powershell
$body = @{
    title = "The Matrix Reloaded"
    budget = 150000000
} | ConvertTo-Json

(Invoke-WebRequest -Uri "http://localhost:3000/api/entries/7" -Method PUT -Body $body -ContentType "application/json").Content
```

### 6. Delete Entry

```powershell
(Invoke-WebRequest -Uri "http://localhost:3000/api/entries/7" -Method DELETE).Content
```

### 7. Search Entries

```powershell
(Invoke-WebRequest -Uri "http://localhost:3000/api/entries/search?title=dark").Content
```

## cURL Examples (Cross-platform)

### 1. Health Check

```bash
curl http://localhost:3000
```

### 2. List All Entries

```bash
curl http://localhost:3000/api/entries?page=1&limit=10
```

### 3. Get Single Entry

```bash
curl http://localhost:3000/api/entries/1
```

### 4. Create New Entry

```bash
curl -X POST http://localhost:3000/api/entries \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Matrix",
    "type": "Movie",
    "director": "The Wachowskis",
    "budget": 63000000,
    "location": "Sydney, Australia",
    "duration": 136,
    "year": 1999
  }'
```

### 5. Update Entry

```bash
curl -X PUT http://localhost:3000/api/entries/7 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Matrix Reloaded",
    "budget": 150000000
  }'
```

### 6. Delete Entry

```bash
curl -X DELETE http://localhost:3000/api/entries/7
```

### 7. Search Entries

```bash
curl "http://localhost:3000/api/entries/search?title=dark"
```

## Test Validation Errors

### Missing Required Fields

```powershell
$body = @{
    title = "Test Movie"
    type = "Movie"
} | ConvertTo-Json

(Invoke-WebRequest -Uri "http://localhost:3000/api/entries" -Method POST -Body $body -ContentType "application/json").Content
```

### Invalid Type

```powershell
$body = @{
    title = "Test"
    type = "Series"
    director = "Test"
    budget = 1000000
    location = "Test"
    duration = 100
    year = 2024
} | ConvertTo-Json

(Invoke-WebRequest -Uri "http://localhost:3000/api/entries" -Method POST -Body $body -ContentType "application/json").Content
```

### Invalid Year (too old)

```powershell
$body = @{
    title = "Test"
    type = "Movie"
    director = "Test"
    budget = 1000000
    location = "Test"
    duration = 100
    year = 1800
} | ConvertTo-Json

(Invoke-WebRequest -Uri "http://localhost:3000/api/entries" -Method POST -Body $body -ContentType "application/json").Content
```
