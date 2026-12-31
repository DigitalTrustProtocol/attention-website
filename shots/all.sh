#!/bin/bash
# Every picture, light and dark, four browsers at a time. Then: node pics.mjs
# Nothing here reaches the internet: x.com and the relay are small programs on this computer.
mkdir -p out out-dark look
[ -f out/key.pem ] || openssl req -x509 -newkey rsa:2048 -nodes -keyout out/key.pem -out out/cert.pem -days 30 -subj "//CN=x.com" 2>/dev/null
one() { (node a.mjs x & node a.mjs p & node a.mjs g & node s.mjs & wait); (node w.mjs & node m.mjs problems & node m.mjs outbox & node m.mjs warn & wait); (node m.mjs hide & node m.mjs lock & node m.mjs volume & wait); (node m.mjs fault & node m.mjs confirm & wait); }
case "$1" in light) one;; dark) DARK=1 one;; *) one; DARK=1 one;; esac
