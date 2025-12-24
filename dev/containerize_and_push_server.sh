#!/bin/bash

docker build /home/kase/dev/DungeonsTogether/server -t us-east4-docker.pkg.dev/dungeonstogether/dungeonstogether-repo/api-server:v1
docker push us-east4-docker.pkg.dev/dungeonstogether/dungeonstogether-repo/api-server:v1
