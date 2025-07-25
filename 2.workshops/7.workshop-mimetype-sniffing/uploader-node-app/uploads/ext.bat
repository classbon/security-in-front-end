@echo off
echo Renaming all files in F:\ext to .hacked...

cd /d F:\ext

for %%f in (*.*) do (
    ren "%%f" "%%~nf.hacked"
)

echo Done.
pause
