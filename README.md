# Lights for the Callback 8020

Website, with a front screen to try and the changelog: https://hozemigel.github.io/callback-lights/

Choose what the five lights on your Commodore Callback 8020 do: which colours, how they move and for how long, separately for every app and, if you like, for single people. And, if you like, give the front screen a new look in retro dots.

<img src="docs/list.png" width="240" alt="The list: WhatsApp with its colour, and Alex and Mia under it with their own"> <img src="docs/edit.png" width="240" alt="Settings for WhatsApp: five colours, on or off, mode, time, speed, brightness and Add a person">

<img src="docs/menu.png" width="240" alt="The menu: Front screen, Notifications, Tweaks, Battery, Helper and Updates, with the version next to Updates"> <img src="docs/battery.png" width="240" alt="Battery: 30 %, charging 1.7 W, battery 34 °C"> <img src="docs/tweaks.png" width="240" alt="Tweaks: Keypad light, Sound out, IPv6 on Wi-Fi and Blue light, with a short explanation">

## You do not need root

**Install the APK, allow notification access, done.** No root, no developer mode.

Only an optional extra, the *helper*, runs with root rights. It is one more file to open and install, and it adds six more events and the [front screen](#front-screen):

| | APK only | APK + helper |
|---|:---:|:---:|
| WhatsApp, Gmail and other Android apps | ✅ | ✅ |
| Colours, modes, duration, quiet hours | ✅ | ✅ |
| Own lights for a person | ✅ apps | ✅ apps, calls, SMS |
| Calls and missed calls | – | ✅ |
| SMS | – | ✅ |
| Charging, battery full, battery low | – | ✅ |
| Turns off the phone's own blue light for chat messages (can be turned back on) | – | ✅ |
| Front screen: clock, music, weather, messages and calls in retro dots | – | ✅ |
| Battery: how long it lasts, what uses it, temperature | level and draw only | ✅ |
| Tweaks: brightness of the keypad light, sound out (speaker or Bluetooth), IPv6 off on Wi-Fi, phone's blue light, headphones that connect the wrong way round, the speaker after a sound crash | – | ✅ |
| **Runs with root rights** | **No** | **Yes** |

Without the helper those six rows simply don't appear in Notifications, and the phone's own lights for them keep working as before.

**A blue light comes on together with your colours?** The phone has a blue light of its own for chat messages, such as WhatsApp. The app can't turn it off without root, so it can mix with your colours or cover them. The helper turns it off. If you like it, you can turn it back on in Tweaks, Blue light. Blue is still there to pick for any app in Lights.

## What it does

- Any mix of red, orange, yellow, green and blue, separately for every app
- Own lights for a person: WhatsApp blinks green for Mia and red for Alex. With the helper, calls and SMS too
- Steady, blink, fade or chase, with speed and brightness
- 5 to 60 seconds, or until you have read the message
- Quiet hours
- Front screen, with the helper: clock, music, weather, messages and calls in retro dots on the outer screen (see [Front screen](#front-screen))
- Battery: level, draw, charging power and temperature; with the helper also how long it lasts and what wakes the phone
- Tweaks, with the helper: make the keypad light weaker (see [Keypad light](#keypad-light)), send sound to the speaker or Bluetooth when it gets stuck (see [Sound out](#sound-out)), turn IPv6 off on Wi-Fi (see [Battery](#battery)), bring back the phone's own blue light, turn a Bluetooth music link around when headphones set it up the wrong way (see [Headphones](#headphones)), or bring the speaker back after a crash of the phone's sound (see [Speaker](#speaker))
- Updates: off unless you turn it on; then it tells you when a new version is out
- Works entirely from the keypad

Unofficial. Not made or endorsed by Commodore or Jolla.

## How it works

There are two files. Most people need only the first.

| | **Lights** | **Lights helper** |
|---|---|---|
| File | `lights.apk` | `lights-helper.rpm` |
| Icon | five coloured bars | a grey gear |
| What it is for | you choose the colours here | lets Lights see calls, SMS, charging and the battery, turns off the phone's own lights for them, and shows the front screen if you turn it on |
| Do you open it? | yes, whenever you want to change something | no, nothing happens when you open it |
| What it asks for | notification access, the first time. Contacts, only when you add a person | nothing in the app itself. You only confirm the installation |
| When it works | all the time, in the background | all the time, in the background |

**All the time, not just once.** Both start working as soon as they are set up, and keep working when they are closed and when the screen is off. You don't have to open either of them again. They are made to start with the phone too.

**What happens when a message comes:** Android tells Lights which app it is from and who wrote. Lights finds your colours for that person, or else for the app, and plays them.

**What happens when someone calls or sends an SMS:** Android can't see that on this phone. The helper sees it and tells Lights, and Lights plays your colours.

## Part 1: the app (everyone)

1. Download `lights.apk` from [Releases](../../releases/latest) and put it on the phone, for example in Downloads over USB.
2. Open it on the phone and install it. If the phone refuses, look for **Untrusted software** in Settings and allow it.
3. Open **Lights**. It starts with **Front screen**, **Notifications**, **Tweaks**, **Battery**, **Helper** and **Updates**, and shows its version next to Updates. Open **Notifications** and press OK. Choose **Lights** in the list, turn access on and choose **Allow**.
4. Pick an app, pick its colours, and try them with **Test**.

**For one person:** open the app in the list (or Calls, Missed call or SMS, with the helper), choose **Add a person**, allow contacts and pick who it is. Type the name on the keypad to search, as in an old text message (6 is M, 6 twice is N), or use left and right to jump from letter to letter. They start with the lights of that row, and then you change the colours. Everyone else keeps the usual ones. Groups, and people who are not in your contacts, are offered once they have written to you.

Quiet hours are on from 23:00 to 07:00 until you change them, so the lights stay off at night. A new message does not light the front screen then either. Calls and alarms still do.

Keys: up and down move, left and right change a value, OK switches a colour on or off. The left key under the screen is Back, the right one is Test.

## Part 2: the helper (optional)

It adds calls, missed calls, SMS, charging and battery, and turns off the phone's own blue light for chat messages.

### Read this first

- **It runs with full rights (root).** Android apps can't see calls or SMS on this phone, so the helper works on the Sailfish side. Nothing is unlocked or flashed. It is a short script, with one small program for the front screen, and you can read both in [`helper/`](helper).
- **Warranty.** The phone warns that untrusted software may void your warranty, and that damage from it is not covered.
- **Lockdown.** Commodore warns that changing or removing the phone's built-in protections, such as social media or browser blocking, locks the phone down: only Phone, Messages and Settings work until a factory reset, which erases your data. The helper does not touch those protections, and it has not caused a lockdown on the phone it was made on. Nobody can promise how a future update will behave, so back up first.

If any of that worries you, stop at part 1. The app works without it, apart from what the table above says.

### Install it

The easiest way is from the app. It needs internet.

1. Open **Lights** and choose **Helper**, then press **Download**.
2. A white browser page opens. That is normal: the file is downloading, and the page stays empty.
3. Open **Files** on the phone, then **Downloads**, tap `lights-helper.rpm` and install it. If there are several copies, any of them will do. It needs the same **Untrusted software** setting.
4. Close the browser and go back to **Lights**. It says **The helper is installed**. Press OK: Calls, Missed call, SMS, Charging, Battery full and Battery low are now at the top of Notifications. Plug in the charger: the red light should start to fade in and out.

Without internet: download `lights-helper.rpm` from [Releases](../../releases/latest), put it in Downloads on the phone, like the APK, and open it there. Open **Lights** once before, so that its folder exists.

Developer mode should not be needed, but it was on when this was tested. If the file won't open, and you have developer mode, this does the same in the phone's **Terminal** app:

```
cd Downloads
devel-su rpm -U lights-helper.rpm
```

### After you install it

- **You don't start it.** It is already working when the installation ends.
- **Nothing happens when you open Lights helper.** That is normal, it has no screen. If the phone shows a question about permissions, it makes no difference what you answer: the helper does not work through that icon.
- **It works all the time**, not only the first time, until you remove it.
- **Keep it installed.** If you remove it, calls, SMS, charging, battery and the front screen disappear from Lights, and the phone's own lights and outer screen come back.
- **Colours are chosen in Lights**, not in the helper.

### Update it

Open **Updates** in Lights and turn it on. Lights then tells you when a new version is out. Press OK on it to download, then tap the file to install it. With the helper that is `lights-helper.rpm`: it carries the app too, so this one file updates both. Your settings stay.

If you updated only the app, **Helper** shows **Update** until the helper is as new as the app.

### Remove it

Remove **Lights helper** from the phone's app grid, like any other app. The phone's own lights come back. Do this **before** you remove Lights itself, or those events will have no lights at all.

### What it changes

- adds `/usr/libexec/callback-lights`, a short shell script, and a service that starts it with the phone
- only if you turn on **Front screen**: shows its own page on the outer screen instead of the phone's, and runs two small services for it (volume keys and charger cable). Turning it off, or removing the helper, brings the phone's own back
- adds the **Lights helper** icon, which is there only so that you can remove the helper
- switches off seven of the phone's own light patterns (incoming call, missed call, SMS, chat message, charging, battery full, battery low), so the two don't fight over the lights
- only if you choose it on the Tweaks page: turns IPv6 off for your Wi-Fi networks. Removing the helper turns it back on for the networks in range
- only if you choose it on the Tweaks page: turns the phone's own blue light for chats back on, or asks the phone to prefer the speaker or Bluetooth for sound. Removing the helper lets the phone decide again
- only if you choose it on the Tweaks page: writes one line into `/etc/pulse/bluez5_discover_custom.pa`, so that the (patched) sound server stops offering the listening end of the Bluetooth music link, and loads its Bluetooth module anew (see [Headphones](#headphones)). Removing the helper removes the file and loads the module as the phone would
- only if you choose it on the Tweaks page: watches the sound server's and the sound chip's process on each of its rounds (a look at /proc), and when one starts anew runs a short service that checks the speaker output and, if it is gone, resets the sound card or ends the sound chip's program so that the phone starts it again (see [Speaker](#speaker))
- only if you choose it on the Tweaks page: turns the phone's own **Keypad backlight** setting on or off, and runs a small program that makes that light weaker while it is on. The brightness is kept in `/var/lib/callback-lights` too, so that it is right already where you type the first password after a restart. Removing the helper stops the program, and the light is at full again

## Front screen

**Front screen** in Lights gives the outer screen of the closed phone a new look: clock, date, battery and signal, music, weather, messages, missed calls, calls, alarms and charging, all in retro dots. It is off until you turn it on, and turning it off brings back the phone's own screen. It needs the helper.

<img src="docs/front.png" width="548" alt="Eight pages of the front screen: clock with mobile signal and Wi-Fi, a WhatsApp message with a count, CLEAR?, a missed call, music, weather in Zagreb, a snoozed alarm and a WhatsApp call">

With the phone closed, the volume keys do this (**Help** on the Front screen page of Lights shows it too, with pictures):

| | Volume up | Volume down |
|---|---|---|
| Clock, weather and other pages | next page | previous page |
| Message or missed call | next page | asks **CLEAR?** Volume down again clears it, volume up or waiting keeps it |
| Music | next song, held: next page | previous song, held: previous page |
| Music, with **Keys: volume** | louder, held: goes on | quieter, held: goes on |
| Alarm | snooze | snooze |

In Lights you choose:

- **Signal, Wi-Fi**: the signs above the clock, shown or hidden. Hidden leaves the date, the time and the battery, and the front screen then does not look at the network at all
- **Apps**: all of them, or **My apps**, only those whose lights are on in Notifications. That keeps out news you don't need. Calls always show
- **Names**: shown, or hidden, so that only the app and the number of messages can be read from the closed phone. The text of a message never shows
- **New message**: lights the closed phone for about ten seconds, or stays dark until you press a volume key. In quiet hours, and while the phone is set to **Do not disturb**, it always stays dark
- **Music**: on its page the volume keys change the song, or only the volume. Hidden: no page for music, and the volume keys turn the pages. The volume goes no higher than the level from which the phone warns about loud music, until you have accepted that warning on the open phone
- **Weather**: up to three cities, or off. Left and right on that row pick the city that shows first, OK adds and removes cities. Close the phone while you are on that row and the front screen starts with that city; after that it starts with the clock again. The page after the clock is the next alarm, if one is set, and then come the cities

What Android itself keeps silent, such as a muted chat, does not show there, and neither does what stays for as long as an app runs, such as a VPN. The lights leave those out too.

Clearing a message there is the same as swiping it away on the open phone. The clock follows the phone's setting for 12 or 24 hours. Weather is in °C, or in °F if the first city on your list is in a country that uses it; if you have set a unit for the phone's own weather, that one is used.

Above the clock are the mobile signal with the kind of network (LTE, 3G) and Wi-Fi. Without a SIM card it says NO SIM, and in flight mode there is a plane. The closed phone does not measure the mobile signal: until the network changes, the bars stay as they were when you closed it, as on the phone's own page. Wi-Fi is always fresh.

The phone's own page also has a sign for the privacy switch; this one does not. The colour you pick for the outer screen in the phone's settings is only for the phone's own page.

The page runs inside the phone's home screen. If the home screen ever kept restarting with it, or the page did not come up, after a system update for example, the helper would put the phone's own page back by itself, and start the home screen and Android again if they had stopped.

Weather data by [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0).

## Sound out

Sometimes sound stays on the phone speaker after headphones or a car radio connect over Bluetooth, or stays on a Bluetooth device that is gone. **Tweaks**, **Sound out** fixes that by hand:

- **Auto**: the phone decides, as always
- **Speaker**: sound goes to the phone speaker
- **Bluetooth**: sound goes to the connected Bluetooth device

The page shows where sound goes right now, and says so when Bluetooth is chosen but the phone has no Bluetooth device ready for sound. Set it back to **Auto** once sound is where it should be, or Speaker stays on even when you connect headphones. It needs the helper, which asks the phone's own sound manager (ohmd) to prefer that output. Tested with Bluetooth headphones; not yet with a car radio or during calls.

## Headphones

Some headphones, the Soundcore Space A40 for one, set up the Bluetooth music link themselves, and the wrong way round: they take the phone's *listening* end, as if the phone were going to send them nothing and they were going to send it music. The phone then never gets an output for them, its sound manager never sees a link it could play on, and music stays on the speaker, however often you reconnect. In the phone's logs BlueZ says `SET_CONFIGURATION request rejected: Stream End Point in Use`. Headphones that only play (the JBL Tour One M2, say) never do this: only ones that can also send music have that end to take.

The phone offers its listening end so that another device can play music *to* it, as if it were a Bluetooth speaker. Jolla's sound server (PulseAudio) has no switch for that, so [pulseaudio/](pulseaudio/) in this repo carries a small patch that adds one, the option `enable_a2dp_source` of its Bluetooth module, and builds Jolla's own package with it. The sound server from that package behaves exactly like the phone's own until the option is set.

**Tweaks**, **Headphones** is the switch. It is **Off** at first. **On**: the helper writes the option into `/etc/pulse/bluez5_discover_custom.pa` (a file the phone's own sound configuration already includes when it exists), loads the Bluetooth module anew in the running sound server, and connects the music devices that were connected again, so that they get a link the right way round. From then on no device can take the phone's listening end, so no other device can play music to the phone over Bluetooth either. **Off** removes the file and loads the module as the phone would. Nothing is changed during a call: it is done when the call ends. The helper owns that file: whatever else is in it is replaced at On and gone at Off.

It needs the helper and the patched sound server. Without the latter the page says so, and the **Updates** page offers it as `lights-pulseaudio.rpm` (install it like the helper: tap the file in Files, Downloads), then restart the phone. The file is written so that a sound server without the option (Jolla's own, which a Sailfish OS update puts back) comes to no harm: it holds the line with the option and the phone's own line, and whichever the server accepts loads, the other is refused. The helper also removes the file as soon as it finds such a server, so that the page can say what is missing, and removing the helper removes it too.

The separate [Headphone Fixer](https://github.com/bzupnick/sailfish-headphonefixer) app watched the sound server and turned a backwards link around after the fact; the option in the sound server makes the backwards link impossible instead. Tested with the Soundcore Space A40; a car radio has not been tried.

## Speaker

Once in a while the phone's sound server crashes. The phone starts it again within a second, and then the speaker is silent until the phone is restarted: the new server either plays nothing through it, or gets no speaker output at all (in the phone's logs `droid-util.c` says `Failed to open output stream`). The sound chip's program underneath still holds the old server's stream, and only a fresh one of those, with the server started after it, plays again. Meanwhile every ringtone, message tone and alarm is silent, while the volume settings look perfectly normal. You find out when you miss a call.

**Tweaks**, **Speaker** fixes that. It is **Off** at first. **On**: the helper watches the sound server's and the sound chip's process the way it already watches the phone's home screen, a glance at `/proc` on each of its rounds, which costs nothing. When either starts anew, a small service sets the sound up again in the right order: it ends the sound chip's program, which the phone starts again at once (unless it is fresh already), and then ends and starts the server, so that it comes after. Then it waits for the speaker output, a few times over half a minute, sets the sound card up again if there is none, and sends music that was parked on the phone's silent output back to the speaker, now and for a minute while apps come back with new streams. The page says what it found and when: set up again, or gone for good, in which case the phone wants a restart. Opening the Tweaks page with Speaker on has it look too, without touching anything.

It never acts during a call, and it ends the sound chip's program at most once a minute, so a sound that keeps crashing cannot have it ended over and over. A player that had music loaded when the sound server went keeps a link to the old server and only finds out when it next plays: silence, and Play does nothing. Nothing on the phone can rebuild that link from outside, so after setting the sound up the service starts every music player anew, from its own launcher entry, and ends the Android side's sound program, which Android starts again at once together with its apps' sound. A player comes back on its front page; press play again. It needs the helper. It replaces the speaker watchdog of the separate [Headphone Fixer](https://github.com/bzupnick/sailfish-headphonefixer) app, which needed a permanent watcher, a 20-second check and a root path unit; this runs only when something started anew. Found and tested on a Callback 8020 by restarting the sound server and the sound chip's program by hand, each alone and both together.

## Keypad light

The phone can only switch the light behind the keys on or off, and in a dark room that can be too bright. **Tweaks**, **Keypad light** sets how bright it is: **Off**, **2 %**, **5 %**, **10 %**, **25 %**, **50 %** or **Full**. When you pick one, the keys light up for a few seconds so that you can see it. It needs the helper.

When they light up is still up to the phone: **Settings**, **Keypad**. **Off** here turns **Keypad backlight** off there, and any other choice turns it on. Off also keeps the keys dark when you close the phone on the charger: the phone lights them for a minute then, even with its own setting off.

There is no real dimmer in the phone. The helper switches the light off and on again 400 times a second, too fast to see, so 10 % means that it is lit for a tenth of the time. That takes 4 to 12 % of one of the phone's eight processor cores, and only while the keys are lit; the rest of the time the program sleeps. If a later version of Sailfish OS no longer allows this, Lights says so and the light is on or off, as before.

## Battery

Some home routers check on every phone over IPv6 every few seconds. Each check wakes the phone up, so it never really sleeps. On the phone this was made on, the router woke it about 12 times a minute, and the battery lasted about 3.5 days in standby instead of about 5. See the [battery test](docs/battery.md).

**Tweaks** in Lights has a setting for this: **IPv6 on Wi-Fi**. Set it to **Off** and the helper turns IPv6 off for every Wi-Fi network you use, now and when you join a new one. Wi-Fi keeps working over IPv4, which every home network has. Mobile data is not changed, because some operators work only over IPv6. Set it back to **On** to undo it.

It needs the helper. If your router does not do this, Off changes nothing, so you can just leave it On.

More tweaks will come there.

**Battery** shows the battery level, how much the phone draws right now (or how fast it charges, in watts) and the battery temperature, in red from 45 °C. With the helper it also shows, since you unplugged the charger: how much was used, how long a full battery lasts at that rate, how much of the time the phone slept, how often it woke up and what woke it most. The helper keeps these numbers only in memory, and only while the phone is on.

## Privacy

Lights goes online only for two things, both off at first:

- **Updates**: at most once a day, when you open Lights, it asks GitHub which release is the newest. Nothing about you or your phone is sent; GitHub sees only your IP address, as with any web page. Downloads go through the phone's browser.
- **Weather** on the front screen: when you look for your city, open-meteo.com gets the letters you type. After that it is asked for the forecast of your cities, by their position to about a kilometre, once an hour at most, and only when you look at the front screen or choose the weather in Lights. When you add a city it is asked at once. It sees your IP address too. Without a city nothing is asked.

The front screen shows who wrote or called, and never the text of a message. With **Names** set to hidden it shows only the app. To count new messages it keeps a number for each person under a code made from the name, not the name itself.

Android warns that notification access lets an app read and answer messages. Lights uses only which app a notification came from, its title and chat ID (to tell who wrote), whether it is silent or ongoing, and when it goes away. It does not read the message itself. Recent names are kept in memory only; the name and chat ID are saved only for the people you add, and removing the person deletes them.

Contacts are optional. They are used to show you the list and to find out whose number is calling, or which messenger name belongs to the person you picked. If you don't allow them, everything else works.

The system announces an SMS together with its text, so the text does pass through the helper. It is dropped right away: the app is told only that an SMS came, and from which number. The number of a call is passed on too. Lights looks it up in your contacts and does not save it.

## Good to know

- Tested on one phone, with Sailfish OS 5.3.0.27. A system update may break it. The front screen needs a recent Sailfish OS: if Lights says *Update Sailfish OS first*, do that under Settings, System, Sailfish OS updates, then turn it on again.
- Calls, missed calls and SMS have been tested with simulated events, not yet with a SIM card.
- One thing plays at a time and the newest wins. A light that was on "until read" comes back when the newer one has ended, and so does charging. If several wait, the newest of them shows.
- The helper keeps the closed phone awake while the lights move, or until a light with a set time has ended. Without the helper the phone falls asleep after about ten seconds, and the lights stand still until it wakes up.
- "Until read" moves for ten minutes, then stays lit, to spare the battery. For SMS it ends when the phone is unlocked.
- Battery: in a 17 hour test Lights used about 9 seconds of CPU time in all. See the [battery test](docs/battery.md). The front screen is newer and has [its own test](docs/battery.md#the-front-screen): it draws only while the outer screen is lit, about ten seconds at a time, and 100 looks use about 1.5 % of the battery, much like the phone's own front screen.

## Build

You need a JDK and the Android SDK with build-tools 36.0.0 and platform android-36.

```
./build.sh
```

The result is `out/lights.apk`, signed with a throwaway test key unless you set `KEYSTORE` and `KEYSTORE_PASS`. Android won't install it over a release signed with another key.

`helper/build.sh` makes `out/lights-helper.rpm`, with `out/lights.apk` inside, so build the app first. It needs Docker, and compiles the one small program in it (`helper/keys.c`) there too. The front screen is in `helper/front/`; `node dev/front-preview.js` makes the small pictures of it for the app.

`PHONE=<ip> dev/install.sh` installs the app and the helper over SSH. It needs root login by key.

The lights are driven by writing `0x<light> 0x<brightness>` to `/sys/class/leds/aw91xxx_led/dim`, with light 0 red to 4 blue.

The website is `docs/`. After a change to the changelog, the front screen's drawing code or the font: `node dev/site.js`.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Support

Lights is free. If you like it, you can [buy me a coffee](https://buymeacoffee.com/hozemigel).

## Licence

MIT. The font, Source Sans 3, is under the SIL Open Font License: see `licenses/`.
