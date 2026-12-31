# Changelog

What changed in Lights, newest first. The website shows the same text: https://hozemigel.github.io/callback-lights/changes.html

To update with the helper, install the new `lights-helper.rpm`: since 1.9.4 it carries the app too. Without the helper, install the new `lights.apk`. Your settings stay.

## 2.3.5 (unreleased): Headphones that connect the wrong way round

### New
- **Headphones** on the **Tweaks** page (needs the helper), off at first. Some headphones, such as the Soundcore Space A40, set up the Bluetooth music link themselves and the wrong way round: they take the phone's listening end, the phone never gets an output for them, and music stays on the speaker. The phone offers that end so that another device can play music to it, and its sound server has no switch for that, so the repo now carries a small patch to Jolla's sound server that adds one (`pulseaudio/`, built as `lights-pulseaudio.rpm`). On, the helper sets that switch in the sound server's configuration and loads its Bluetooth module anew, so no device can take the listening end any more; off puts it back. The page says so when the patched sound server is missing, and Updates offers it. Until it is off, no other device can play music to the phone over Bluetooth. Nothing is changed during a call.

## 2.3.4 (2026-12-31): Happy New Year

### New
- **A New Year greeting on the front screen**: when your clock strikes midnight, the closed phone lights up and wishes you a happy new year in moving retro dots. For 24 hours it is the first page when nothing new is waiting; a volume key goes on to the clock. Pick one of seven, or Off, in the first row of the **Front screen** page: Fireworks, Glasses, Confetti, Fireplace, Cat, Snowy house or Cocoa. Close the phone while you are on that row to see it right away. The row is there on 31 December and 1 January only. At midnight it lights up in quiet hours too, but not while the phone is set to Do not disturb. This needs the helper, with the front screen turned on.

<img src="docs/new-year.png" width="560" alt="Seven New Year greetings in retro dots, all with 2027 and HAPPY NEW YEAR: fireworks, two glasses, confetti, a fireplace, a cat at the window, a house in the snow and a cup of cocoa">

## 2.3.3 (2026-12-31): Alarms first

### Fixed
- **The lights no longer flicker while an alarm rings.** The phone has its own light for a ringing alarm, and Lights was writing to the same five lights at the same time. Now Lights waits until the alarm is over. If something is still unread then, its light comes back. This needs the helper.

### Changed
- **Front screen, messages and missed calls**: volume down held shows the previous page, as on the other pages. A short press still asks CLEAR?

## 2.3.2 (2026-12-30): Groups named with an emoji, and 24 new emojis

### Fixed
- **A group whose name is only an emoji** looked like a message sent to you alone, because the front screen leaves emojis out of names. Now the emoji is above the name of the person, also on the page with the text. If there is no picture for it yet, it says GROUP.

<img src="docs/new-group.png" width="192" alt="A WhatsApp message from Ana in a group named with the fries emoji: small fries in dots above her name">
<img src="docs/new-group-text.png" width="192" alt="The text of a message in that group: the fries beside the WhatsApp sign, Ana below, and TONIGHT? with a pizza and a beer">
<img src="docs/new-group-word.png" width="192" alt="A message from Ana in a group named with an emoji that has no picture: GROUP above her name">

### New
- **24 more emojis in dots**, for such groups and in the text of messages: fries, pizza, burger, beer, coffee, wine, cake, football, basketball, car, house, dog, cat, music, game controller, sun, moon, star, plane, rocket, crown, skull, flower and money.

<img src="docs/new-emojis.png" width="560" alt="The 24 new emojis, drawn in dots">

## 2.3.1 (2026-12-30): Straight into the chat

### Fixed
- **Open phone, To message** is quicker. The phone asked the app twice to open the chat, so the app built it twice, and the start screen was seen for a moment first. Now the app is asked once, and the main screen stays dark until the chat is there, a second at most.

## 2.3 (2026-12-30): Every message on the front screen

### New
- **Every message, not just the last one**: when several messages of one chat are waiting, the front screen now shows them one under the other, in the order they came, each with a small blue mark. If they do not all fit, volume up goes on to the next ones, on up to three pages. When you have read them and another one comes, the page opens at the new one. In a group it says who wrote which. For this Lights reads the messages that wait, only while **Message text** is on; they are kept in memory only and not sent anywhere.

<img src="docs/new-messages.png" width="192" alt="Three messages of Mia, one under the other, each with a small blue mark">
- **Open phone, To message**: open the phone while a message is on the front screen and you are in that chat at once. Off until you turn it on under **Front screen**, **Messages**, **Open phone**. Thanks to brianewman.
- **A notice about new versions**: Lights asks you once whether it should tell you when a new version is out. The notice is silent, turns on no lights and says what is new. You can turn it on or off under **Updates**.

