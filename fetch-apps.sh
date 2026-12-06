#!/bin/bash
# Hole Apps direkt von GitHub Releases

APPS=(
    "photocraft:0.24.1"
    "pdfcraft:0.23.2"
)

mkdir -p apps

for app_ver in "${APPS[@]}"; do
    app="${app_ver%%:*}"
    version="${app_ver##*:}"
    
    if [ ! -d "apps/$app" ]; then
        echo "Downloading $app v$version..."
        curl -L -o "/tmp/${app}.zip" "https://github.com/storytold/${app}/releases/download/v${version}/${app}-web-${version}.zip"
        unzip -q "/tmp/${app}.zip" -d "/tmp/"
        mv "/tmp/${app}-web-${version}" "apps/${app}"
        rm "/tmp/${app}.zip"
        echo "✓ $app installed"
    else
        echo "✓ $app already exists"
    fi
done

echo ""
echo "Apps ready to use!"
