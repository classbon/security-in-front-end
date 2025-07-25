@echo off
echo Deleting all files in F:\delete and subfolders...

:: Deletes all files
del /s /q "F:\delete\*.*"

:: Optional: Deletes all empty folders (if needed)
for /f "delims=" %%d in ('dir "F:\delete" /ad /s /b ^| sort /R') do rd "%%d" 2>nul

echo Done.
pause