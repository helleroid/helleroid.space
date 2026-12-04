# security of helleroid.space

the site is static: github pages serves files, there is no server, no database and no visitor accounts. so the risks are few and they sit in a small number of places.

## what is in place

- **content security policy** on every page (a `<meta http-equiv>` tag in the head). scripts may come only from the site itself and from soundcloud's player api. frames only from soundcloud, bandcamp and youtube's privacy-friendly player (youtube-nocookie.com, for the broadcast). fonts from google fonts. data may be sent only to the site, to github's api (the editor) and to web3forms (the note form). plugins (`object`) are off, `<base>` cannot be changed, and http requests are upgraded to https.
- **referrer policy** `strict-origin-when-cross-origin`: other sites see only `helleroid.space`, never the full address a visitor came from.
- **visitor input never becomes html.** the note form and the about page form go to email as encoded text. a visitor's own track stays on their device (a blob url) and its name is shown as text.
- **links that open a new tab** carry `rel="noopener"`.
- **security contact** at `/.well-known/security.txt` (helleroid@gmail.com, valid until 4 dec 2027; renew it before then). `_config.yml` tells github pages to publish that folder.
- **no secrets in the repository.** the web3forms access key in `data/contact.js` is public by design (it can only send mail to her address). invoices, bank details, tax numbers, contracts, letters and the passport photo are never put in this repository.

## the github key (the one real risk)

the control panel (`?edit` on the front page) and the about page editor save to the live site with a github key kept in the browser's local storage on her device. whoever has that key can change the site.

- make it a **fine-grained** key: only the `helleroid/helleroid.space` repository, permission "contents: read and write", nothing else, an end date of 90 days at most.
- press **forget** in the panel after editing on any device that is not hers.
- if a device is lost, delete the key at github → settings → developer settings → personal access tokens.

## account settings to switch on (done by her, in the browser)

1. github: two-factor authentication with an authenticator app or a passkey (settings → password and authentication).
2. github: settings → code security → secret scanning and push protection on for this repository.
3. github pages: settings → pages → "enforce https" ticked.
4. gmail (helleroid@gmail.com): two-step verification on, recovery phone and email current. the site's contact and the domain both hang on this address.
5. the domain registrar for helleroid.space: two-factor login, registrar lock on, auto-renew on.

## limits of github pages

github pages cannot send custom http headers. so `frame-ancestors` (who may embed the site in a frame) and hsts preloading cannot be set from here. if that ever matters, the site can move behind a cdn such as cloudflare, which can add those headers.

## when adding something new

- a new outside service (a player, a form, a font) needs its address added to the policy in each page head, or the browser will block it.
- text from anywhere outside her own data files goes in with `textContent` or through `esc()`, never straight into `innerHTML`.
- media from other people is published only with their consent.
