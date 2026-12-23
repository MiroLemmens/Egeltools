# Changelog

All published EgelTools releases are preserved at <https://files.miro23.uk/egeltools/releases/>.

## 1.2.131 — 2026-12-23

- The incoming-attack alarm now always keeps playing until you dismiss it, whether it uses the default sound or your own YouTube link. It no longer follows the **ON/OFF** repeat button under the strategic-map button.
- That **ON/OFF** repeat button now only controls the farm village collection sound.

## 1.2.130 — 2026-11-28

- **Party trades** now also plan **theater plays**. A town with a theater and no play running needs the play's cost (10,000 wood, 12,000 stone, 10,000 iron) now. A running play is planned once it ends within a third of its length (40 hours on speed 1, 20 hours on speed 2), counting the town's production and farm village claims until it ends, the same way as running parties.
- A town with both a party and a theater due funds the one that starts first, the party on a tie. Each town's header shows both, with a line for what each needs, and a town that helps with both sends them in one trade.
- Every town's next celebration is planned before any town's second one. A town never gets more than fits in its warehouse right now; when that holds trades back, the town says the rest follows once a celebration starts.
- Running theaters that end later are listed at the bottom with the parties that are not planned yet, and keep nothing back until then.

## 1.2.129 — 2026-11-28

- Rebuild **Party trades** from scratch around city parties. A town with no party running needs the full party cost now; its own production is not counted. A running party is planned once it ends within a third of a party's length on your world (8 hours on speed 1, 4 hours on speed 2), counting its production and a farm village claim every 13 minutes until it ends.
- Towns whose party ends later than that, and towns that cannot hold a party, no longer keep anything back: they can give from their full stock. They are listed at the bottom of **Party trades** as not planned yet. Theaters are ignored.
- Idle towns come first, the cheapest to complete first, then running parties by their end time. Each town gets the towns whose last shipment arrives soonest, with as few trades as possible. When your towns cannot complete a party, you get up to three shipments of at least 1,000 and the rest shows as **Still missing**.
- Remove farm village exchanges and the **Next 90 minutes** time window from **Party trades**, and the **Party trades: exclude theaters**, **Party trades: farm villages** and **Party trades: every town keeps** settings.

## 1.2.128 — 2026-11-28

- Redesign the farm village trades in **Party trades**. Each one is now a tidy row with the village's name, what you give and get back (with resource icons and readable amounts) and its trade ratio, instead of a raw line of text. Farm villages open each town's plan under their own heading, followed by your **Towns** and anything **Still missing**, with amounts lined up in columns.
- Two-step farm village chains show both exchanges on two lines with one **Trade** button.
- **Party trades** buttons now give short, clear states (**Sent**, **Failed**, **Changed**, **Check trades**). After a farm village trade, that town's other trades say **Reload first** instead of a misleading **Waiting…** or **Changed**.

## 1.2.127 — 2026-11-28

- Rebuild how **Party trades** plans resources. Each party town first trades with the farm villages on its own island, using every village whose ratio is above 0.8 (up from above 1) and only resources it can spare. Your other towns then cover the rest, planned for all party towns at once so the slowest shipment arrives as early as possible. A shipment that arrives before a running celebration ends counts as on time, so nearby towns are kept for towns that need resources now. Within that, the plan uses as few trades as possible.
- **Party trades** farm village exchanges are now on by default (Captain required). Turn them off under **Settings → Culture → Party trades: farm villages**.
- A town is only offered as a **Party trades** source while it has at least 2,500 free merchant capacity.
- **Party trades** donor rows are listed by trade time and show the travel time next to the distance once the world speed is known.

## 1.2.126 — 2026-11-17

- Add an **Upgrade all** button to the **FV levels** side window next to the farming-village claim window. One click starts every farming-village expansion the game allows across all your towns, using Grepolis's new mass-upgrade, and reports how many expansions started and how many battle points they cost. The button counts the unlocked farming villages below level 6 that are not already expanding, and stays off when there are none.

## 1.2.125 — 2026-11-17

- Fix **Trade times** showing a trade time for the town the list starts from. Since 1.2.122 that first row showed the merchant setup time (00:00:56 on a speed 2 world) as though a trade to the town itself took that long. It reads 00:00:00 again, and hovering it says the times are measured from this town. Every other town keeps the trade time the game shows.

## 1.2.124 — 2026-11-16

- Fix the **Academy** overview leaving towns out when you pick a group. The **Group** picker now follows your Grepolis town groups as they are right now: a town that is in several groups is listed under each of them, also with **Sort by group**, and **No group** holds only the towns that are in no group at all. Until now each town was listed under a single group that EgelTools had remembered from the Recruit Optimizer, which could be empty or out of date, so towns went missing from their group.
- The research template a town is checked against has not changed: it still follows the group chosen for that town in the Academy window's side panel.

