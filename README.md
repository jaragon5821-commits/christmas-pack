# Chop's Christmas Special (pack)

Private friends-only NeoForge 1.21.1 modpack (NeoForge 21.1.265), delivered with packwiz.
This branch (test) is the live feed that players update from. main is for the finished release.
**If you see "Incompatible client! Please use NeoForge 21.1.265":** in Prism, right-click the instance, Edit, Version, select NeoForge and click Change version, pick **21.1.265**, then launch again. The server only accepts that exact NeoForge version.

## Playing (for friends)

### Install
1. Install [Prism Launcher](https://prismlauncher.org/) and make a new instance: Minecraft 1.21.1, NeoForge 21.1.265.
2. Set up the pack updater. If the server owner sent you an instance zip, use Prism's Add Instance, Import from zip instead of making the instance by hand, and skip to step 3. Otherwise:
   - Download `packwiz-installer-bootstrap.jar` (from the packwiz-installer-bootstrap releases) and put it in the instance's Minecraft folder (right-click the instance, Folder, Minecraft folder).
   - Right-click the instance, Edit, Settings, Custom commands, tick Custom commands, and in Pre-launch command enter: `"$INST_JAVA" -jar packwiz-installer-bootstrap.jar <pack link>`. The `<pack link>` is the pack.toml link the server owner gives you.
   - Each time you press Launch, packwiz updates the pack first, then the game starts.
3. Launch. The pack downloads and updates itself every time you start the game, so a first start takes a few minutes.

### Memory and performance
- Give the game 5 to 8 GB of RAM: Prism, Settings, Java, Memory, set both Minimum and Maximum. More is not better; on a 16 GB PC do not go above 8 GB. The game only warns you if you give it less than 5 GB.
- Shaders are on by default. If the game is slow, turn them off: Options, Video Settings, Shader Packs (Iris), then pick Off.
- Graphics settings are yours: after the first start the pack leaves your video and key settings alone when it updates.

### Voice chat
The first time you join, Simple Voice Chat asks you to pick your microphone. You can change it later in the Voice Chat settings (Options menu, or the voice chat settings key once it is bound).

### Getting help
Ask in the friends' Discord, or tell Josh. If the game says "Incompatible client", see the NeoForge fix above.
