---
title: Connect your X account
description: So that people who trust you on X also hear what you say. Two steps, and you can undo them.
short: Connect your X account
group: You
order: 13
---
## Why you want this

Your key signs what you say. But the people who trust you know you from X. Until both sides point to each other, your key is a stranger to them, and your advice reaches nobody who trusts you on X, unless [somebody in their network confirms it](/manual/binding/).

{% tip %}
**Think about it first.** Once connected, everybody can see that your ratings and your trust come from your X account. If you would rather not have your name on them, skip this page. You can still use everything for yourself.
{% endtip %}

## Step by step

{% shot "connect", "The page My X accounts: step 1 Recovery file, not backed up yet. Step 2 Your key in your X bio, missing.", "" %}

{% steps %}
1. Click your photo at the top of the side panel. You see two steps.
2. {% w "account.statusBackup" %}: [save it](/manual/recovery-file/), if you have not done it yet.
3. {% w "account.statusBio" %}: press {% w "account.updateBio" %}. Attention shows you your bio with the key added.
4. Press {% w "bio.copyText" %}, open your profile on X, paste it into the bio, and save.
5. Come back and press {% w "bio.checkAgain" %}. When Attention sees the key in your saved bio, it asks {% w "bio.confirmTitle" %}
6. Press {% w "bio.confirm" %}. Now your key says the same as your bio, and both sides point to each other.
{% endsteps %}

{% shot "bio", "The page Update bio with three steps: why, copy the new bio, and check it.", "" %}

{% shot "bio-confirm", "Your X bio looks good. Is this your account? Confirm publicly that this account is yours. A button: Yes, confirm publicly.", "Nothing is said in public before you press this button." %}

Attention never changes your bio. You do that yourself on X. A bio has room for 160 characters and the key needs 63, so you may have to shorten your text.

When it worked, you read {% w "account.statusOk" %}, and there is a small green check mark at your photo.

## Several X accounts

Open the gear and choose {% w "settings.bindings" %}. You see every X account you have signed in with in this browser, and the key it uses. Several accounts can share one key.

## Undo it

Press {% w "account.unbindFromX" %}. Attention shows you your bio without the key, so you can copy it to X, and your key takes the confirmation back. Your keys stay, and the account stays disconnected until you connect it again.

## Do you have many accounts?

If you would rather not be asked each time, turn on {% w "settings.dataSync.autoSelfBind" %} under {% w "settings.dataSync" %}. Then your key confirms as soon as Attention sees it in your bio. It is off at the start.

{% sees "public" %}
Your bio is public, and so is the confirmation by your key. After you disconnect, others can still have a copy from before.
{% endsees %}
