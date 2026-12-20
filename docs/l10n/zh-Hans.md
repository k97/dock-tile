# Dock Tile — 简体中文 (zh-Hans)

How to review: [docs/l10n/README.md](README.md). Edit the **Translation** column, set
**Status** to `reviewed` for every row you checked (changed or not), then "Propose changes".
Status values: `machine` (not yet checked by a person), `reviewed`, `todo` (no translation yet).
Keep `%@`-style placeholders exactly as they are. `\n` means a line break, `\|` a pipe.

| Key | English | Translation | Status | Context |
|---|---|---|---|---|
| `alert.applyPopover.message` | Dock Tile will rebuild your pinned tiles with the new popover look and briefly restart the Dock. Your other Dock items won't be affected. | Dock Tile将使用新的弹出面板外观重建程序坞中的磁贴，并短暂重新启动程序坞。程序坞中的其他项目不受影响。 | reviewed | Confirmation message warning the Dock will restart when applying popover settings |
| `alert.applyPopover.title` | Apply to your Dock tiles? | 要应用到程序坞中的磁贴吗？ | reviewed | Confirmation title before rebuilding tiles to apply popover appearance settings |
| `alert.configUnreadable.message` | Your tiles haven't been changed. Dock Tile couldn't open its settings file and will quit. Check that you can open %@, then open Dock Tile again. | 你的磁贴未被更改。Dock Tile无法打开其设置文件，将会退出。请确认你可以打开%@，然后再次打开Dock Tile。 | reviewed | Launch alert message when the tile settings file can't be read; %@ = the file's full path. The app quits when the alert closes. |
| `alert.configUnreadable.quit` | Quit | 退出 | reviewed | Only button of the can't-read-tiles launch alert; quits Dock Tile |
| `alert.configUnreadable.title` | Dock Tile Can't Read Your Tiles | Dock Tile无法读取你的磁贴 | reviewed | Launch alert title: the tile settings file exists but could not be opened; the app quits after it |
| `alert.deleteTile.message` | This will permanently delete the tile and remove it from the dock. | 此操作将永久删除该磁贴，并将其从程序坞中移除。 | reviewed | Delete-tile confirmation message |
| `alert.menuBarOff.messageMany` | These tiles are only in the menu bar: %@. They stay in Dock Tile but won’t show anywhere until you turn this back on or add them to the Dock. | 以下磁贴仅在菜单栏中：%@。它们仍保留在Dock Tile中，但在你重新打开此选项或将其添加到程序坞之前，不会在任何地方显示。 | reviewed | Turn-off-menu-bar alert, several tiles; %@ = up to three tile names joined as a list, possibly ending with alert.menuBarOff.more ("2 more"). "Menu bar" is Apple's macOS menu bar. |
| `alert.menuBarOff.messageOne` | %@ is only in the menu bar. It stays in Dock Tile but won’t show anywhere until you turn this back on or add it to the Dock. | “%@”仅在菜单栏中。它仍保留在Dock Tile中，但在你重新打开此选项或将其添加到程序坞之前，不会在任何地方显示。 | reviewed | Turn-off-menu-bar alert, one tile; %@ = the tile's name. "Menu bar" is Apple's macOS menu bar. |
| `alert.menuBarOff.more` | %lld more | 另外 %lld 个 | reviewed | Last element of the tile list in the turn-off-menu-bar alert, after three names ("A, B, C and 2 more"); %lld = how many more tiles. Must read right for any count. |
| `alert.menuBarOff.title` | Turn Off the Menu Bar Icon? | 关闭菜单栏图标？ | reviewed | Alert title when turning off Dock Tile's menu bar icon while some tiles are only in the menu bar. "Menu bar" is Apple's macOS menu bar — use Apple's own term. |
| `alert.missingApps.message` | Some apps in your tiles can't be found on this Mac. Remove them from your tiles? | 你的磁贴中有些App在这台Mac上找不到了。要将它们从磁贴中移除吗？ | reviewed | Alert message offering to remove uninstalled apps from tiles |
| `alert.missingApps.title` | Some apps are no longer installed | 部分App已不再安装 | reviewed | Alert title when apps referenced by tiles can't be found on disk |
| `alert.missingAppsScan.foundMessage` | These apps can't be found on this Mac: | 在这台Mac上找不到以下App： | reviewed | Intro line of the manual scan results dialog; a list of tiles/apps follows |
| `alert.missingAppsScan.noneMessage` | Every app in your tiles is currently installed. | 你的磁贴中的所有App目前均已安装。 | reviewed | Message of the manual scan dialog when nothing is missing |
| `alert.missingAppsScan.noneTitle` | No Missing Apps | 没有缺失的App | reviewed | Title of the manual scan dialog when every tile app is installed |
| `alert.relocate.blockingMessage` | Dock Tile can't create or update this tile because it's running from a temporary, read-only location. This happens when the app is launched from Downloads. Move Dock Tile to your Applications folder and try again. | Dock Tile无法创建或更新此磁贴，因为它正从一个临时的只读位置运行。从“下载”文件夹打开App时会出现这种情况。请将Dock Tile移到“应用程序”文件夹，然后重试。 | reviewed | Message shown when a tile action is blocked because the app is translocated |
| `alert.relocate.checkbox` | Don't ask again | 不再询问 | reviewed | Checkbox to suppress future move-to-Applications nudges |
| `alert.relocate.message` | Dock Tile is running from outside your Applications folder. macOS may run it from a temporary, read-only location, which can stop new tiles from being created. Move it to Applications to make sure everything works. | Dock Tile正在“应用程序”文件夹之外运行。macOS可能会从临时的只读位置运行它，导致无法创建新磁贴。请将它移到“应用程序”文件夹，以确保一切正常。 | reviewed | Message of the launch-time nudge to move the app to Applications |
| `alert.relocate.title` | Move Dock Tile to Applications? | 要将Dock Tile移到“应用程序”文件夹吗？ | reviewed | Title of the prompt asking the user to move the app into the Applications folder |
| `alert.restartDock.checkbox` | Don't show this again | 不再显示 | reviewed | Checkbox label to suppress future Dock restart alerts |
| `alert.restartDock.message` | Dock Tile restarts the Dock to apply changes. This happens whenever you add, update, or remove tiles. Your current Dock items won't be affected. | Dock Tile会重新启动程序坞以应用更改。每次添加、更新或移除磁贴时都会如此。程序坞中现有的项目不受影响。 | reviewed | Alert message explaining Dock restart |
| `alert.restartDock.title` | Dock Restart Required | 需要重新启动程序坞 | reviewed | Alert title when Dock restart is required |
| `alert.revertToDock.message` | Your changes will be replaced by the version in the Dock. | 你的更改将被程序坞中的版本替换。 | reviewed | Revert to Dock Version confirmation message: the tile's unapplied edits are discarded and the version its Dock icon was built from comes back |
| `app.name` | Dock Tile | Dock Tile | reviewed | App display name |
| `button.add` | Add | 添加 | reviewed | Add button label in file picker |
| `button.addToDock` | Add to Dock | 添加到程序坞 | reviewed | Button to add tile to Dock |
| `button.applyToTiles` | Apply | 应用 | reviewed | Confirm button that rebuilds tiles to apply popover settings |
| `button.back` | Back | 返回 | reviewed | Back button label |
| `button.cancel` | Cancel | 取消 | reviewed | Cancel button in alerts |
| `button.checkForUpdates` | Check for Updates… | 检查更新… | reviewed | Button that triggers a manual Sparkle update check |
| `button.checkNow` | Check Now | 立即检查 | reviewed | Settings → Software Update: button that triggers a manual Sparkle update check |
| `button.confirm` | Confirm | 确认 | reviewed | Confirm button for alert dialogs |
| `button.createNewTile` | Create New Tile | 新建磁贴 | reviewed | Smart Add sheet — neutral button that starts a blank tile instead of a suggestion |
| `button.delete` | Delete | 删除 | reviewed | Delete button |
| `button.dockAdd` | Add | 添加 | reviewed | Tile Detail toolbar button: puts this tile in the Dock (short form of Add to Dock). Not the file picker's Add. |
| `button.dockRemove` | Remove | 移除 | reviewed | Tile Detail toolbar button: takes this tile out of the Dock (short form of Remove from Dock). It does NOT delete the tile — never use the word for Delete. |
| `button.done` | Done | 完成 | reviewed | Done button |
| `button.duplicate` | Duplicate | 复制 | reviewed | Duplicate button in context menu |
| `button.keep` | Keep | 保留 | reviewed | Button to keep uninstalled apps in tiles (dismiss the removal prompt) |
| `button.moveToApplications` | Move to Applications | 移到“应用程序”文件夹 | reviewed | Button that moves the app into the Applications folder |
| `button.newTile` | New Tile | 新建磁贴 | reviewed | Button to create first tile on empty state |
| `button.notNow` | Not Now | 暂不 | reviewed | Dismiss button for the non-blocking move-to-Applications nudge |
| `button.openAccessibilitySettings` | Open Accessibility Settings… | 打开无障碍设置… | reviewed | Button that opens the Accessibility pane in System Settings (Reduce Motion) |
| `button.openLoginItems` | Open Login Items Settings… | 打开登录项设置… | reviewed | Button that opens System Settings Login Items for approval |
| `button.remove` | Remove | 移除 | reviewed | Remove button |
| `button.removeAll` | Remove All | 全部移除 | reviewed | Button to remove all missing apps from tiles at once |
| `button.removeFromDock` | Remove from Dock | 从程序坞中移除 | reviewed | Button to remove tile from Dock |
| `button.resetToDefaults` | Reset to Defaults | 恢复默认设置 | reviewed | Button that restores popover appearance settings to their defaults |
| `button.revert` | Revert | 复原 | reviewed | Confirm button of the Revert to Dock Version alert |
| `button.reviewInTiles` | Review in Tiles | 在磁贴中查看 | reviewed | Button that navigates to the first tile containing a missing app |
| `button.save` | Save | 保存 | reviewed | Primary toolbar button that commits the popover appearance settings |
| `button.saving` | Applying… | 正在应用… | reviewed | Loading label on the Save button while applying settings to Dock tiles |
| `button.scanForMissingApps` | Scan | 扫描 | reviewed | Settings button that scans tiles for moved/uninstalled apps |
| `button.turnOff` | Turn Off | 关闭 | reviewed | Confirm button of the alert that turns off Dock Tile's menu bar icon |
| `button.update` | Update | 更新 | reviewed | Update button when tile is already in Dock |
| `button.useThisTile` | Use This Tile | 使用此磁贴 | reviewed | Smart Add sheet — button that creates a pre-filled tile from a suggestion |
| `emojiCategory.activity` | Activity | 活动 | reviewed | Emoji picker: section header |
| `emojiCategory.animalsNature` | Animals & Nature | 动物与自然 | reviewed | Emoji picker: section header |
| `emojiCategory.foodDrink` | Food & Drink | 食物与饮料 | reviewed | Emoji picker: section header |
| `emojiCategory.objects` | Objects | 物体 | reviewed | Emoji picker: section header |
| `emojiCategory.people` | People | 人物 | reviewed | Emoji picker: section header |
| `emojiCategory.symbols` | Symbols | 符号 | reviewed | Emoji picker: section header |
| `emojiCategory.travelPlaces` | Travel & Places | 旅行与地点 | reviewed | Emoji picker: section header |
| `empty.createFirstTile` | Create Your First Tile | 创建你的第一个磁贴 | reviewed | Header text for empty state |
| `empty.detail` | Detail | 详细信息 | reviewed | Placeholder text in detail view |
| `empty.noApps` | No apps configured | 未配置App | reviewed | Empty state text when no apps configured |
| `empty.noTiles` | No Tiles | 没有磁贴 | reviewed | Empty state text in sidebar |
| `error.appTranslocated` | Dock Tile is running from a temporary, read-only location and can't create tiles. Move it to your Applications folder and try again. | Dock Tile正从临时的只读位置运行，无法创建磁贴。请将它移到“应用程序”文件夹，然后重试。 | reviewed | Error when the app is translocated and cannot generate helper bundles |
| `error.bundleBuildInProgress` | This tile is already being rebuilt. Wait for that to finish, then try again. | 此磁贴正在重建。请等待完成后再试。 | reviewed | Error when a second build is requested for a tile whose helper bundle is already being built |
| `error.dockChangeNotKept` | The Dock didn't keep this change. Try again. | 程序坞未能保留此更改。请再试一次。 | reviewed | Error when Dock Tile wrote a change to the Dock (add, update or hide a tile) but the Dock did not keep it, even after one retry |
| `error.failedToCodeSign` | Failed to code sign helper bundle | 辅助程序包代码签名失败 | reviewed | Error when code signing fails |
| `error.failedToCopyBundle` | Failed to copy bundle | 拷贝程序包失败 | reviewed | Error when bundle copy fails |
| `error.failedToReadInfoPlist` | Failed to read Info.plist | 读取Info.plist失败 | reviewed | Error when Info.plist cannot be read |
| `error.failedToWriteInfoPlist` | Failed to write Info.plist | 写入Info.plist失败 | reviewed | Error when Info.plist cannot be written |
| `error.mainAppNotFound` | Main Dock Tile.app not found | 找不到主程序Dock Tile.app | reviewed | Error when main app bundle cannot be found |
| `filePicker.message` | Select one or more applications or folders to add | 选择要添加的一个或多个App或文件夹 | reviewed | Message in file picker dialog |
| `iconWeight.bold` | Bold | 粗体 | reviewed | Customise: icon weight picker option |
| `iconWeight.heavy` | Heavy | 特粗体 | reviewed | Customise: icon weight picker option |
| `iconWeight.light` | Light | 细体 | reviewed | Customise: icon weight picker option |
| `iconWeight.medium` | Medium | 中黑体 | reviewed | Customise: icon weight picker option |
| `iconWeight.regular` | Regular | 常规体 | reviewed | Customise: icon weight picker option |
| `iconWeight.semibold` | Semibold | 中粗体 | reviewed | Customise: icon weight picker option |
| `label.apps.arrangement` | Arrangement | 排列 | reviewed | Customise Tile: Apps card row — the grid the face uses |
| `label.apps.arrangement.threeByThree` | 3 × 3 | 3 × 3 | reviewed | Customise Tile: Arrangement value for 5 or more apps |
| `label.apps.arrangement.twoByTwo` | 2 × 2 | 2 × 2 | reviewed | Customise Tile: Arrangement value for 2–4 apps |
| `label.apps.glass` | A glass folder that follows Light and Dark Mode. | 跟随浅色和深色模式变化的玻璃文件夹。 | reviewed | Customise Tile: fixed sentence after the Apps caption (decided 2026-10-19: the dark appearance is system-dark) |
| `label.apps.header` | Apps | App | reviewed | Customise Tile: group header above the Apps card |
| `label.apps.note.all` | Shows all %lld apps, in tile order. | 按磁贴中的顺序显示全部 %lld 个App。 | reviewed | Customise Tile: Apps caption, 2–9 apps; %lld = app count |
| `label.apps.note.firstNine` | Shows the first 9 of %lld apps, in tile order. | 按磁贴中的顺序显示 %lld 个App中的前 9 个。 | reviewed | Customise Tile: Apps caption, more than nine apps; %lld = app count |
| `label.apps.note.none` | No apps yet — use Add under In This Tile. | 还没有App——请在“此磁贴中的项目”中点按“添加”。 | reviewed | Customise Tile: Apps caption when the tile has no apps (builder copy, not in the handoff) |
| `label.apps.note.one` | Shows the only app in this tile. | 显示此磁贴中唯一的App。 | reviewed | Customise Tile: Apps caption, one app |
| `label.apps.shown` | Shown | 显示 | reviewed | Customise Tile: Apps card row — how many apps the face shows |
| `label.apps.shownValue` | %1$lld of %2$lld | %2$lld 个中的 %1$lld 个 | reviewed | Customise Tile: Apps card Shown value, e.g. 9 of 12; %1$lld = shown, %2$lld = total (positional so a language may reorder them) |
| `label.appsBackground` | Dock Icon Background | 程序坞图标背景 | reviewed | App Grid inspector section for per-tile plate settings |
| `label.appsBackground.automatic` | Follow System | 跟随系统 | reviewed | App Grid background follows the macOS icon appearance |
| `label.appsBackground.charcoal` | Dark Grey | 深灰色 | reviewed | Fixed dark background for an App Grid icon |
| `label.appsBackground.custom` | Custom Colour | 自定义颜色 | reviewed | Native colour picker for an App Grid icon background |
| `label.appsBackground.hint` | Applies to this tile only. | 仅应用于此磁贴。 | reviewed | Caption under the App Grid background menu: the choice affects only this tile |
| `label.appsBackground.light` | Light | 浅色 | reviewed | Fixed light background for an App Grid icon |
| `label.appsFace.accessibility` | Apps face: showing %lld of this tile's apps | App视图：显示此磁贴中的 %lld 个App | reviewed | VoiceOver label for a tile preview showing the Apps face; %lld = number of app icons shown |
| `label.background` | Background | 背景 | reviewed | Customise Tile: background row label |
| `label.background.colour` | Colour | 颜色 | reviewed | Customise Tile: Colour background chip |
| `label.background.colour.accessibility` | Colour, filled with your colour | 颜色，以你选择的颜色填充 | reviewed | VoiceOver label for the Colour chip |
| `label.background.hint.colour` | Filled with your colour | 以你选择的颜色填充 | reviewed | Customise Tile: hint under Background when Colour |
| `label.background.hint.emojiColours` | Emoji keep their own colours. | 表情符号保留自身颜色。 | reviewed | Customise Tile: appended to the Background caption for an Emoji tile |
| `label.background.hint.mono` | White in Light Mode, black in Dark Mode | 浅色模式下为白色，深色模式下为黑色 | reviewed | Customise Tile: hint under Background when Mono |
| `label.background.hint.mono.static` | White tile with a coloured symbol | 白色磁贴配彩色符号 | reviewed | Customise Tile: hint under Background when Mono on macOS 15 (static white tile) |
| `label.background.mono` | Mono | 单色 | reviewed | Customise Tile: Mono background chip |
| `label.background.mono.accessibility` | Mono, white in Light Mode and black in Dark Mode | 单色，浅色模式下为白色，深色模式下为黑色 | reviewed | VoiceOver label for the Mono chip |
| `label.background.mono.static.accessibility` | Mono, a white tile with a coloured symbol | 单色，白色磁贴配彩色符号 | reviewed | VoiceOver label for the Mono chip on macOS 15 |
| `label.colour` | Colour | 颜色 | reviewed | Label for colour picker section |
| `label.colour.hint.deepened` | Deepened slightly so the symbol stays clear | 已略微加深，让符号保持清晰 | reviewed | Customise Tile: colour hint when the fill was darkened for contrast |
| `label.colour.hint.emoji` | Emoji keep their own colours | 表情符号保留自身颜色 | reviewed | Customise Tile: colour hint, Mono emoji tile (row disabled) |
| `label.colour.hint.fills` | Fills the tile | 填充磁贴 | reviewed | Customise Tile: colour hint, Colour tile |
| `label.colour.hint.tints` | Tints the symbol | 为符号着色 | reviewed | Customise Tile: Colour card caption for a Mono tile |
| `label.colour.hint.toned` | Toned for Light and Dark | 已针对浅色和深色调整色调 | reviewed | Customise Tile: colour hint, Mono tile |
| `label.colour.hint.toned.static` | Toned to stay clear on white | 已调整色调，在白色上保持清晰 | reviewed | Customise Tile: colour hint, Mono tile on macOS 15 |
| `label.iconSize` | Icon Size | 图标大小 | reviewed | Compact label for the icon size stepper (side-by-side with icon weight) |
| `label.iconWeight` | Icon Weight | 图标粗细 | reviewed | Label for the SF Symbol weight picker |
| `label.missingAppsScan` | Missing Apps | 缺失的App | reviewed | Settings row title for the missing-app scan |
| `label.missingAppsScanDescription` | Check your tiles for apps that have been moved or uninstalled. | 检查你的磁贴中是否有已被移动或卸载的App。 | reviewed | Settings row description for the missing-app scan |
| `label.notInstalled` | Not installed | 未安装 | reviewed | Badge/kind text shown for an app whose bundle is no longer on disk |
| `label.popover.animation` | Animation | 动画 | reviewed | Label for the popover animation segmented control |
| `label.popover.highlightOnHover` | Highlight on Hover | 悬停时高亮显示 | reviewed | Toggle label — show a background fill on the hovered item |
| `label.popover.layout` | Layout | 布局 | reviewed | Label for the Grid/List preview toggle in popover settings |
| `label.popover.listAlwaysLabelled` | List view always shows labels | 列表视图始终显示标签 | reviewed | Hint shown beside the disabled Show Labels control when previewing List |
| `label.popover.showLabels` | Show Labels | 显示标签 | reviewed | Toggle label — show app names under grid icons |
| `label.popover.size` | Popover Size | 弹出面板大小 | reviewed | Label for the popover size segmented control |
| `label.popover.spacing` | Spacing | 间距 | reviewed | Label for the popover item spacing segmented control |
| `label.popover.tileSize` | Tile Size | 磁贴大小 | reviewed | Label for the icon/cell size control inside the popover |
| `label.shareAnalytics` | Share anonymous usage data | 共享匿名使用数据 | reviewed | Label for the analytics opt-out toggle in Settings |
| `label.shareAnalyticsDescription` | Help improve Dock Tile by sending anonymous usage and crash reports. No personal data is collected. | 发送匿名使用情况和崩溃报告，帮助改进Dock Tile。不会收集任何个人数据。 | reviewed | Explanation under the analytics toggle |
| `label.addAppsAndFolders` | Add Apps & Folders | 添加App和文件夹 | reviewed | Tooltip on the Add button in Tile Detail's In This Tile section |
| `label.appSwitcherNeedsShowTile` | Turn on Show in Dock first — this only applies while the tile is in the Dock. | 请先打开“在程序坞中显示”——此设置仅在磁贴位于程序坞中时生效。 | reviewed | Tooltip on the disabled Show in App Switcher toggle when the tile is hidden |
| `label.showInAppSwitcher` | Show in App Switcher | 在App切换器中显示 | reviewed | Label for app switcher toggle |
| `label.showInMenuBar` | Show in Menu Bar | 在菜单栏显示 | reviewed | Tile Detail: toggle that lists this tile in Dock Tile's menu bar icon menu. "Menu bar" is Apple's macOS menu bar at the top of the screen — use Apple's own term. |
| `label.showTile` | Show in Dock | 在程序坞中显示 | reviewed | Label for show tile toggle |
| `label.softwareUpdate` | Software Update | 软件更新 | reviewed | Title of the software-update row in General settings |
| `label.softwareUpdateDescription` | You’re using version %@. Dock Tile checks for updates automatically. | 你正在使用版本%@。Dock Tile会自动检查更新。 | reviewed | Description under the software-update row; %@ is the current version |
| `label.startAtLogin` | Start tiles at login | 登录时启动磁贴 | reviewed | Label for the start-at-login toggle in Settings |
| `label.startAtLoginDescription` | Keep your tiles ready in the Dock so they respond instantly after you restart your Mac. | 让程序坞中的磁贴随时待命，重新启动Mac后也能立即响应。 | reviewed | Explanation under the start-at-login toggle |
| `label.style.appPreview` | App Grid | App网格 | reviewed | Customise Tile: Style picker card for the Apps face |
| `label.symbolColour` | Symbol Colour | 符号颜色 | reviewed | Customise Tile: colour row label for a Mono tile |
| `label.tileColour` | Tile Colour | 磁贴颜色 | reviewed | Customise Tile: Colour card header for a Colour tile |
| `label.tileIcon` | Tile Icon | 磁贴图标 | reviewed | Label for tile icon section |
| `label.tileIconSize` | Tile Icon Size | 磁贴图标大小 | reviewed | Label for tile icon size |
| `label.tileName` | Tile Name | 磁贴名称 | reviewed | Label for tile name field |
| `layout.grid` | Grid | 网格 | reviewed | Grid layout option |
| `layout.list` | List | 列表 | reviewed | List layout option |
| `itemMenu.forceQuit` | Force Quit | 强制退出 | reviewed | Popover item context menu: force quit (shown while Option is held) |
| `itemMenu.getInfo` | Get Info | 显示简介 | reviewed | Popover item context menu: open Finder's Get Info window |
| `itemMenu.hide` | Hide | 隐藏 | reviewed | Popover item context menu: hide the running app |
| `itemMenu.open` | Open | 打开 | reviewed | Popover item context menu: open the app or folder |
| `itemMenu.quickLook` | Quick Look | 快速查看 | reviewed | Popover item context menu: preview the item with Quick Look |
| `itemMenu.quit` | Quit | 退出 | reviewed | Popover item context menu: quit the running app |
| `itemMenu.share` | Share… | 共享… | reviewed | Popover item context menu: open the share sheet for a folder |
| `itemMenu.showInFinder` | Show in Finder | 在访达中显示 | reviewed | Popover item context menu: reveal the item in Finder |
| `menu.configure` | Configure... | 配置… | reviewed | Menu item to configure tile (opens main app) |
| `menu.configureTile` | Configure Tile | 配置磁贴 | reviewed | Tooltip for gear icon in popover |
| `menu.configureTileItem` | Configure Tile… | 配置磁贴… | reviewed | Tile submenu item in the menu bar and Dock menus: opens that tile in Dock Tile's window |
| `menu.copyDiagnostics` | Copy Diagnostics | 拷贝诊断信息 | reviewed | File menu item that copies recent diagnostic logs to the clipboard |
| `menu.hideInspector` | Hide Inspector | 隐藏检查器 | reviewed | View menu item (Hide Inspector, ⌥⌘I) that closes the Customise Tile inspector |
| `menu.newTile` | New Tile | 新建磁贴 | reviewed | Menu item to create a new tile |
| `menu.noAppsConfigured` | No apps configured | 未配置App | reviewed | Dock menu: disabled row when the tile has no apps |
| `menu.noConfiguration` | No configuration | 无配置 | reviewed | Dock menu: disabled row when the tile's config cannot be found |
| `menu.openDockTile` | Open Dock Tile… | 打开Dock Tile… | reviewed | Menu bar and Dock menu item that opens Dock Tile's main window |
| `menu.openInFinder` | Open in Finder | 在访达中打开 | reviewed | Menu item to open in Finder |
| `menu.options` | Options | 选项 | reviewed | Section divider in menu |
| `menu.quitDockTile` | Quit Dock Tile | 退出Dock Tile | reviewed | Menu bar icon's menu: quits Dock Tile (tiles already in the Dock keep working) |
| `menu.settings` | Settings… | 设置… | reviewed | App menu item that opens the inline Settings pane (⌘,) |
| `menu.showInspector` | Show Inspector | 显示检查器 | reviewed | View menu item (Show Inspector, ⌥⌘I) that opens the Customise Tile inspector |
| `popover.option.animation.default` | Default | 默认 | reviewed | Animation tier — default |
| `popover.option.animation.fast` | Fast | 快速 | reviewed | Animation tier — fast |
| `popover.option.animation.none` | None | 无 | reviewed | Animation tier — none |
| `popover.option.comfortable` | Comfortable | 适中 | reviewed | Spacing tier — comfortable |
| `popover.option.compact` | Compact | 紧凑 | reviewed | Spacing tier — compact |
| `popover.option.large` | Large | 大 | reviewed | Size tier — large |
| `popover.option.medium` | Medium | 中 | reviewed | Size tier — medium |
| `popover.option.small` | Small | 小 | reviewed | Size tier — small |
| `popover.option.spacious` | Spacious | 宽松 | reviewed | Spacing tier — spacious |
| `search.emojis` | Search emojis | 搜索表情符号 | reviewed | Search placeholder for emojis |
| `search.symbols` | Search symbols | 搜索符号 | reviewed | Search placeholder for symbols |
| `settings.dockLock` | Dock Lock | 程序坞锁定 | reviewed | Section header for the Dock Lock feature in Settings |
| `settings.dockLock.accessibilityGranted` | Accessibility access granted | 已授予无障碍访问权限 | reviewed | Status shown when Accessibility permission is granted |
| `settings.dockLock.accessibilityNeeded` | Accessibility access required | 需要无障碍访问权限 | reviewed | Status shown when Accessibility permission is missing |
| `settings.dockLock.accessibilityNeededDetail` | Dock Tile needs Accessibility access to keep the Dock in place. Turn on Dock Tile in System Settings. | Dock Tile需要无障碍访问权限才能固定程序坞的位置。请在“系统设置”中打开Dock Tile。 | reviewed | Explanation of why Accessibility access is needed |
| `settings.dockLock.anchor` | Keep Dock on | 将程序坞固定在 | reviewed | Label for the anchor display picker |
| `settings.dockLock.defaultDisplay` | Default (follow macOS) | 默认（跟随macOS） | reviewed | First option in the anchor picker — no lock, macOS default behaviour |
| `settings.dockLock.description` | Stop the Dock from jumping between screens on multi-display setups. It stays on the display you choose. | 防止程序坞在多显示器环境下于屏幕之间跳动。它会停留在你选择的显示器上。 | reviewed | Explanation under the Dock Lock toggle |
| `settings.dockLock.edgeCovered` | Another display touches the whole Dock edge of %@, so macOS can't move the Dock there. Shift one display in System Settings so part of that edge is free, or pick another display. | 另一台显示器贴住了%@放置程序坞的整条边，因此macOS无法将程序坞移到那里。请在“系统设置”中移动一台显示器，让这条边空出一部分，或选择其他显示器。 | reviewed | Shown when another display is arranged along the entire edge where the Dock sits (e.g. two equal displays stacked), which macOS never lets the Dock move onto |
| `settings.dockLock.lockedTo` | Dock is locked to %@ | 程序坞已锁定到%@ | reviewed | Indicator confirming the display the Dock is pinned to |
| `settings.dockLock.mainDisplay` | Main | 主显示器 | reviewed | Suffix marking the main display in the anchor picker |
| `settings.dockLock.moveFailed` | Couldn't move the Dock to %@. Try again in a moment. | 无法将程序坞移到%@。请稍后再试。 | reviewed | Error shown when the Dock could not be relocated; a Try Again button follows |
| `settings.dockLock.moving` | Moving Dock to %@… | 正在将程序坞移到%@… | reviewed | Progress message shown while the Dock is being relocated |
| `settings.dockLock.note` | Works with the Dock at the bottom, left, or right. Keeping it on a screen reserves a few pixels at that edge on your other displays. | 适用于位于底部、左侧或右侧的程序坞。将程序坞保持在一个屏幕上时，其他显示器的对应边缘会预留几个像素。 | reviewed | Footnote describing Dock Lock behaviour and trade-off |
| `settings.dockLock.openSettings` | Open System Settings… | 打开系统设置… | reviewed | Button that opens the Accessibility pane in System Settings |
| `settings.dockLock.perSetupNote` | Each set of connected displays remembers its own choice. | 每组已连接的显示器都会记住各自的选择。 | reviewed | Footnote under the Dock Lock display picker: the chosen display is remembered separately for each combination of connected displays (home, work…) |
| `settings.dockLock.primer.body` | Dock Lock keeps the Dock on the display you choose. To do that, Dock Tile needs Accessibility access so it can stop macOS from moving the Dock to your other screens. | “程序坞锁定”会让程序坞停留在你选择的显示器上。为此，Dock Tile需要无障碍访问权限，以阻止macOS将程序坞移到其他屏幕。 | reviewed | Explanation in the permission primer |
| `settings.dockLock.primer.continue` | Continue | 继续 | reviewed | Primary button in the permission primer that triggers the macOS dialog |
| `settings.dockLock.primer.notNow` | Not Now | 暂不 | reviewed | Secondary button in the permission primer that cancels enabling Dock Lock |
| `settings.dockLock.primer.reassurance` | Next, macOS will ask you to turn on Dock Tile in System Settings. You can turn this off any time. | 接下来，macOS会请你在“系统设置”中打开Dock Tile。你可以随时关闭此功能。 | reviewed | Reassurance line in the permission primer about what happens next |
| `settings.dockLock.primer.title` | Allow Accessibility Access | 允许无障碍访问 | reviewed | Title of the permission primer shown before requesting Accessibility |
| `settings.dockLock.retry` | Try Again | 重试 | reviewed | Button to retry a failed Dock relocation |
| `settings.dockLock.singleDisplay` | Connect a second display to use Dock Lock. With one screen the Dock stays exactly where macOS puts it. | 连接第二台显示器即可使用“程序坞锁定”。只有一个屏幕时，程序坞会停留在macOS放置的位置。 | reviewed | Note shown when only one display is connected |
| `settings.dockLock.spacesShared` | macOS keeps the Dock on the main display while “Displays have separate Spaces” is off, so it can't move to %@. Turn that option on in System Settings, then log out and back in. | 关闭“显示器具有单独的空间”时，macOS会将程序坞保留在主显示器上，因此无法移到%@。请在“系统设置”中打开此选项，然后退出登录并重新登录。 | reviewed | Shown when the macOS option “Displays have separate Spaces” (Desktop & Dock settings) is off; use Apple's own name for that option in your language |
| `settings.dockLock.toggle` | Lock Dock to one display | 将程序坞锁定到一台显示器 | reviewed | Label for the Dock Lock enable toggle |
| `settings.general` | General | 通用 | reviewed | Title of the General settings pane |
| `settings.login.registrationFailed` | Couldn’t turn this on — macOS refused the registration. %@ | 无法打开此功能——macOS拒绝了注册。%@ | reviewed | Shown under the Start tiles at login toggle when SMAppService registration failed; %@ is the system error |
| `settings.login.requiresApproval` | Approve Dock Tile in Login Items to finish enabling this. | 在“登录项”中批准Dock Tile以完成启用。 | reviewed | Shown when macOS is holding the login item for user approval |
| `settings.menuBar` | Menu Bar | 菜单栏 | reviewed | General: section holding the menu bar icon toggle |
| `settings.menuBar.toggle` | Show Dock Tile in the menu bar | 在菜单栏中显示Dock Tile | reviewed | General: toggle that adds Dock Tile's icon to the menu bar, listing the tiles and their apps |
| `settings.menuBar.toggleDescription` | Lists the tiles you choose and their apps. Turn on Show in Menu Bar in a tile to add it. Dock Tile keeps running in the background while this is on. | 列出你选择的磁贴及其应用。在磁贴中打开“在菜单栏显示”即可添加。开启后，Dock Tile会在后台持续运行。 | reviewed | General: caption under the menu bar icon toggle |
| `settings.popover` | Popover | 弹出面板 | reviewed | Section header and pane title for popover appearance settings |
| `settings.popover.configure` | Configure | 配置 | reviewed | Label for the Grid/List panel switcher in popover settings |
| `settings.popover.configure.subtitle` | Each layout's settings are saved independently | 每种布局的设置分别存储 | reviewed | Subtitle explaining that Grid and List popover settings are stored separately |
| `settings.popover.footer` | These settings apply to every tile's popover. List view always shows labels. Animation follows your system Reduce Motion setting. | 这些设置适用于每个磁贴的弹出面板。列表视图始终显示标签。动画遵循系统的“减弱动态效果”设置。 | reviewed | Explanatory footer under the popover settings form |
| `settings.popover.reduceMotion` | Animation is off because Reduce Motion is on in System Settings. | 由于“系统设置”中已打开“减弱动态效果”，动画已关闭。 | reviewed | Caption shown under Animation when the system Reduce Motion setting forces it off |
| `settings.popover.section.tiles` | Tiles | 磁贴 | reviewed | Section header for the per-item controls inside the popover settings |
| `sidebar.section.settings` | Settings | 设置 | reviewed | Sidebar section header for the inline app settings panes |
| `sidebar.section.tiles` | Tiles | 磁贴 | reviewed | Sidebar section header for the list of dock tiles |
| `sidebar.title` | Dock Tile | Dock Tile | reviewed | Navigation title for sidebar |
| `smartAdd.identity.browse` | Browse | 浏览 | reviewed | Smart Add: suggested tile name for browsers |
| `smartAdd.identity.chat` | Chat | 聊天 | reviewed | Smart Add: suggested tile name for social apps |
| `smartAdd.identity.ship` | Ship | 开发 | reviewed | Smart Add: suggested tile name for developer tools |
| `smartAdd.identity.together` | Together | 组合 | reviewed | Smart Add: suggested tile name for apps opened together |
| `smartAdd.identity.watch` | Watch | 观看 | reviewed | Smart Add: suggested tile name for video apps |
| `smartAdd.identity.work` | Work | 工作 | reviewed | Smart Add: suggested tile name for productivity apps |
| `smartAdd.privacyFootnote` | Learned on your Mac. Never leaves your device. | 在你的Mac上学习得出，数据绝不离开你的设备。 | reviewed | Footer note stating Smart Add suggestions are computed on-device only |
| `smartAdd.provenanceBanner` | Created by Smart Add from your recent apps. Rename it, restyle it or edit the apps — then add it to your Dock. | 由“智能添加”根据你最近使用的App创建。你可以重命名、更改样式或编辑其中的App，然后将它添加到程序坞。 | reviewed | Banner shown atop Tile Detail when a tile was just created by Smart Add |
| `smartAdd.reason.byCategory` | By category | 按类别 | reviewed | Reason chip — apps grouped by their app category |
| `smartAdd.reason.mostUsed` | Most used this week | 本周最常用 | reviewed | Reason chip — the most-used cluster this week |
| `smartAdd.reason.openedTogether` | Opened together | 经常一起打开 | reviewed | Reason chip — apps repeatedly opened in the same session |
| `smartAdd.settings.sectionHeader` | Smart Add | 智能添加 | reviewed | General settings section header for the Smart Add toggle |
| `smartAdd.settings.toggleDescription` | Learned on your Mac. Never leaves your device. | 在你的Mac上学习得出，数据绝不离开你的设备。 | reviewed | General: Smart Add toggle description |
| `smartAdd.settings.toggleTitle` | Suggest tiles from my apps | 根据我的App推荐磁贴 | reviewed | General: Smart Add toggle title |
| `smartAdd.title` | Add a Tile | 添加磁贴 | reviewed | Header title of the Smart Add suggestion sheet |
| `subtitle.chooseColour` | Choose a background colour for your tile | 为磁贴选择背景颜色 | reviewed | Subtitle for colour picker section |
| `subtitle.configureToAdd` | Configure to add apps | 配置以添加App | reviewed | Subtitle in empty state (grid view only) |
| `subtitle.iconSize` | Adjust the size of your icon within the tile | 调整图标在磁贴中的大小 | reviewed | Subtitle for icon size section |
| `symbolCategory.accessibility` | Accessibility | 无障碍 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.all` | All | 全部 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.arrows` | Arrows | 箭头 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.automotive` | Automotive | 汽车 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.cameraandphotos` | Camera & Photos | 相机与照片 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.commerce` | Commerce | 商业 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.communication` | Communication | 通信 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.connectivity` | Connectivity | 连接 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.devices` | Devices | 设备 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.draw` | Draw | 绘制 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.editing` | Editing | 编辑 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.fitness` | Fitness | 健身 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.gaming` | Gaming | 游戏 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.health` | Health | 健康 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.home` | Home | 家庭 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.human` | Human | 人类 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.indices` | Indices | 索引 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.keyboard` | Keyboard | 键盘 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.maps` | Maps | 地图 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.math` | Maths | 数学 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.media` | Media | 媒体 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.multicolor` | Multicolour | 多色 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.nature` | Nature | 自然 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.objectsandtools` | Objects & Tools | 物体与工具 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.privacyandsecurity` | Privacy & Security | 隐私与安全 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.shapes` | Shapes | 形状 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.textformatting` | Text Formatting | 文本格式化 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.time` | Time | 时间 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.transportation` | Transportation | 交通 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.variable` | Variable | 可变 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.weather` | Weather | 天气 | reviewed | Symbol picker: section header (SF Symbols category) |
| `symbolCategory.whatsnew` | What's New | 新增内容 | reviewed | Symbol picker: section header (SF Symbols category) |
| `tab.emoji` | Emoji | 表情符号 | reviewed | Emoji tab label |
| `tab.symbol` | Symbol | 符号 | reviewed | Symbol tab label |
| `title.customiseTile` | Customise Tile | 自定义磁贴 | reviewed | Title of the Customise Tile inspector beside Tile Detail |
| `title.deleteTile` | Delete Tile | 删除磁贴 | reviewed | Alert title for delete confirmation |
| `title.revertToDock` | Revert to Dock Version? | 要复原为程序坞中的版本吗？ | reviewed | Alert title: discard the tile's unapplied edits and go back to the version in the Dock |
| `tooltip.createNewTile` | Create new tile | 新建磁贴 | reviewed | Tooltip when add button is enabled |
| `tooltip.editFirst` | Edit current tile before creating another | 请先编辑当前磁贴，再创建新的磁贴 | reviewed | Tooltip when add button is disabled |
| `button.addATile` | Add a Tile… | 添加磁贴… | reviewed | Sidebar + / empty state: opens the Add a Tile dialog |
| `sidebar.dockTileSection` | Dock Tile | Dock Tile | reviewed | Sidebar section holding About |
| `settings.addingTiles` | Adding Tiles | 添加磁贴 | reviewed | General: section holding the Smart Add toggle and the Add a Tile row |
| `about.title` | About | 关于 | reviewed | About pane title |
| `about.version` | Version %@ | 版本%@ | reviewed | About: version line |
| `about.website` | Website | 网站 | reviewed | About: website row label |
| `about.feedbackTitle` | Found a bug or have an idea? | 发现错误或有新想法？ | reviewed | About: feedback card title |
| `about.feedbackBody` | Feedback goes straight to the developer. Diagnostics attach a log of what the app and its tiles did — nothing personal. | 反馈会直接发送给开发者。诊断信息会附上App及其磁贴的操作日志，不含任何个人信息。 | reviewed | About: feedback card body |
| `about.sendFeedback` | Send Feedback… | 发送反馈… | reviewed | About: opens the feedback email |
| `about.alsoFrom` | Also from Happy Machines | Happy Machines的其他作品 | reviewed | About: studio section header |
| `about.studioTitle` | Made by Happy Machines Company | 由Happy Machines Company打造 | reviewed | About: studio row title |
| `about.studioSubtitle` | A tiny product studio building nifty Mac apps that each fix one thing well. | 一家小型产品工作室，专做精巧的Mac App，每款只把一件事做好。 | reviewed | About: studio row subtitle |
| `about.spadesTitle` | Spades Audio | Spades Audio | reviewed | About: sibling product row title |
| `about.spadesSubtitle` | Per-app volume, EQ and output control for your Mac, from the menu bar. | 在菜单栏中为你的Mac提供按App调节的音量、均衡器和输出控制。 | reviewed | About: sibling product subtitle |
| `about.learnMore` | Learn More… | 进一步了解… | reviewed | About: opens spadesaudio.com |
| `menu.aboutDockTile` | About Dock Tile | 关于Dock Tile | reviewed | App menu |
| `popover.editing.remove` | Remove | 移除 | reviewed | Context menu / remove badge in the tile editor |
| `section.inThisTile` | In This Tile | 此磁贴中的项目 | reviewed | Tile Detail: apps section header |
| `label.editorHint` | Hover to remove · Drag to reorder | 悬停可移除 · 拖移可重新排序 | reviewed | Tile Detail: apps section caption |
| `tooltip.deleteTile` | Delete Tile | 删除磁贴 | reviewed | Tile Detail: trash button tooltip |
| `smartAdd.blankTitle` | Create a blank tile | 创建空白磁贴 | reviewed | Add a Tile: blank row title |
| `smartAdd.blankSubtitle` | Name it, pick an icon and add apps yourself. | 自行命名、选择图标并添加App。 | reviewed | Add a Tile: blank row subtitle |
| `smartAdd.orStartFrom` | or start from what you use | 或从你常用的App开始 | reviewed | Add a Tile: rule between blank row and suggestions |
| `smartAdd.noSuggestions` | No suggestions yet — Dock Tile learns from the apps you open. You can turn this off in General. | 暂无建议——Dock Tile会从你打开的App中学习。你可以在“通用”中关闭此功能。 | reviewed | Add a Tile: empty suggestions note |
| `label.addAppsTooltip` | Add apps or folders to this tile | 向此磁贴添加App或文件夹 | reviewed | Tooltip on the + Add button above the tile editor's popover preview. |
| `empty.createFirstTileDescription` | Group apps and folders behind one Dock icon. Start blank, or from a tile suggested from the apps you use. | 将App和文件夹归入一个程序坞图标。可以从空白开始，也可以从根据你常用App推荐的磁贴开始。 | reviewed | Zero-tiles description |
| `popover.editing.noAppsTitle` | No apps yet | 还没有App | reviewed | Tile editor: empty popover preview, title line. |
| `popover.editing.noAppsSubtitle` | Use Add to choose what opens from this tile. | 使用“添加”选择要从此磁贴打开的项目。 | reviewed | Tile editor: empty popover preview, subtitle line. |
| `about.diagnosticsBody` | A log of what the app and its tiles did. Attach it to an email when something looks wrong — it contains nothing personal. | 记录App及其磁贴所执行操作的日志。出现异常时，可将其附加到电子邮件中——其中不含任何个人信息。 | reviewed | About: Copy Diagnostics row description. |
| `about.feedbackRowBody` | Feedback goes straight to the developer. | 反馈会直接发送给开发者。 | reviewed | About: Send Feedback row description. |
| `about.diagnosticsTitle` | Diagnostics | 诊断信息 | reviewed | About: Copy Diagnostics row label. |
| `button.copy` | Copy | 拷贝 | reviewed | Generic Copy button label. |
| `tooltip.openSettings` | Settings | 设置 | reviewed | Tooltip for the settings toolbar button |
| `tooltip.revertToDock` | Revert to Dock Version | 复原为程序坞中的版本 | reviewed | Tile Detail: revert button tooltip and accessibility label, and the File menu item — discards unapplied edits, restoring the version the tile's Dock icon was built from |
| `tooltip.toggleCustomiseTile` | Toggle Customise Tile | 显示/隐藏“自定义磁贴” | reviewed | Tooltip and accessibility label of the toolbar button that opens or closes the Customise Tile inspector |
| `tooltip.toggleCustomiser` | Toggle Customiser | 显示/隐藏自定义面板 | reviewed | Tooltip and accessibility label of the Tile Detail icon, which opens or closes the Customise Tile inspector when clicked |
| `translation.helpImprove` | Help Improve… | 帮助改进… | reviewed | Button: opens the language's review sheet on GitHub |
| `translation.invite.message` | This translation was made by a machine and has not yet been checked by a native speaker. If something reads wrong, you can fix it on GitHub — no coding needed. | 此翻译由机器生成，尚未经过母语人士校对。如果有读起来不对的地方，你可以在GitHub上修改——无需编程。 | reviewed | One-time alert message inviting translation review |
| `translation.invite.title` | Dock Tile now speaks your language | Dock Tile现已支持你的语言 | reviewed | One-time alert title on first launch in a machine-translated language |
| `translation.reviewLine` | Machine translated. Not yet checked by a native speaker. | 已由 @zjh2008 的深蓝（DeepSeek Harness 云上长征）校对。 | reviewed | About: translation row description. Reviewers replace this in their language with who reviewed it, e.g. 'Reviewed by @handle'. |
| `translation.title` | Translation | 翻译 | reviewed | About: translation row label (shown only when the UI runs in a non-English language) |