### Fixed
- After a restart the front screen was in English again, although another language was chosen. Thanks to 72ka.

## 2.2.2 (2026-12-29): Message text only when you ask for it

### New
- **Message text, After a key**: the closed phone first shows only who wrote and in which app, and volume up shows the text. So nobody nearby reads it before you do. When something new comes in that chat, its text waits for the key again. Thanks to brianewman.

<img src="docs/new-key-before.png" width="192" alt="First only who wrote: Mia, in WhatsApp">
<img src="docs/new-key-after.png" width="192" alt="After volume up: the text of the message">
- **Hold volume up on a message** and the next page comes at once, whatever is left to read. Thanks to brianewman.

### Changed
- **Front screen** in Lights is easier to read: everything about messages is now on a page of its own, **Messages**: which apps, names, message text and new messages. Your choices stay as they were.
- How long ago a message came is now in the middle of the page, unless the message goes on and 1/2 is beside it.
- With **Names** hidden, **Message text** says Hidden too, as the text does not show then. Your choice comes back with the names.

## 2.2.1 (2026-12-29): Long links no longer freeze the screen
<!-- serious -->

### Fixed
- **Message text could freeze the phone's screen**: a message with a very long link, or with many emojis in a row, could leave the home screen black for several minutes. Such messages now show at once. It could only happen with **Message text** set to shown.

## 2.2 (2026-12-29): Read your messages with the phone closed

### New
- **Message text on the front screen**. Turn it on under **Front screen**, **Message text**, and the closed phone shows what the message says, who wrote it and how long ago. A long one goes on with volume up, on up to three pages, and a short one, such as OK, is big and in the middle. Hidden until you turn it on. Thanks to brianewman.
- **Emojis in dots** in the text of a message: the most used ones, in colour. Others are left out.

<img src="docs/messages.png" width="548" alt="Four messages on the front screen: OK in big letters, SEE YOU with two emojis, a face with hearts for eyes, and a longer message with emojis in the text">
- **Exceptions in quiet hours**: choose apps that light up at night too, under **Notifications**, **Quiet hours**, **Exceptions**. With the helper, calls, missed calls and SMS can be chosen as well, and the front screen lights up for them too. Thanks to Educational_Ad_5728.
- **Lights in Czech**: the app, the front screen and the keypad switch in the top menu. Press the right key, **Language**, on the first page. More languages are coming. Thanks to 72ka.

### Changed
- With **Quiet hours** off, their page shows nothing else to set. Your hours and exceptions are kept.

### Fixed
- A message that came right after you closed the phone could go dark after a few seconds. It now gets its full ten.
- The explanation under **Music**, **Keys: volume** said that the keys do nothing else. Held, they turn the page.

## 2.1.1 (2026-12-29): Volume keys that do what you see

### Changed
- **Front screen, Music, with Keys: volume**: the music page now always shows the volume, so you can see what the keys do. Thanks to brianewman.
- On a dark front screen the first press only lights it, and the volume stays as it is. Thanks to brianewman.
- A short press is one step louder or quieter, and holding a key turns the page, as with **Keys: songs**. So you can get to the clock and the other pages while music plays. Thanks to dh3lix.

### Fixed
- **Holding a volume key** on the music page no longer changes the volume as well.

## 2.1 (2026-12-28): Colour balance, and weather where you are

### New
- **Colour balance** on the **Tweaks** page. The five lights are not equally strong: blue is by far the brightest, green the weakest. Lights now evens them out by itself, and you can set each colour yourself. Green stays a little weaker, as it is at its maximum already. Works without the helper. Thanks to matt220992.
- **Trying colours on the closed phone**: close the phone during **Test** or on the **Colour balance** page and the lights stay on for ten more seconds. The front screen counts them down.
- **Keypad light in the top menu** (needs the helper): Off, On, Automatic and how bright. Add it in the phone's **Settings**, **Top menu**, **Switches**: **Keypad light (Lights)**. The phone's own **Keypad backlight** there has the same icon, so it is best turned off. Thanks to copycatchiller.
- **Keys with lights** on the **Tweaks** page (needs the helper): on the closed phone the keys light up together with the lights, in the same rhythm, for a minute at most. Off until you turn it on. Thanks to matt220992.
- **Bounce**: the light runs from side to side with a fading tail, with three or more colours. And a new speed, **Very fast**. Thanks to matt220992.
- **Unread lights take turns**, eight seconds each, when several messages wait. Thanks to matt220992.
- **Blinks for** (needs the helper): how long a light on "until read" keeps moving: 10 minutes, as before, 30 minutes or always. Always uses much more battery. Thanks to dh3lix and matt220992.
- **Weather, My location**: the front screen shows the weather of the town nearest to you, with a small pin beside its name. Choose it under **Weather**, **Add a city**. It needs **Location** turned on in the phone, and the weather service gets only the town. Thanks to matt220992.

