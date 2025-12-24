#!/bin/bash

docker build -t localtest /home/kase/dev/DungeonsTogether/server/
docker run -p 8080:8080 localtest
