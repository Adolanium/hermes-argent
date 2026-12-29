<p align="center">
  <a href="media/Hermes-Argent.mp4?raw=1"><img src="media/argent.png" width="100%" alt="Hermes Argent — A theme for Hermes Desktop"></a>
</p>

<p align="center">
  <a href="hermes-argent.zip?raw=1"><strong>Download Argent</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="media/Hermes-Argent.mp4?raw=1"><strong>Watch Moonlight</strong> &nbsp; 0:40</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#install">Install</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#gallery">Gallery</a>
</p>

**Hermes Argent** brings your agents, devices and conversations into one sidebar. Start a chat in the center of the window. Send your first message and the composer settles beneath the conversation.

[![In a new chat, open Settings, select Appearance, switch to Dark and return to the same chat](media/appearance.webp)](media/Hermes-Argent.mp4?raw=1)

<p align="center"><sub>From the film <em>Moonlight</em> &nbsp; / &nbsp; Settings → Appearance → Dark</sub></p>

## Install

Download the [desktop plugin](hermes-argent.zip?raw=1) and unzip it. Move the entire <code>hermes-argent</code> folder into <code>~/.hermes/desktop-plugins/</code>. If you use a custom <code>HERMES_HOME</code>, use its <code>desktop-plugins</code> folder instead.

1. Run **Reload desktop plugins** in the Hermes command palette.
2. Open **Settings → Appearance** and select **Hermes Argent** in the theme picker.
3. Choose **Light**, **Dark** or **Auto** to follow your system.

<details>
<summary><strong>Install from a checkout</strong></summary>

Run from the repository root. The plugin ships as one JavaScript file with no build step.

```sh
dest="${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/hermes-argent"
mkdir -p "$dest"
cp desktop/plugin.js "$dest/plugin.js"
```

To remove Argent, select a different theme, remove the installed <code>hermes-argent</code> folder and reload desktop plugins.

</details>

## Gallery

### From one agent to a whole studio

Expand an agent to see its threads, or collapse it to make room for another. The sidebar keeps local and remote machines grouped so you can see where a conversation lives.

[![Four agents across two devices, with a conversation open in Forge](media/team.png)](media/team.png)

### The first message

The workspace, model picker and approval controls stay with the composer. Split panes, long drafts and pending approvals can move it to the bottom early so the next action stays within reach.

<table>
  <tr>
    <td width="50%"><a href="media/studio.png"><img src="media/studio.png" alt="A new Design chat in light mode"></a><br><strong>Light</strong> &nbsp; <sub>New chat</sub></td>
    <td width="50%"><a href="media/studio-dark.png"><img src="media/studio-dark.png" alt="The same workspace in dark mode"></a><br><strong>Dark</strong> &nbsp; <sub>Same workspace</sub></td>
  </tr>
</table>

### Settings, one click away

Jump between sections with the category list on the left. **Overview** opens the searchable directory. **Back to app** returns to Chats. Hermes provides the categories, controls and saved values. Each agent keeps its own configuration.

[![The Argent settings sidebar with native notification controls and sound preferences](media/notifications-dark.png)](media/notifications-dark.png)

<p align="center">
  <a href="media/settings-light.png">Overview in light</a> &nbsp;·&nbsp;
  <a href="media/settings-dark.png">Overview in dark</a> &nbsp;·&nbsp;
  <a href="media/appearance-light.png">Appearance in light</a> &nbsp;·&nbsp;
  <a href="media/appearance-dark.png">Appearance in dark</a>
</p>

## Compatibility

Tested with the redesigned **Hermes Desktop 1.1.2** renderer on macOS. Other platforms are unverified. The Settings sidebar appears in windows at least 900 pixels wide. If you open a subpage directly, visit the Settings overview once to load the category list. Smaller windows use the regular navigation.

Argent registers through the Desktop theme SDK. It also uses CSS selectors and DOM observers for layout and navigation. This private build requires no changes to Hermes core, but **it fails the catalog validator’s SDK-only rule** for direct access to the app interface. Changes to Hermes markup may require an update.

The plugin makes no network requests, loads no remote assets and stores no chat content. The theme follows Hermes’ appearance settings. The added navigation labels are in English.

<details>
<summary><strong>Verification and packaging</strong></summary>

```sh
node --test tests/*.mjs
python3 scripts/package.py
```

The packaging script checks that the ZIP contains only <code>hermes-argent/plugin.js</code> and matches the source byte for byte.

The optional integration test requires Playwright with Chromium and the packaged Hermes web app. Run <code>node tests/renderer/settings.mjs</code>. Set <code>HERMES_WEBAPP</code> for a custom renderer path, <code>CHROMIUM_PATH</code> for a browser executable and <code>SCREENSHOTS</code> for an output directory. It blocks network traffic and tests navigation, search, mode changes, a switch, window resizing and plugin cleanup with a simulated SDK host.

</details>

<details>
<summary><strong>About the film and screenshots</strong></summary>

<i>Moonlight</i> follows a fictional team working on the closing shot of a film. The chat views are staged using Argent’s stylesheet. Settings was captured in the packaged Hermes renderer with isolated data. The pointer, silver transition and moving mountain range are film effects. The film makes no claim about a model’s output or response time.

Original instrumental generated with Sound. Effects from Monid and ElevenLabs, mixed with synthesized movement. The staged interface uses Hermes avatar samples and <a href="media/LUCIDE-LICENSE.txt">Lucide icons</a>.

</details>
