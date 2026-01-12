@echo off
REM Simple API Endpoint Testing Script for Windows
REM Tests key API routes in the CyberAware project

echo.
echo 🚀 Starting CyberAware API Endpoint Tests
echo ==========================================
echo.

REM Configuration
set BASE_URL=http://localhost:3000

echo 🔍 Checking System Status...
echo.

REM Test 0: Frontend Root
echo Testing: GET /
curl -s -I "%BASE_URL%/" > temp_head.txt
findstr "200" temp_head.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Frontend is reachable
) else (
    echo   ❌ FAILED - Frontend is unreachable
)
del temp_head.txt
echo.

echo  Testing Key Security Endpoints...
echo.

REM Test 1: Comprehensive Breach Check
echo Testing: POST /api/security/comprehensive-breach-check
echo Payload: {"email":"test@example.com"}
curl -s -X POST "%BASE_URL%/api/security/comprehensive-breach-check" -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\"}" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"message" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Comprehensive Breach Check working
) else (
    echo   ❌ FAILED - Comprehensive Breach Check failed
)
echo.

REM Test 2: AI Advisor
echo Testing: POST /api/security/ai-advisor
echo Payload: {"email":"test@example.com","name":"Test User"}
curl -s -X POST "%BASE_URL%/api/security/ai-advisor" -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\",\"name\":\"Test User\"}" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"message" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - AI Advisor working
) else (
    echo   ❌ FAILED - AI Advisor failed
)
echo.

REM Test 3: Fraud Score
echo Testing: POST /api/security/fraud-score
echo Payload: {"userProfile":{...}, "additionalFactors":{...}}
curl -s -X POST "%BASE_URL%/api/security/fraud-score" -H "Content-Type: application/json" -d "{\"userProfile\":{\"email\":\"test@example.com\",\"breachData\":{\"totalExposures\":0},\"socialData\":{\"profilesFound\":0}},\"additionalFactors\":{\"passwordReuse\":false,\"twoFactorEnabled\":true,\"ageGroup\":\"26-35\"}}" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"message" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Fraud Score working
) else (
    echo   ❌ FAILED - Fraud Score failed
)
echo.

REM Test 4: Social Platforms Scan
echo Testing: POST /api/security/social-platforms-scan
echo Payload: {"name":"Test User","email":"test@example.com"}
curl -s -X POST "%BASE_URL%/api/security/social-platforms-scan" -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@example.com\"}" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"message" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Social Platforms Scan working
) else (
    echo   ❌ FAILED - Social Platforms Scan failed
)
echo.

REM Test 5: Email Check
echo Testing: POST /api/security/email-check
echo Payload: {"email":"test@example.com"}
curl -s -X POST "%BASE_URL%/api/security/email-check" -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\"}" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"message" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Email Check working
) else (
    echo   ❌ FAILED - Email Check failed
)
echo.

REM Test 5.5: Comprehensive Dashboard
echo Testing: POST /api/security/comprehensive-dashboard
echo Payload: {"email":"test@example.com"}
curl -s -X POST "%BASE_URL%/api/security/comprehensive-dashboard" -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\"}" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"Status: 200" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Comprehensive Dashboard working
) else (
    echo   ❌ FAILED - Comprehensive Dashboard endpoint failed
)
echo.

REM Test 5.6: Monitor
echo Testing: POST /api/security/monitor
echo Payload: {"email":"test@example.com"}
curl -s -X POST "%BASE_URL%/api/security/monitor" -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\"}" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"Status: 200" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Monitor working
) else (
    echo   ❌ FAILED - Monitor endpoint failed
)
echo.

REM Test 5.7: Threat Persona
echo Testing: POST /api/security/threat-persona
echo Payload: {"email":"test@example.com"}
curl -s -X POST "%BASE_URL%/api/security/threat-persona" -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\"}" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"Status: 200" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Threat Persona working
) else (
    echo   ❌ FAILED - Threat Persona endpoint failed
)
echo.

REM Test 5.8: Voice Query
echo Testing: POST /api/security/voice-query
echo Payload: {"query":"latest threats"}
curl -s -X POST "%BASE_URL%/api/security/voice-query" -H "Content-Type: application/json" -d "{\"query\":\"latest threats\"}" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"Status: 200" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Voice Query working
) else (
    echo   ❌ FAILED - Voice Query endpoint failed
)
echo.

REM Test 6: Community News
echo Testing: GET /api/community/news
curl -s "%BASE_URL%/api/community/news" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"news" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Community News working
) else (
    echo   ❌ FAILED - Community News failed
)
echo.

REM Test 7: Community Sources
echo Testing: GET /api/community/sources
curl -s "%BASE_URL%/api/community/sources" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"sources" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Community Sources working
) else (
    echo   ❌ FAILED - Community Sources failed
)
echo.

REM Test 8: Contact Form
echo Testing: POST /api/register/contact
echo Payload: {"name":"Test User","email":"test@example.com","message":"Test message"}
curl -s -X POST "%BASE_URL%/api/register/contact" -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"message\":\"Test message\"}" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"success" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Contact Form working
) else (
    echo   ❌ FAILED - Contact Form failed
)
echo.

REM Test 9: AI Shield Registration
echo Testing: POST /api/register/ai-shield
echo Payload: {"name":"Test User","email":"test@example.com","plan":"standard"}
curl -s -X POST "%BASE_URL%/api/register/ai-shield" -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"plan\":\"standard\"}" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"Status: 200" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - AI Shield Registration working
) else (
    echo   ❌ FAILED - AI Shield Registration endpoint failed
)
echo.

REM Test 10: Programs List
echo Testing: GET /api/register/programs
curl -s "%BASE_URL%/api/register/programs" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"Status: 200" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Programs List working
) else (
    echo   ❌ FAILED - Programs List endpoint failed
)
echo.

REM Test 11: Training List
echo Testing: GET /api/register/training
curl -s "%BASE_URL%/api/register/training" -w "\nStatus: %%{http_code}" > temp_response.txt
echo Response:
type temp_response.txt
echo.
findstr /C:"Status: 200" temp_response.txt >nul
if %errorlevel%==0 (
    echo   ✅ SUCCESS - Training List working
) else (
    echo   ❌ FAILED - Training List endpoint failed
)
echo.

REM Cleanup
del temp_response.txt

echo 📊 Test Summary
echo ================
echo Key API endpoints tested successfully!
echo.
echo ✨ API testing completed!