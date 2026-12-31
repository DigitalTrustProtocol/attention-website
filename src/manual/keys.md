---
title: Keys and accounts
description: There is no sign-up. Instead of an account at a company you have a key, and it belongs to you alone.
group: You
order: 11
---
## What a key is

A key is a pair. The **secret** part signs what you say. The **public** part, which starts with *npub*, lets everybody check that it was really you. There is no company that can block it, and also none that can send you a new one. So [save it](/manual/recovery-file/).

## Make your first key

{% shot "welcome", "Before you start: what Attention reads, and what becomes public. Three buttons: Agree and create my key, Agree, I already have a key, and Not now.", "" %}

{% steps %}
1. Open X, sign in there as usual, and click the icon of Attention.
2. Choose your language.
3. Read what Attention looks at and what becomes public, and press {% w "start.agreeCreate" %}. That is all. There is no form.
4. Choose between [Live and Demo](/manual/demo/).
{% endsteps %}

Before you agree, Attention reads nothing on X and asks no relay. {% w "start.notNow" %} leaves it like that.

## Bring a key you already have

{% shot "have-key", "Four ways: I have a recovery file, Import Key or Backup, Email and Password, and Show advanced options.", "" %}

Press {% w "start.agreeHaveKey" %} and choose:

| Choice | For |
| --- | --- |
| {% w "recovery.have" %} | The file you once saved from Attention |
| {% w "wizard.importKeyBackup" %} | A secret key from another Nostr app: *nsec*, *ncryptsec*, or 12 or 24 words |
| {% w "wizard.credentialMethod" %} | A key that is calculated from an email address, a password, and a PIN. The same three always give the same key. Nothing is stored anywhere, but whoever guesses them has your key. The password needs at least 12 characters. For a new key you type password and PIN twice |
| {% w "wizard.showAdvancedSetup" %} | A new key with a recovery phrase of 12 words, or {{ "wizard.watchOnly" | word }}: look through the eyes of somebody's public key, without being able to say anything |

## More than one key

{% shot "keys", "The page Nostr Keys with one key, a button to add another, the recovery file, and Log out.", "" %}

Open the gear and choose {% w "settings.users" %}. {% w "settings.usersAdd" %} adds one more. Click a key to give it a name, to see which X accounts use it, or to export it.

On X, Attention takes the key that belongs to the X account you are signed in with. Switch the account on X, and the key follows. One key can serve several X accounts, up to ten in one browser profile.

## Lock it with a password

{% shot "security", "The page Security: Auto-lock after 5 minutes, 15 minutes, 1 hour, or never, and three ways to export the key.", "" %}

Without a password, everybody who can use your browser can use your key. To change that, open the key, then {% w "settings.security" %}, and choose a time under {% w "security.autoLock" %}. Attention asks you for a password of at least 8 characters. From then on it locks after that time without use, and you can lock it at once with the small padlock beside your name.

While it is locked, you cannot say anything. The marks that are already on the page stay, but after you reload X there are none until you unlock. If you forget the password, nobody can open the lock for you. {% w "unlock.resetVault" %} deletes the keys, and your [recovery file](/manual/recovery-file/) brings them back.

{% shot "locked", "Your vault is locked. A field for the password and the button Unlock.", "" %}

## Take the key to another app

Under {% w "settings.security" %} you can export the key: as plain *nsec*, encrypted with a password (*ncryptsec*), or as its recovery phrase, if it was made with one.

{% tip %}
**Never give anybody your secret key.** Not to a website, not to a helper, not to us. We will never ask for it.
{% endtip %}

## Your profile on Nostr

Under {% w "settings.userProfile" %} you can publish a name and a photo for your key, taken from your X account. You don't need it for Attention. It is for people who meet your key without knowing your X account.

## Remove a key, or log out

{% w "account.remove" %} takes one key out of this browser. {% w "settings.logoutTitle" %} removes all of them. What you have published stays public. Save the recovery file first.

{% sees "both" %}
Your secret key is stored encrypted in this browser and never leaves it, unless you export it. Your public key stands under everything you publish.
{% endsees %}
