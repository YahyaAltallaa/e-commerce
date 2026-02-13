@echo off
setlocal enabledelayedexpansion
set "NODE_PATH=C:\Program Files\nodejs"
set "PATH=%NODE_PATH%;%PATH%"
cd /d C:\test
"%NODE_PATH%\npm.cmd" install --legacy-peer-deps
