---
title: The recovery file
description: Your key exists only in this browser. This one small file is what gets it back when the computer breaks.
group: You
order: 12
---
## Save it

{% steps %}
1. Press {% w "recovery.save" %} at the start of the side panel. Or open the gear and choose {% w "settings.users" %}.
2. There, you can tick {% w "recovery.passwordOption" %}.
3. The file is in your downloads. Its name is *attention-recovery-* and the date. Move it to a safe place: a USB stick in a drawer, or your password manager.
4. Attention asks {% w "recovery.askSaved" %} Look first, then press {% w "recovery.savedYes" %}.
{% endsteps %}

The reminder disappears when every key has been saved. When you make a new key later, it comes back.

## With or without a password?

| The file | Good | Bad |
| --- | --- | --- |
| **Without** | You can always open it | Everybody who has the file has your key |
| **With** | The file is useless to others | If you forget the password, it is useless to you too |

At the moment, more people lose a key than have one stolen. That is why the password is your choice and not a must.

## Get your keys back

{% shot "recover", "I have a recovery file. Choose the file you saved from Attention. A button: Choose file.", "" %}

{% steps %}
1. In a new browser, open Attention and press {% w "start.agreeHaveKey" %}.
2. Choose {% w "recovery.have" %}, then {% w "recovery.choose" %}.
3. Type the password, if the file has one.
{% endsteps %}

Your keys are back, and with them everything you have said, because that is stored on [the relays](/manual/relays/). Keys that are already in the browser stay as they are.

{% tip %}
If you remove Attention from Chrome, the keys in it are deleted. Save the file **before** you do that.
{% endtip %}

## What is in it

All keys you can sign with, their names, and which X accounts they belong to. The recovery phrase of 12 words is not in it. A key that you only watch is not in it either, because there is no secret to save.

{% sees "private" %}
The file is written only when you ask for it, and only to your own computer. Attention keeps no copy anywhere, not at Google either.
{% endsees %}
