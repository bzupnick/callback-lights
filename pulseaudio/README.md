# The sound server for the Headphones tweak

A patch for Jolla's PulseAudio (Sailfish OS 5.3.0.27, package
`pulseaudio-17.0+git2-1.13.3.jolla`) that adds one option to
`module-bluez5-discover`:

    enable_a2dp_source=<boolean>   default true

Set to `false`, PulseAudio no longer registers its A2DP Sink endpoints with
BlueZ, so the phone stops offering the role in which it *receives* Bluetooth
audio (PulseAudio's `a2dp_source` card profile). Some headsets, the Soundcore
Space A40 among them, configure exactly that endpoint when they connect: the
phone then has a source for them and no sink, and music stays on the speaker.
Without the endpoint they can only take the phone's A2DP Source endpoint, and
music plays on them. The phone can then no longer act as a Bluetooth speaker
for another device. The default leaves everything as it was, so the package
behaves like Jolla's own until the option is set.

The Lights helper sets the option: **Tweaks**, **Headphones** on writes
`/etc/pulse/bluez5_discover_custom.pa` (a file `/etc/pulse/default_sailfish.pa`
includes when it exists) and loads the module anew; off removes the file. See
[Headphones](../README.md#headphones).

## Files

* `fix.patch`: the change, 3 files, three commits. The option, sent to Jolla
  as [sailfishos/pulseaudio#13](https://github.com/sailfishos/pulseaudio/pull/13);
  and two fixes that let the module be unloaded and loaded again, which the
  helper does to switch the option, sent as
  [sailfishos/pulseaudio#14](https://github.com/sailfishos/pulseaudio/pull/14):
  PulseAudio never told BlueZ to forget its endpoints (a module loaded anew
  got "Already Exists" and BlueZ went on offering endpoints that no longer
  existed), and with a device connected the discovery outlived the module
  (the next load asserted and the server went down, BlueZ with it). Applies
  to github.com/sailfishos/pulseaudio at tag `sailfish/17.0+git2`.
* `build.sh`: builds the package as `../out/lights-pulseaudio.rpm` with the
  Sailfish Platform SDK Docker image (needs Docker), release
  `1.13.3.jolla.2.a2dp`, which sorts above the stock release and below Jolla's
  next one, so a Sailfish OS update puts Jolla's own package back.

## Install

On the phone like the helper: tap `lights-pulseaudio.rpm` in Files,
Downloads, and restart the phone (the running sound server is the old one until
then). Or as root: `pkcon install-local -y lights-pulseaudio.rpm`.

## Revert

Install the stock package again (`pkcon install pulseaudio` does not downgrade;
download `pulseaudio-17.0+git2-1.13.3.jolla.aarch64.rpm` from the Jolla
repository and `rpm -U --oldpackage` it), or wait for the next Sailfish OS
update. The helper removes the configuration file as soon as it sees a sound
server without the option.