### Changed
- **An alarm you have just set shows first** when you close the phone.
- **Chase** is offered only with two or more colours. With one there was nothing to chase.
- **Tweaks**: the name of the chosen option stands above its description.

## 2.0.10 (2026-12-27): Music your way, and unread lights come back

### New
- **Front screen, Music**: choose what the volume keys do while music plays on the closed phone. **Keys: songs** changes the song, as before. **Keys: volume** makes it louder or quieter, with a bar on the front screen. **Hidden** leaves the music page out.

### Fixed
- **A light on "until read" comes back** when a newer one has ended, for as long as its message is unread.
- **Changing the song no longer changes the volume too** on the closed phone.

## 2.0.9 (2026-12-27): The lights keep moving

### Fixed
- **On the closed phone, off the charger, blinking and fading lights stood still after about ten seconds**, because the phone fell asleep. The helper now keeps it awake while they move, for ten minutes at most, and lets it sleep as soon as they end.

## 2.0.8 (2026-12-24): Keypad light Off stays off

### Fixed
- With **Keypad light** set to **Off**, the keys still lit up for a minute when you closed the phone on the charger. The phone does that by itself, even when its own setting is off. Now they stay dark.

## 2.0.7 (2026-12-24): The keypad light can be dimmed

### New
- **Keypad light** on the **Tweaks** page (needs the helper) sets how bright the light behind the keys is: Off, 2 %, 5 %, 10 %, 25 %, 50 % or Full. The phone itself can only switch it on or off. When you pick one, the keys light up for a few seconds to show it.
- When the keys light up is still up to the phone: **Settings**, **Keypad**. Nothing changes until you pick a brightness.

### Changed
- **New order in the menu**: Front screen, Notifications, Tweaks, Battery, Helper, Updates.
- The **Tweaks** page starts with the keypad light, then come sound, IPv6 and the blue light.

## 2.0.6 (2026-12-24): The next alarm before the weather

### Changed
- **With an alarm set, its page comes right after the clock** on the front screen, and the weather after it. Before, it was the last page. Without an alarm the weather follows the clock, as always.

## 2.0.5 (2026-12-23): Signal and Wi-Fi can be hidden

### New
- **Signal, Wi-Fi** is a new row on the **Front screen** page. **Hidden** leaves only the date, time and battery on the clock. They stay shown until you change it.

## 2.0.4 (2026-12-23): Signal and Wi-Fi on the clock

### New
- **Mobile signal and Wi-Fi** above the clock on the front screen: five bars with the kind of network (LTE, 3G), and Wi-Fi in three steps. Without a SIM card it says NO SIM, and in flight mode there is a plane.
- The closed phone does not measure the mobile signal: until the network changes, the bars stay as they were when you closed it, as on the phone's own page. Wi-Fi is always fresh.

### Fixed
- When its time is up, the front screen goes dark at once. Before, it glowed grey for up to a second first.

## 2.0.3 (2026-12-23): Weather for up to three cities

### New
- **Up to three cities** on the front screen. On the **Weather** row, left and right pick the city that shows first, and OK opens the list to add or remove one.
- **Close the phone on the Weather row** and the front screen starts with that city. After that it starts with the clock again, with your cities as the pages after it.

### Changed
- **Settings that need the helper are applied almost at once.** Before, it could take three seconds.
- The loading circle has its own place at the top right, with room around it.
- All cities show °C or °F by the first city on your list, unless the phone's own weather has a unit set.

## 2.0.2 (2026-12-23): The front screen no longer freezes

### Fixed
- **The front screen could freeze.** With the phone closed and off the charger, the phone fell asleep a second after the screen lit up: the picture stood still, the dots under CLEAR? stopped, and the screen could stay lit. Now it runs to the end and goes dark by itself.
- The phone's own "Call recorded" and "Could not save recording" no longer take up the front screen. They stay in the phone's notifications.

### New
- On a Sailfish OS too old for the front screen, Lights says **Update Sailfish OS first** instead of quietly turning it off again.

## 2.0.1 (2026-12-22): Sees the helper right away

### Fixed
- Lights said the helper was **Not installed**, although it was, until Lights had notification access.

### Changed
- Clearer steps after **Download**: the white browser page stays empty, which is normal. The file is in **Files**, **Downloads**.

## 2.0 (2026-12-22): A front screen in retro dots

