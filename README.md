<p align="center">
  <img src="media/argent.png" width="100%" alt="Hermes Argent — A theme for Hermes Desktop">
</p>

<p align="center">
  <strong><a href="#install">Install from Git</a></strong>
  &nbsp;&nbsp; · &nbsp;&nbsp;
  <a href="https://github.com/Adolanium/hermes-argent/releases/latest/download/hermes-argent.zip">Download ZIP</a>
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

In the redesigned **Hermes Desktop**, open **Hermes Market → Plugins → Install from Git**. Paste this URL into **Repository**.

```text
https://github.com/Adolanium/hermes-argent
```

1. Click **Review repository**. Check that Hermes identifies **hermes-argent** as a **Desktop UI** plugin.
2. Hermes may label Argent **Unverified** because it’s outside the catalog. Review the [plugin source](desktop/plugin.js), then click **Install**.
3. In **Settings → Appearance**, choose **Hermes Argent**, then select **Light**, **Dark** or **Auto**.

**Updating Argent?** Review the same URL again, leave the commit pin empty and turn on **Advanced → Force reinstall** before installing. This replaces the existing Argent folder, including a copy installed from the ZIP. Save any local edits first.

<details>
<summary><strong>Install from a ZIP instead</strong></summary>

1. Download [hermes-argent.zip](https://github.com/Adolanium/hermes-argent/releases/latest/download/hermes-argent.zip) and unzip it.
2. Move the extracted <code>hermes-argent</code> folder into <code>~/.hermes/desktop-plugins/</code>. Create the destination folder if needed. If you use a custom Hermes home, use <code>$HERMES_HOME/desktop-plugins/</code>.
3. Run <strong>Reload desktop plugins</strong> in the command palette. Choose <strong>Hermes Argent</strong> in <strong>Settings → Appearance</strong>.

On macOS, press <strong>⇧⌘G</strong> in Finder and paste <code>~/.hermes/</code> to find the default folder. The installed file should be at <code>~/.hermes/desktop-plugins/hermes-argent/plugin.js</code>.

</details>

<details>
<summary><strong>From source</strong> &nbsp; · &nbsp; Install from a checkout</summary>

Run from the repository root. No build step is required.

```sh
dest="${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/hermes-argent"
mkdir -p "$dest"
cp desktop/plugin.js "$dest/plugin.js"
```

Run **Reload desktop plugins** in the command palette, then choose **Hermes Argent** in **Settings → Appearance**.

</details>

## Gallery

### Four agents, two machines

Open a conversation with Forge on a remote Mac, then switch to Design on your laptop. Each machine keeps its own group. Expand just the agents you’re working with.

[![Hermes, Design, Atlas and Forge grouped by machine, with a conversation open in Forge](media/team.png)](media/team.png)

### The first message

In a new bot chat, the active agent’s name sits above the composer. Use the picker beside **New chat** to start a conversation with another agent. Expand the status bar to show your enabled workspace and permission controls. **Auto** follows your system appearance.

<table>
  <tr>
    <td width="50%"><a href="media/studio.png"><img src="media/studio.png" width="100%" alt="A new Design conversation in light mode"></a><br><strong>Light</strong> &nbsp; <sub>New chat</sub></td>
    <td width="50%"><a href="media/studio-dark.png"><img src="media/studio-dark.png" width="100%" alt="The same conversation and workspace in dark mode"></a><br><strong>Dark</strong> &nbsp; <sub>Same workspace</sub></td>
  </tr>
</table>

### Around the workspace

Inbox marks unread results with a blue dot and a heavier title. Library keeps previews, file paths and source chats together. Agents, Connections, Routines and Hermes Market share the same compact headings and controls.

Use **Toggle status bar** in the command palette to show or hide the status row. The button fills in when the bar is open, white in dark mode and black in light mode.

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
<summary><strong>Why do my sidebar icons look different from the demo?</strong></summary>

The staged chat scenes use <a href="media/LUCIDE-LICENSE.txt">Lucide icons</a>. Argent keeps the built-in Hermes Desktop sidebar icons. There’s no icon pack to enable in Argent.

</details>

<details>
<summary><strong>Missing theme, sidebar or centered composer?</strong></summary>

- If Argent is missing, check that it’s enabled in **Hermes Market → Plugins**, then run **Reload desktop plugins** in the command palette. For a ZIP install, check for an extra folder after unzipping.
- The Settings sidebar needs a window at least 900 pixels wide. If you opened a subpage directly, visit the Settings overview once to load the categories.
- The composer can stay at the bottom in small windows, split chats, or when a long draft or pending approval needs the space.

</details>

<details>
<summary><strong>Uninstall</strong></summary>

Switch to another theme, remove the installed <code>hermes-argent</code> folder from <code>desktop-plugins</code> and run <strong>Reload desktop plugins</strong>.

</details>

<details>
<summary><strong>Compatibility and privacy</strong></summary>

Tested with the Hermes Desktop 1.1.2 renderer and Git installer on macOS. Other platforms are unverified. Argent registers through the theme SDK and uses CSS and DOM observers for layout and navigation. This direct interface access falls outside the catalog’s SDK-only rule. **Install from Git** and **Force reinstall** both work for this desktop plugin without a catalog listing. Future changes to Hermes markup may require a theme update.

The plugin makes no network requests, loads no remote assets and stores no chat content. Additional navigation labels are in English.

</details>

<details>
<summary><strong>Behind Moonlight</strong> &nbsp; · &nbsp; Film and screenshot credits</summary>

The chat scenes use fictional agents and conversations staged with Argent’s stylesheet. The Settings screenshots come from an isolated Hermes renderer. The silver transition, pointer animation and moving landscape were created for the film.

Music generated with Sound. Effects from Monid and ElevenLabs, mixed with synthesized air and movement. The staged interface uses Hermes avatar samples and <a href="media/LUCIDE-LICENSE.txt">Lucide icons</a>.

</details>