## 1.2.123 — 2026-11-16

- **Party trades** now proposes far more trades between your own towns. Until now a source town had to hold a full city party's cost of every resource (15,000 wood, 18,000 stone and 15,000 iron) before it could give anything, and a town that was itself short of one resource was skipped completely, so in practice only farm village exchanges were suggested. A source town now keeps only what its own celebrations still need after its production, loyalty claims and incoming trades, plus a safety floor, and a town short of stone can still send its spare wood. When no town can help, the row says why.
- Add **Settings → Culture → Party trades: every town keeps** to set that floor (5,000 of each resource by default). Raise it to protect building and recruiting stock, or set it to 0 to let towns spend everything beyond their celebration needs.

## 1.2.122 — 2026-11-16

- Fix **Trade times** showing trades as taking far longer than they do (three times as long on speed 4 worlds). Times now match the travel time the game shows in its trade window, and **Party trades** use the same corrected times. This undoes the doubling added in 1.2.105.

## 1.2.121 — 2026-11-03

- Fix the **Recruitment overview** stuttering and lagging while you scroll through your towns. EgelTools now fills in each town row once, as the game creates it, instead of re-checking and redrawing every visible row many times a second, so scrolling stays smooth even with a lot of towns.
- Fix the **Barracks** and **Harbor** recruitment summary re-drawing itself over and over while the window stayed open. It now refreshes only when the game's own recruitment window actually changes, which keeps those windows responsive too.

## 1.2.120 — 2026-11-03

- The **Recruitment overview** no longer replaces a town's saved troop totals whenever the game reports less free population than EgelTools remembers. The town's numbers are marked yellow with a dashed red border instead; open that town's barracks or docks to update them and clear the mark. Troops you recruit from the overview itself do not trigger the mark.

## 1.2.119 — 2026-11-03

- Fix **Trade times** with an active Captain: the Captain only makes trades to other islands twice as fast, so trades between towns on the same island now show their full in-game time instead of half. **Party trades** use the same corrected times. Hovering a time says whether the Captain bonus applies.

## 1.2.118 — 2026-11-01

- The **Academy** overview now opens taller (1010 pixels instead of 760, same width), so more towns fit without resizing. On smaller screens it still fills the screen, and you can still resize it yourself.

## 1.2.117 — 2026-11-01

- Fix the **Academy** overview showing only the top-left corner of each research icon in its header. The icons are now scaled from the game's own icon size, so the whole picture fits inside its frame.

## 1.2.116 — 2026-11-01

- The **Academy** overview now opens big enough to show every research column at once, plus about fifteen towns, instead of a small window you had to scroll sideways in. On smaller screens it fills the screen. You can still resize it yourself.

## 1.2.115 — 2026-11-01

- Fix the **Academy** overview cutting off the edges of the research icons in its header. Each icon is now shown whole, slightly smaller, with a thin frame around it, and the research columns are a little wider to make room.

## 1.2.114 — 2026-11-01

- The **Academy** overview now colours every research your template still requires yellow, not only the ones the town cannot start yet. A required research the town can start right now is plain yellow; one it cannot start yet (too few resources, research points or academy levels) is the darker, shaded yellow. Red now only marks researches outside the template.

## 1.2.113 — 2026-11-01

- The **Academy** overview's research icons now fit their header cells: each icon is a framed square centred above its column, instead of a shrunken icon that could sit off-centre or be cut off at the edges.

## 1.2.112 — 2026-11-01

- The **Academy** overview no longer shades every other column. Instead, a research cell is shaded darker when the town does not have enough resources or research points to start it, so you can see at a glance what each town can research right now. The legend explains the darker shade.

## 1.2.111 — 2026-11-01

- The **Academy** overview is more compact: the town column no longer repeats the town's group under its name, and the free research points now sit at the top right of the town cell, next to the name.

## 1.2.110 — 2026-11-01

- **Settings → Notifications** has a new **Browser notifications** option. Turn it off to stop the desktop pop-ups for farm villages ready to claim and recruitment resources delivered; the in-game alerts still show. It is on by default, so nothing changes until you turn it off, and EgelTools no longer asks for notification permission while it is off.

## 1.2.109 — 2026-11-01

- The **Academy** overview's research buttons fill their whole cell, and every other column is shaded so the columns are easy to follow. Cells are green once researched (or queued), red when not researched, and yellow when the town's template needs that research but the town cannot start it yet: too few resources or research points, or an academy level that is too low. The legend shows these three colours.

## 1.2.108 — 2026-11-01

