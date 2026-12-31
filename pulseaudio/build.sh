#!/bin/sh
# Builds Jolla's PulseAudio with fix.patch as ../out/lights-pulseaudio.rpm, using the Sailfish
# Platform SDK Docker image (coderus/sailfishos-platform-sdk, target SailfishOS-5.2.0.15-aarch64).
# Source: github.com/sailfishos/pulseaudio at tag sailfish/17.0+git2, the one
# behind pulseaudio-17.0+git2-1.13.3.jolla on Sailfish OS 5.3.0.27.
set -e
here=$(cd "$(dirname "$0")" && pwd)
commit=347ae2ec84d0d777921404a3828d637b9cd3a9bf   # tag sailfish/17.0+git2
release=1.13.3.jolla.3.a2dp                        # sorts above the stock 1.13.3.jolla; .1 option alone, .2 unregister on unload
target=${TARGET:-SailfishOS-5.2.0.15-aarch64}
work=$(mktemp -d); trap 'rm -rf "$work"' EXIT
git init -q "$work/src"
git -C "$work/src" fetch -q --depth 1 https://github.com/sailfishos/pulseaudio "$commit"
git -C "$work/src" checkout -q --detach FETCH_HEAD
git -C "$work/src" apply "$here/fix.patch"
sed -i '' -e 's/^Version:    %{pulseversion}$/Version:    17.0+git2/' -e "s/^Release:    1$/Release:    $release/" "$work/src/rpm/pulseaudio.spec"
grep -q "^Release:    $release" "$work/src/rpm/pulseaudio.spec"
docker run --rm -v "$work/src:/home/nemo/src" coderus/sailfishos-platform-sdk:latest \
  sh -c "cd /home/nemo/src && mb2 --no-fix-version -t $target build" 2>&1 | grep -vE "^WARNING: The requested image"
mkdir -p "$here/../out"
cp "$work/src/RPMS/pulseaudio-17.0+git2-$release.aarch64.rpm" "$here/../out/lights-pulseaudio.rpm"
ls -l "$here/../out/lights-pulseaudio.rpm"
