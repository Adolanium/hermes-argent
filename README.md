<p align="center">
  <img src="media/argent.png" width="100%" alt="Hermes Argent — A theme for Hermes Desktop">
</p>

<p align="center">
  <strong><a href="https://github.com/Adolanium/hermes-argent/releases/latest/download/hermes-argent.zip">Download Argent</a></strong>
  &nbsp;&nbsp; · &nbsp;&nbsp;
  <a href="#install">Install</a>
  &nbsp;&nbsp; · &nbsp;&nbsp;
  <a href="#gallery">Gallery</a>
  &nbsp;&nbsp; · &nbsp;&nbsp;
  <a href="https://github.com/Adolanium/hermes-argent/releases/latest/download/Hermes-Argent.mp4">Full film &nbsp; ↗</a>
</p>

<p align="center">
  <strong>One sidebar for all your agents. The rest of the window is yours.</strong><br>
  Start in the center. Send a message and the composer settles beneath the conversation.
</p>

<a href="https://github.com/Adolanium/hermes-argent/releases/latest/download/Hermes-Argent.mp4">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="media/team.png">
    <img src="media/moonlight.webp" width="100%" alt="Switch from Forge to Design, choose Dark in Settings and watch a silver mountain range take shape in the conversation.">
  </picture>
</a>

<p align="center"><sub><strong>MOONLIGHT</strong> &nbsp; / &nbsp; Film excerpt &nbsp; · &nbsp; <a href="https://github.com/Adolanium/hermes-argent/releases/latest/download/Hermes-Argent.mp4">Download the full 40-second demo with sound</a></sub></p>

## Install

You need the redesigned **Hermes Desktop**. Hermes Argent is a standalone theme with one JavaScript file. No build step or changes to Hermes core are required.

1. Download **[hermes-argent.zip](https://github.com/Adolanium/hermes-argent/releases/latest/download/hermes-argent.zip)** and unzip it. Choose the named ZIP under [Releases](https://github.com/Adolanium/hermes-argent/releases/latest) if you’re browsing GitHub.
2. Move the extracted **hermes-argent** folder into `~/.hermes/desktop-plugins/`. Create the destination folder if needed. With a custom Hermes home, use `$HERMES_HOME/desktop-plugins/`.
3. In Hermes, open the command palette and run **Reload desktop plugins**.
4. Go to **Settings → Appearance**, select **Hermes Argent**, then choose **Light**, **Dark** or **Auto**.

<details>
<summary><strong>On macOS</strong> &nbsp; · &nbsp; Find the folder or install from Terminal</summary>

In Finder, press **⇧⌘G** and paste `~/.hermes/`. Open or create `desktop-plugins` there. The final path should be `~/.hermes/desktop-plugins/hermes-argent/plugin.js`.

If you downloaded the ZIP to Downloads, these commands extract and install it. They replace an existing Argent plugin file.

```sh
dest="${HERMES_HOME:-$HOME/.hermes}/desktop-plugins"
mkdir -p "$dest"
unzip -o "$HOME/Downloads/hermes-argent.zip" -d "$dest"
```

</details>

<details>
<summary><strong>From source</strong> &nbsp; · &nbsp; Install from a checkout</summary>

Run from the repository root, then follow steps 3 and 4.

```sh
dest="${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/hermes-argent"
mkdir -p "$dest"
cp desktop/plugin.js "$dest/plugin.js"
```

</details>

## Gallery

### Four agents, two machines

Open a conversation with Forge on a remote Mac, then switch to Design on your laptop. Each machine keeps its own group. Expand just the agents you’re working with.

[![Hermes, Design, Atlas and Forge grouped by machine, with a conversation open in Forge](media/team.png)](media/team.png)

### The first message

Choose a workspace above the composer. The model picker, permission controls and voice input stay within reach as you type. **Auto** follows your system appearance.

<table>
  <tr>
    <td width="50%"><a href="media/studio.png"><img src="media/studio.png" width="100%" alt="A new Design conversation in light mode"></a><br><strong>Light</strong> &nbsp; <sub>New chat</sub></td>
    <td width="50%"><a href="media/studio-dark.png"><img src="media/studio-dark.png" width="100%" alt="The same conversation and workspace in dark mode"></a><br><strong>Dark</strong> &nbsp; <sub>Same workspace</sub></td>
  </tr>
</table>

### A sidebar for Settings

Search from **Overview**, jump directly to a category, then choose **Back to app** to return to Chats. Hermes still handles every setting. Individual agents keep their own configuration.

<table>
  <tr>
    <td width="50%"><a href="media/settings-light.png"><img src="media/settings-light.png" width="100%" alt="Settings overview with the category sidebar and search field"></a><br><strong>Overview</strong> &nbsp; <sub>Light</sub></td>
    <td width="50%"><a href="media/appearance-dark.png"><img src="media/appearance-dark.png" width="100%" alt="Appearance with native color mode, accent and sidebar controls"></a><br><strong>Appearance</strong> &nbsp; <sub>Dark</sub></td>
  </tr>
</table>

## Good to know

<details>
<summary><strong>Missing theme, sidebar or centered composer?</strong></summary>

- Check for an extra folder after unzipping. There should be exactly one <code>hermes-argent</code> folder between <code>desktop-plugins</code> and <code>plugin.js</code>. Reload desktop plugins and check that Argent is enabled.
- The Settings sidebar needs a window at least 900 pixels wide. If you opened a subpage directly, visit the Settings overview once to load the categories.
- The composer can stay at the bottom in small windows, split chats, or when a long draft or pending approval needs the space.

</details>

<details>
<summary><strong>Update or uninstall</strong></summary>

To update, replace the installed <code>hermes-argent/plugin.js</code> with the one from the latest ZIP and run <strong>Reload desktop plugins</strong>. To uninstall, switch to another theme, remove the installed <code>hermes-argent</code> folder and reload desktop plugins.

</details>

<details>
<summary><strong>Compatibility and privacy</strong></summary>

Tested with the Hermes Desktop 1.1.2 renderer on macOS. Other platforms are unverified. Argent registers through the theme SDK and uses CSS and DOM observers for layout and navigation. This direct interface access falls outside the catalog’s SDK-only rule, so Argent is distributed for manual installation. Future changes to Hermes markup may require a theme update.

The plugin makes no network requests, loads no remote assets and stores no chat content. Additional navigation labels are in English.

</details>

<details>
<summary><strong>Behind Moonlight</strong> &nbsp; · &nbsp; Film and screenshot credits</summary>

The chat scenes use fictional agents and conversations staged with Argent’s stylesheet. The Settings screenshots come from an isolated Hermes renderer. The silver transition, pointer animation and moving landscape were created for the film.

Music generated with Sound. Effects from Monid and ElevenLabs, mixed with synthesized air and movement. The staged interface uses Hermes avatar samples and <a href="media/LUCIDE-LICENSE.txt">Lucide icons</a>.

</details>
