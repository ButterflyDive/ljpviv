#!/bin/bash
# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh

# Usage: script/restore.sh [file.sql.gz]

set -e

echo "drop database open_food_network_dev" | psql -h localhost -U ofn open_food_network_test
echo "create database open_food_network_dev" | psql -h localhost -U ofn open_food_network_test
gunzip -c $1 |psql -h localhost -U ofn open_food_network_dev