<img src="docs/front.png" width="548" alt="Eight pages of the front screen: clock, message, clearing a message, missed call, music, weather, alarm and call">

### New
- **Front screen** (needs the helper): the outer screen of the closed phone in retro dots, with clock, messages, missed calls, calls, music, weather, alarm and charging. It is off until you turn it on in Lights, and turning it off brings back the phone's own screen.
- **Volume keys** work on it: next and previous page, next and previous song, snooze the alarm. On a message volume down asks **CLEAR?**, and once more clears it.
- **You choose** all apps or only yours, names shown or hidden, whether a new message lights the closed phone, and a city for the weather. The text of a message never shows.
- In quiet hours and with Do not disturb a new message does not light it. Calls and alarms still do.
- **Help** on that page shows every page and what the keys do.
- If the home screen ever has trouble with it, the phone's own screen comes back by itself.

### Changed
- **Tweaks**, **Sound out** says so when Bluetooth is chosen but no Bluetooth device is ready for sound.
- **Helper** shows **Update** only when the helper is older than the app.

## 1.9.8 (2026-12-21): Battery numbers that add up

### Fixed
- **Battery used** could show something like -97 %. It now counts from when you unplugged.
- **Wake-ups** counts real wake-ups from sleep, not every wake-up signal.

### Changed
- **Full battery lasts** says **Not known yet** until there is enough to tell: an hour, and 2 % used.

## 1.9.7 (2026-12-21): A clearer Battery table

### Changed
- What the phone did since you unplugged it is now a simple table: time, battery used, how long a full battery lasts, how much it sleeps, how often it wakes up and what wakes it most.

## 1.9.6 (2026-12-21): Sound out and the blue light

### New
- **Tweaks**, **Sound out** (needs the helper): Auto, Speaker or Bluetooth, for when sound gets stuck. Tested with Bluetooth headphones, not yet with a car radio or during calls.
- **Tweaks**, **Blue light**: the phone's own blue light for chats, which the helper turns off, can be turned back on.

### Changed
- A small turning circle shows while a setting is being applied. The version now sits next to Updates on the menu.

## 1.9.5 (2026-12-21): Check now shows that it works

### Changed
- **Updates**, **Check now** shows a turning circle for a moment, then the answer.

## 1.9.4 (2026-12-21): One file updates both

### Changed
- `lights-helper.rpm` now carries the app of the same version: install it and both are updated.
- **Updates** offers that one file. **Separate files** opens GitHub.

## 1.9.3 (2026-12-21): Updates

### New
- **Updates** in the menu, off at first, so Lights stays offline. Turned on, it asks GitHub at most once a day which version is the newest and offers the download. Nothing about you or your phone is sent. Lights has the internet permission for this.
- The **Helper** page shows the helper's version.

## 1.9.2 (2026-12-21): Battery and Tweaks

### New
- **Battery** shows the level, what the phone uses right now, the charging power in watts and the temperature, in red from 45 °C. With the helper it also shows what happened since you unplugged.
- **Tweaks**, a new page for extra settings. **IPv6 on Wi-Fi** moved there.
- The menu shows the version.

## 1.9.1 (2026-12-21): Important fix for the 1.9 helper

### Fixed
- The helper of 1.9 could stop the phone from starting: it stayed on the boot logo. If you installed that one, install a newer one before you restart the phone.

## 1.9 (2026-12-21): Battery setting, withdrawn

**Do not use this helper:** it could stop the phone from starting. 1.9.1 fixed it.

### New
- Lights starts with three rows: **Notifications**, **Battery** and **Helper**.
- **Battery**: turn IPv6 off on Wi-Fi (needs the helper). Some home routers wake the phone every few seconds over IPv6. In [the battery test](https://github.com/hozemigel/callback-lights/blob/main/docs/battery.md) standby went from about 3.5 to about 5 days with it off.

### Fixed
- The first arrow key press works as soon as the app opens.

## 1.8.1 (2026-12-20): Same app, same build every time

### Changed
- The same app as 1.8. The build now gives exactly the same APK every time.

## 1.8 (2026-12-20): Install the helper from the app

### New
- The first row, **Calls, SMS, charging**, opens a page with a **Download** button, and Lights says when the helper is installed.

## 1.7 (2026-12-19): People can have their own lights

### New
- WhatsApp can blink green for Mia and red for Alex: open an app, choose **Add a person** and pick them from your contacts.
- The helper installs by tapping the file, with no Terminal and no password.
- The helper turns off the phone's own blue light for chats, so it does not mix with your colours.

## 1.6 (2026-12-19): First public release

### New
- Your own light colours for app notifications. No root.
- An optional helper for calls, missed calls, SMS, charging and battery. It needed developer mode and root.