- **Settings** is more compact: its eleven sections are merged into five. **Attacks** holds the incoming-attack alarm, its alarm sound and the non-cancellable movements filter. **Culture** holds Olympic Games, Show Orpheus and both Party trades options. **Trade & resources** holds recruitment needs in the trade window, the Trade times capacity and the Store silver amounts. **Notifications** and **Recruit Optimizer backup** stay as they were. Every option keeps its saved value, and hovering an option shows its longer explanation.

## 1.2.107 — 2026-11-01

- The **Academy** overview's **+** buttons are green when the town has the resources and research points to start that research, and grey when it lacks either. This applies to every research you could start, whether or not it is in the town's template. Researched cells keep their green or red **−**, and the legend explains each colour.

## 1.2.106 — 2026-11-01

- Fix the dock buttons changing order: **Incoming trades**, **Show CFs**, **Trade times**, **Party trades** and **Academy** now always appear in that order. Since 1.2.98, **Show CFs**, **Trade times** and **Party trades** moved behind **Academy** when Administrator was renewed during play or became active after the game loaded.

## 1.2.105 — 2026-11-01

- **Trade times** now show twice the previous travel time, and **Party trades** use the same doubled times when judging whether a suggested trade arrives in time.

## 1.2.104 — 2026-11-01

- The **Academy** overview scrolls inside its window in both directions, so every town and research column is reachable at any window size. The group and sort pickers, the colour legend and each town's resources wrap onto extra lines instead of being cut off when the window is narrow.
- The **Academy** dock button now has the same shape, hover and open state as the other EgelTools dock buttons. The overview's pickers and the Academy window's side panel use the EgelTools button colours: green for **Save City** and **Save Group**, cream for **Edit Template**, **Reset** and the **+**/**−** group buttons.

## 1.2.103 — 2026-11-01

- Remove the **MARKET** toggle from **Trade times**; the list no longer hides towns below Marketplace level 5. Use the trade-capacity switch to filter towns instead.

## 1.2.102 — 2026-11-01

- The **Academy** overview opens and refreshes much faster, especially with many towns: it no longer stalls the game for several seconds while it fills in the research grid. Research tooltips are now built when you hover a cell, so they always show current resources and research points.
- Opening an academy, saving a research template or changing the city group no longer makes the game stutter while EgelTools colours the research icons.

## 1.2.99 — 2026-11-01

- The **Academy** overview now opens in a regular Grepolis window, like the **Recruitment Simulator**: native frame and title bar, with **↻** (refresh) and close buttons at the top right. Drag it by the title bar and resize it from the bottom-right corner, and it comes to the front over other game windows when clicked. The group and sort pickers sit above the colour legend.

## 1.2.98 — 2026-11-01

Ports features from the EgelTools_Angepasst fork (based on 1.2.42), translated to English.

- Add the **Recruit Optimizer** box to the Barracks and Docks: unit targets saved per town or town group, each unit's current total and missing amount with a fill button, resource costs, recruitment time, and free population after the plan. It replaces the old per-unit totals above the unit list. The full **Recruitment Simulator** models research, spells, heroes, and building levels.
- Administrator's recruitment overview shows each town's target and missing units, with a **Fill troops** button.
- **Trade window: recruitment needs** (Settings, on by default) shows and fills in the resources a town's recruitment plan still needs. A delivery bell in the left icon column lists arrived deliveries, with an optional browser notification.
- Add the **Academy Planner**: an **Academy** dock button with an overview of every town's research against a saved template per town or group, also marked inside the Academy window.
- **Settings → Recruit Optimizer backup** exports, imports, and resets unit targets, and can sync them through your own Google Apps Script web app.
- **Town distances** is now **Trade times**: each row shows the trade time (HH:MM:SS) from world speed and Captain, with the distance in the tooltip, and Arrow Up/Down move like W/S. A new **MARKET** toggle, on by default, hides towns below Marketplace level 5. Distances follow the in-game travel calculator's town positions, loaded once on first use from `towns.txt` and `islands.txt`.
- Party trades: farm village trades need a ratio above 1, use one village per exchange (best ratio first), and offer two-step chains as one row with one button. Trades are only suggested when they get the town ready by the end of its celebration or shorten the wait after it by at least 10%.
- New **Notifications** settings: FV claim browser notification and alarm sound, recruitment delivery notifications, and the Incoming trades warehouse alarm popup and chime. FV claims also appear in the separate GrepoAlerts userscript when it is installed.
- Incoming trades marks resources whose warehouse will be full on arrival.
- **Settings → Store silver** sets the amount stored per town and the minimum kept (default 3,000 and 28,000); the button label follows the amount.
- The troop-queue button now sits at the same stacking level as GrepoData's settings button, so Grepolis windows moved over it cover it.

## 1.2.97 — 2026-11-01

- Remove the Notifications inbox, its dock button, preview popup, and styles.
- Bring back the **Incoming trades** dock button and window: every owned town receiving loaded trades, with live warehouse stock and capacity, next-arrival countdown, shipment count, incoming totals per resource, and unit-ratio icons. Town names switch to that town, and the window can be dragged by its header.
- Warehouse alarms live in Incoming trades again. A new alarm chimes and opens the window; alarm towns show a red card with **Dismiss alarm**, and the dock button shows the alarm count. Red-line rules (dominant resource, 60-second grace, alerts one shipment early) are unchanged.
- Action results and failed or unconfirmed party trades appear in the game's status bar again. Incoming attack and farming alarms keep their sounds and controls without an inbox entry.

## 1.2.96 — 2026-10-28

- Fix Town distances staying on its loading message and Party trades misbehaving whenever a trade-locked town gained resources. A stray notification call from 1.2.83 replaced the trade lock bookkeeping, so updating a lock threw an error that stopped the distance list, Party trades donor checks, and the once-a-second refresh of trade markers and advisor tools. Raised lock peaks are saved again, so locks also release correctly after a major spend.

## 1.2.89 — 2026-10-27

- Sending a party trade no longer raises a notification: the Trade button's Sent state and the Already in transit line confirm the shipment, while failed or unconfirmed sends still report in the Notifications inbox.

## 1.2.88 — 2026-10-27

- Stop mirroring Grepolis status bar messages into the Notifications inbox. The inbox is reserved for EgelTools' own declared events: action results, incoming attacks, farming reminders, and warehouse alerts. The game's status bar is no longer wrapped.

## 1.2.87 — 2026-10-27

- Mirror Grepolis status bar messages, including the trade on the way confirmation after sending resources, into the Notifications inbox so they stay readable after the bar fades. The native bar is unchanged, mirrored entries skip the EgelTools preview, and repeats group like other inbox entries.

## 1.2.86 — 2026-10-27

- Show the number of listed towns in the Show CFs dock button and the recommended-trade count in the Party trades button, in the same compact ` · N` format as Notifications. Both counts stay visible while their panels are open, and zero is shown as a number instead of a check mark.
- Refresh the CFs count every 10 seconds while its panel is closed, and build the first Party trades snapshot in the background so its count appears before the panel is opened. Later Party trades snapshots remain user-driven.

## 1.2.95 — 2026-10-28

- Show Help from the Nereids and Passionate Population in the town list's spell icons, next to Call of the Ocean, Population Growth and the other tracked spells. Their tooltips use the game's own power name.

## 1.2.94 — 2026-10-28

- Fix warehouse alerts for incoming trades that never appeared or vanished unseen. A shipment that overfills a warehouse with room left by more than 2,000 now alerts when it lands, even without an earlier shipment to mark the line.
- An alert raised one shipment before the line stays while the next delivery would still overfill, instead of clearing after 10 seconds because the warehouse was not full yet. Stock updates for other towns now get 60 seconds instead of 10 before an unconfirmed alert expires.
- A trade the game removes just before its arrival tick counts as delivered instead of cancelled. A town already in alarm is not chimed again for its next delivery.

## 1.2.93 — 2026-10-28

- Fix the Council of Heroes Assign here button being invisible in 1.2.92: add the `button_new` class the game’s square tile styles require.

## 1.2.92 — 2026-10-28

- Draw the Council of Heroes Assign here button with the game's own square "transfer in" tile, so it shares the Cancel travel button's frame, size, hover and disabled states and shows the native door-and-arrow icon.
- Match the game's spacing: 3px beside the Assign/Unassign button, or beside Cancel for a travelling hero, vertically centered the same way Cancel is.

## 1.2.91 — 2026-10-28

- Draw the Council of Heroes Assign here button with the same small square frame as the native Cancel travel button, with its own light house-and-arrow icon.
- Treat a travelling hero's arrival bar and Cancel button as one group: the Assign here button sits to the right of Cancel and never covers it or the timer. Without a journey it stays aligned right beside the Assign/Unassign button.

## 1.2.90 — 2026-10-27

- Give the Council of Heroes Assign here icon button the same double-bordered frame as the native Assign/Unassign buttons, with a gold icon that matches their text.
- Position it from the row's own layout instead of screen coordinates, so the game's UI scaling no longer shifts it, and keep it clear of other controls: it sits to the right of the native button cluster when that space is free and moves to the left side when a Cancel control or timer is in the way.

## 1.2.85 — 2026-10-27

- Show the Council of Heroes Assign here control as a compact native-styled icon button placed directly to the right of each hero's Assign/Unassign button and vertically centered with it. The tooltip names the action, and the icon dims while the action is unavailable.
- A row whose hero shows a town link instead of a button uses the button position of the other rows, or sits beside that link.

## 1.2.84 — 2026-10-27

- Make warehouse alerts compact horizontal rows with a clickable city name, native resource icons, live stored and incoming amounts, and an inline dismiss control. Remove the redundant Go to town button.
- Use only the resource with the largest total incoming delivery for red lines, arrival alerts, selection chimes, and automatic resolution. Already-full dominant resources are no longer skipped in favor of smaller resources.
- Refresh resource amounts without replacing the city link or dismiss control, preserving focus while the inbox updates.

## 1.2.83 — 2026-10-27

- Show the total number of entries in the Notifications button, including after opening the center, using the existing compact text and colors. Show zero when empty.

## 1.2.82 — 2026-10-27

- Add a native-styled Assign here button beside each owned hero in the Council of Heroes. Reassign an available or travelling hero to the selected city with one click, using normal game travel time.
- Use the same native confirmation popup as Orpheus before unassigning a city's hero or cancelling an incoming hero. Clear the destination before assigning the requested hero, serialize transfers, and block retries after an unconfirmed request.

## 1.2.81 — 2026-10-27

- Drag the Notifications window by its header using a mouse or touch. Header buttons continue to work normally.
- Keep the moved window within the viewport when resized, reopened, or updated with new notifications; retain its position while the page stays open.

## 1.2.80 — 2026-10-27

- Remove the retired Incoming trades window, its styles, rendering state, countdown and unit-ratio helpers, and window event handlers.
- Check warehouse status directly from town stock and incoming deliveries, keeping notification-center alerts, town navigation, and chimes independent of the removed window.

## 1.2.79 — 2026-10-27

- Remove the redundant Incoming trades dock button; warehouse alerts continue through Notifications.
- Match the Notifications button to the dock’s compact size, typography, shaded colors, hover and active states, with a visible keyboard focus outline.

## 1.2.78 — 2026-10-27

- Add a shared Notifications inbox for action results, incoming attacks, farming reminders, and incoming-trade warehouse alarms.
- Group repeated messages, show unread counts, and keep the latest 50 entries for the current page session. One brief preview replaces stacked popups; full messages remain readable in the inbox.
- Show compact warehouse alerts with a Go to town action. Dismissal and automatic resolution stay synchronized with Incoming trades, without forcing its detailed window open.

## 1.2.77 — 2026-10-27

- Keep incoming trades and warehouse arrival alarms working while another city is selected by reading Grepolis’s per-town trade collections. The same complete shipment data is used by Party trades.

## 1.2.76 — 2026-10-21

- Fix spell indicators for unselected towns by reading their segmented spell collections; the native getCastedPowers method always returns the selected town’s spells. Verified against live game data.

## 1.2.75 — 2026-10-21

- Show active spell indicators for every town using each town’s own spell data, and recognize native town-list row IDs.

## 1.2.74 — 2026-10-20

- Warn before replacing a hero travelling to the Orpheus target city, and cancel that journey before assigning Orpheus.

## 1.2.73 — 2026-10-19

- Add a saved Show Orpheus toggle under Settings → Culture overview, enabled by default. Turning it off immediately removes Orpheus controls and restores the native row spacing.

## 1.2.72 — 2026-10-19

- Fix island-quest town switching leaving the quest window stale: keep native command-list placeholders attached while visually hiding them, so Grepolis can complete its town-switch refresh.

## 1.2.71 — 2026-10-19

- Filter Town distances strictly above the available trade capacity threshold. Move the threshold into Settings → Town distances and add a themed sliding toggle in the title bar.

## 1.2.70 — 2026-10-19

- Add a saved Town distances toggle to show only towns with available trade capacity strictly below a configurable threshold (default 5,000). Set the threshold beside the toggle; towns with unknown capacity are excluded when filtering.

## 1.2.69 — 2026-10-19

- Align movement controls with the native attack-window actions using a shared wrapping layout and automatic container height. Use consistent button heights and reserve space for the Zapper ON label to prevent layout shifts.

## 1.2.68 — 2026-10-19

- Add a saved Settings → Attack movements toggle for removing non-cancellable movements, enabled by default. Switching it off restores automatically removed rows immediately; Zapper controls remain available in both modes.

## 1.2.67 — 2026-10-19

- Remove non-cancellable movement rows from the DOM. Add K cancellation, single-row Zapper, confirmed Zap All, and restoration on list close or Restore.
- Align compact EgelTools-styled movement controls in a wrapping attack-window row, with matching confirmation buttons.

## 1.2.66 — 2026-10-19

- Left-align the F2/siege timing row with the travel details and use a compact 24-hour date/time to fit beside the Sent units panel. Move the base-duration detail to the tooltip and allow wrapping in narrower windows.

## 1.2.65 — 2026-10-19

- Automatically detect revolt or siege from the native world's command version. Remove the conquest-system selector and ignore previously saved modes. Wait for world configuration when the mechanic is unavailable.

## 1.2.64 — 2026-10-19

- Show the projected siege end only when a colony ship is selected, assuming it lands successfully. Hide the base-duration detail in siege mode and allow the siege estimate without Helena; apply her bonus when she is present.

## 1.2.63 — 2026-10-19

- Detect Helena's base F2/siege duration automatically from native world settings, with `Game.game_speed` as a fallback. Remove manual duration entry and ignore old saved duration values; retain the selected F2/siege mode.

## 1.2.62 — 2026-10-19

- Show Helena’s projected F2 start or siege end in the attack screen using native unit travel time and her level bonus. Set the world’s base duration in hours once per conquest mode; the preference is saved per world. Times are labelled as local time and assume a successful attack with Helena accompanying it.

## 1.2.61 — 2026-10-19

- Change the late-arrival Orpheus overlay from yellow to orange for clearer visibility.

## 1.2.60 — 2026-10-19

- Overlay incoming Orpheus with transparent green when he reaches his destination by the next city party, or yellow when he arrives late. A city with no active party is ready now, so an incoming Orpheus is late.

## 1.2.59 — 2026-10-18

- Match the farm village trade button to the other Party trades buttons, including hover and disabled styling.

## 1.2.58 — 2026-10-18

- Avoid repeated idle alarm audio resets and prevent overlapping audio warm-ups during rapid clicks or key presses.

## 1.2.57 — 2026-10-17

- Hide towns with no available celebration actions from Available celebrations, including towns whose eligible celebrations are already running.

## 1.2.56 — 2026-10-17

- Remove Orpheus controls from the Available celebrations panel. Orpheus remains available in the native culture overview.

## 1.2.55 — 2026-10-17

- Scale forecast Villagers’ Loyalty resource rewards by world speed in Party trades, keeping the 13-minute collection assumption.

## 1.2.54 — 2026-10-17

- Add optional farm village exchanges to Party trades, with ratios strictly above 0.8, celebration reserves, warehouse room, and merchant-capacity checks. Revalidate each exchange before sending.

## 1.2.53 — 2026-10-17

- Add Settings → Party trades → Exclude theaters to omit theater costs from trade recommendations and donor reserves.

## 1.2.52 — 2026-10-17

- Add spell icons immediately after the native town list renders, using the same render hook as DIO hero indicators. Observe replacement lists as a fallback.

## 1.2.51 — 2026-10-17

- Correct Population Growth, Narcissism, and City Protection identifiers to use native Grepolis spell artwork.

## 1.2.50 — 2026-10-17

- Show active Call of the Ocean, Population Growth, Spartan Training, Narcim, and City Protection icons in the town selector, alongside DIO hero indicators. Refresh spell status every second.

## 1.2.49 — 2026-10-17

- Allow redirecting travelling Orpheus by cancelling his trip before transferring. Use the native Grepolis confirmation dialog when replacing a city hero.

## 1.2.48 — 2026-10-17

- Unassign Orpheus before transferring him, confirm replacement of destination heroes, and wait for each game request before proceeding. Assign to the clicked destination explicitly.

## 1.2.47 — 2026-10-17

- Compact culture controls into a native Orpheus icon with inline presence/arrival status and detailed tooltips.

## 1.2.46 — 2026-10-17

- Place Orpheus controls inside the native culture cards with matching parchment styling and consistent card heights. Update status in place to preserve scrolling and focus.

## 1.2.45 — 2026-10-17

- Mount Orpheus status and controls in the native Administrator culture overview city rows, refreshing as the overview opens and updates.

## 1.2.44 — 2026-10-17

- Show all cities in the culture overview with Orpheus presence, incoming arrival timing, and guarded per-city transfer controls. Hero transfers still require live game verification.

## 1.2.43 — 2026-10-17

- Switch the looping BD claim alarm from MP3 to PCM WAV to reduce audio decoding overhead while ringing.

## 1.2.42 — 2026-10-03

- Allow changing the Party trades time window by clicking its minute value. Default to 90 minutes, save the preference, and refresh recommendations when applied.

## 1.2.41 — 2026-09-26

- Clear Incoming trades warehouse alarms automatically once the town has room again (for example after queueing units or buildings), so the tracker no longer stays red until a page reload. Alarms tolerate stock updates that lag the arrival, and expire after 10 seconds for towns that never actually filled.

## 1.2.40 — 2026-09-14

- Fix permanent pending locks introduced in 1.2.39 by accepting successful callbacks without requiring a success flag or trade ID, while continuing to reject explicit errors.
- Reconcile requests with newly observed matching trade models when callbacks are lost.
- Show Waiting on proposals sharing a busy donor or destination and unlock them automatically after synchronization, without repeated pending-trade error banners or rebuilding the snapshot.

## 1.2.39 — 2026-09-14

- Validate proposed trades against live towns, resources, merchants, trade locks, receiver storage, and all loaded inbound deliveries before sending. Reject malformed payloads and disable unavailable proposals.
- Account for inbound shipments when allocating receiver space; preserve shortages that cannot fit and stop proposing trades when storage or the trade service is unknown.
- Serialize requests sharing a donor or destination. Keep uncertain requests blocked across Refresh and reconcile definitive late responses instead of permitting duplicate sends.

## 1.2.38 — 2026-09-12

- Fix missing incoming trades for the selected town: Grepolis Trade.isReturning() identifies deliveries to that town, not empty returning merchants. Keep resource-bearing deliveries in both the tracker and Party trades forecasts.
- Integrate warehouse notifications into the live tracker with red alarm cards, a red header and dock alarm count, automatic opening on a new alarm, and per-town dismissal.
- Keep alarm towns visible after the last delivery, and prioritize them above other receiving towns.

## 1.2.37 — 2026-09-12

- Make Incoming trades a compact 480 px floating window with readable town cards, grouped warehouse and incoming resources, and unit-ratio icons.
- Keep the header draggable, scroll long town lists inside the window, and keep its position within the viewport when reopened or resized.

## 1.2.36 — 2026-09-12

- Add a movable Incoming trades overview with live warehouse stock, next arrival, shipment counts, resource totals and matching unit-ratio icons for every receiving town.
- Sound the warehouse chime on selecting an alerted town, including native town switches, without repeating while the town stays selected.
- Place warehouse notifications above the quick-tools dock so the menu remains accessible.

## 1.2.35 — 2026-09-12

- Notify once when an incoming trade reaches the warehouse red line, with a short chime and a clickable bottom-left town card showing live storage and time until the next incoming trade.
- Share the red-line calculation between the toolbar marker and the all-town arrival monitor.

## 1.2.34 — 2026-09-11

- Share donor resources and trader capacity across the entire Party trades plan to prevent overbooking a city across destinations.
- Check current stock and available traders before sending, and prevent overlapping requests from the same city while its previous trade is processing.
- Recover from missing trade responses after 30 seconds with a Check trades status; confirmed failures remain retryable.

## 1.2.33 — 2026-09-10

- Added theater performances to Party trades, including eligibility, resource forecasts, and donor reserves shared with city parties.
- Prioritized underfunded idle celebrations, with shorter required donor routes first, ahead of running celebrations ending within 90 minutes.

## 1.2.32 — 2026-09-06

- Fixed the troop-queue window jumping when dragging starts by clearing its centering transform while preserving its visible position.

## 1.2.31 — 2026-09-05

- Fixed the unit queue failing to render after Party trades snapshot guards accidentally reached its renderer.

## 1.2.30 — 2026-09-05

- Allow sending the displayed Party trades even when outdated, without recalculating on send. Calculate only on opening or Refresh; show inline send status and allow retrying failed requests.

## 1.2.29 — 2026-09-05

- Prioritized shorter routes in Party trades before deficit coverage, preserving the 500-per-resource minimum, reserves, capacity limits, and refresh-only snapshot.

- Compacted Party trades into aligned rows and kept the displayed plan stable until Refresh, with live safety checks and inline trade status.

## 1.2.28 — 2026-09-05

- Adapted the collection timer to the selected time option, always using its Villagers' Loyalty duration.

## 1.2.27 — 2026-09-03

- Replaced the Town distances coordinate column with a **Trade** button that opens Grepolis trading for the target town without changing the selected town.

## 1.2.26 — 2026-09-02

- Optimized Party trades for arrival time by preferring shorter routes after complete deficit coverage, before using partial resource coverage to break remaining ties.

## 1.2.25 — 2026-09-02

- Kept population as the troop queue's overall headline, restored unit counts on the individual cards and land/sea subtotals, and added each card's population as a smaller `pop` value.

## 1.2.24 — 2026-09-02

- Changed the troop queue from unit counts to queued population totals, using each unit type's Grepolis population cost for the cards, sections, and overall summary.

## 1.2.23 — 2026-09-02

- Opened the troop-queue window in the center of the viewport while keeping it draggable.

## 1.2.22 — 2026-09-02

- Restyled the troop-queue window to match the other movable EgelTools parchment panels, including the shared dark header, refresh control, and close control.

## 1.2.21 — 2026-09-02

- Stopped the Barracks and Docks combined-unit totals from refreshing automatically inside an open window while retaining explicit refreshes through the existing DIO/GRCRT refresh button.

## 1.2.20 — 2026-09-02

- Matched the successfully tested **Store 3k** request exactly by sending `iron_to_keep`, `iron_to_store`, and `town_group_id: -1` without a `town_id`, so the active city does not interfere with the all-towns scope.

## 1.2.19 — 2026-09-02

- Kept **Store 3k** entirely request-scoped: it sends `town_group_id: -1` to Grepolis without changing the selected city group, while retaining the callback timeout that prevents the button from hanging.

## 1.2.18 — 2026-09-02

- Fixed **Store 3k** while a city group is selected by temporarily activating **All towns** (`-1`) for the native request, retaining `town_group_id: -1` in its payload, and restoring the original group afterward.
- Prevented an interrupted Grepolis callback from leaving **Store 3k** stuck on **Storing…**.

## 1.2.17 — 2026-09-01

- Confirmed that Grepolis keeps the bulk culture scope outside the request payload. Celebration **start all** actions now require **All towns** to be selected and show a red warning without sending when a town group is active.
- Prevented a DIO-TOOLS culture-control exception from leaving EgelTools bulk celebration buttons stuck on **Starting…** when Grepolis's callback chain is interrupted.
- Kept **Store 3k** on its verified single native request with **All towns** (`town_group_id: -1`).

## 1.2.16 — 2026-09-01

- Moved the Barracks and Docks unit grid down to reserve visible space for the combined totals, and restyled those totals to match Grepolis's native parchment UI.

## 1.2.15 — 2026-09-01

- Added town-local unit totals above buildable Barracks and Docks units, combining present units, units outside the town, and the remaining recruitment queue.

## 1.2.14 — 2026-09-01

- Kept the warehouse red line after a filling trade only when that trade overfills the live Grepolis capacity by at most 2,000 resources; larger overfills now put the line before the trade.

## 1.2.13 — 2026-09-01

- Made every celebration **start all** action and **Store 3k** pass **All towns** (`town_group_id: -1`) directly in the native request without switching the selected city group.

## 1.2.12 — 2026-08-30

- Made **Store 3k** submit with the **All towns** group (`-1`), then restore the previously selected group.

## 1.2.11 — 2026-08-30

- Kept **Collect** clear of the `+resources` amount and moved the **Collect / Store 3k** pair to the right.

## 1.2.10 — 2026-08-29

- Accounted for Grepolis's absolute `#fto_claim_button` anchor by moving **Collect** left and placing **Store 3k** in its former position.

## 1.2.9 — 2026-08-29

- Mirrored Grepolis's ID-specific **Collect** button float so **Store 3k** actually renders immediately to its right in the live farming overview.

## 1.2.8 — 2026-08-29

- Kept the **Store 3k** button visually to the right of **Collect** across farming-village layout variants.

## 1.2.7 — 2026-08-29

- Reduced background work by targeting and throttling DOM maintenance instead of rescanning all towns and farming villages after unrelated page mutations.
- Indexed Grepolis trade models once per warehouse-marker refresh instead of walking the full model graph separately for every visible trade.

## 1.2.6 — 2026-08-29

- Included underfunded city-party-capable towns with no active party in Party trades and protected their next-party resources when selecting donors.

## 1.2.5 — 2026-08-28

- Changed every celebration “start all” control to use one native Administrator overview request after selecting the **All towns** group, instead of sending a request for each city.

## 1.2.4 — 2026-08-28

- Moved Tampermonkey checks to the permanent cache-safe `?channel=stable` endpoint so new deployments are visible immediately through Cloudflare.

## 1.2.3 — 2026-08-28

- Enforced a 500-resource minimum for every non-zero resource in a recommended trade.
- Improved donor allocation so it closes small deficits with a useful shipment and avoids leaving sub-500 fragments for a follow-up trade.
- Re-ranked capacity-limited proposals to prefer donors that complete deficits cleanly.

## 1.2.2 — 2026-08-28

- Rebuilt the Party trades window with a resilient two-column card layout that keeps names, resources, distances, and actions from colliding.
- Constrained the window to the viewport and made its body independently scrollable.
- Preserved scroll position and focused trade controls across automatic refreshes.

## 1.2.1 — 2026-08-28

- Added Tampermonkey automatic-update metadata using the stable hosted script URL.
- Added versioned release publishing and hosted release history.

## 1.2.0 — 2026-08-28

- Preserved the existing EgelTools build as the release-history baseline.
