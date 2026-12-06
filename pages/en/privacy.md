# Privacy policy — Garage Manifest accounts

> This is the English translation of the French privacy policy (« Politique de
> confidentialité »). If the two texts ever differ, the French version prevails.

## Who is responsible

Data controller: **[TO COMPLETE — name of the controller]**.
Contact: [garagemanifest.app@gmail.com](mailto:garagemanifest.app@gmail.com).

## Without an account: your collection stays on your phone

The account is **optional**. Without one, your collection and your photos are
**stored** only in your device's memory (IndexedDB): no backup is made anywhere
else.

**One exception, on by default: automatic recognition.** When you photograph or
import a car, the photo is sent, **for that identification only**, to our
recognition relay, hosted by Cloudflare, which passes it to the AI model
provider and sends you back the suggested make and model.
- The relay **does not keep** the photo: it does not write it to a database or
  to storage, and does not log it.
- To limit abuse (and the bill), it counts the day's identifications **per
  device** (IP address; with IPv6, only the /64 network prefix, shared by all
  the devices on the same connection) or **per account** if you are signed in.
  These counters keep only a SHA-256 **fingerprint**, never the IP address or
  the identifier in clear, and are erased within 48 hours by the relay's own
  nightly purge (it does not depend on the account server for this).
- A photo added **from a car's page** ("Add a photo") is never sent: the car is
  already known, there is nothing to identify.
- You can **turn off automatic recognition**: Settings › App › "Automatic
  recognition". You then choose the car yourself, and no photo is sent. This
  choice stays on your phone.
- The AI model provider is currently **Google** (Gemini model). Its terms of use
  for the Gemini API provide that, since the publisher of the app is established
  in the European Union, Google **does not use** the photos it receives to
  improve its products or to train its models. It **keeps the photo and the
  answer for 55 days**, solely to detect abuse (breaches of its usage policy).

## What is collected when you create an account

| Data | Why | How long it is kept |
|---|---|---|
| **Email address** | To identify you and send you the sign-in code | As long as the account exists |
| **Sign-in code** (sealed with an HMAC, never the code itself) and number of attempts | To check the code when you type it | Valid for 10 minutes, 5 attempts, single use; erased at the next nightly purge |
| **Session** (SHA-256 fingerprint only) | To stay signed in without receiving a code every time | 90 days, or until you sign out |
| **Your collection**: cars, dates, places entered, **GPS positions** if you saved them, notes, versions, favourites, custom cars, nickname, missions, friends list and activity feed, the car you put "in the spotlight" | To give it back to you on another device | As long as the account exists |
| **Your photos**, referred to in your collection by their SHA-256 fingerprint | Same | As long as the account exists. **Trial mode** (server without photo storage): no photo leaves your phone; only their fingerprints are in the saved collection |
| **Storage used** (number of photos, bytes) | To apply the account's storage quota | As long as the account exists |
| **Removed cars** (car identifier, date of removal) | To make the car disappear from your other devices | As long as the account exists |
| **Date of your last activity** (updated at most once a day) and, where applicable, the date of the advance-notice email | To delete inactive accounts (see below) | As long as the account exists |
| **Deleted or restored photos** (car identifier, SHA-256 fingerprint of the photo, date of deletion or restoration — never the photo itself) | To make the photo disappear from your other devices, without removing it from another car, and not to make it disappear again if you take it back | As long as the account exists (5,000 most recent at most) |
| **If you sign in with Google**: the email address of your Google account (verified by Google), a SHA-256 **fingerprint** of your Google identifier (never the identifier itself), the date of the link. Nothing else: no name, no profile picture, no contacts | To recognise you at the next sign-in, even if your Google address changes | As long as the account exists |

Details you can check in the code:
- Photos taken in the app are re-encoded before being saved: their **EXIF
  metadata** (phone model, GPS position of the shot) no longer exist on the
  device, so they are never sent.
- The address of the AI recognition relay, if you configured one, **is not**
  sent (it is emptied on export).
- No password: there is none.
- **Automatic sync** (on by default once signed in): each change to your
  collection is sent to the server a few seconds after you make it, and the
  app asks the server, when it opens, whether another of your devices has sent
  something new. It is **the same data** as the manual backup, nothing more.
  You can **turn it off** in Settings › Account: nothing is then sent without
  "Back up". Without an account, nothing is sent.

## What is processed without being kept

- **Your IP address** is used to limit abuse (at most 10 code requests and 20
  sign-in attempts per quarter of an hour and per IP address). With IPv6, only
  the /64 network prefix is taken into account, not the whole address. It is
  stored only as a SHA-256 **fingerprint**, and the counter is erased within 48
  hours by the nightly purge.
- A **global counter**, without any personal data, caps the number of codes
  sent per day for the whole service (protection against mass sending of
  emails to strangers).
- Likewise, the counters per email address (3 codes per quarter of an hour, 10
  per day), which stop anyone from flooding someone's inbox or guessing a code,
  keep only a fingerprint.
- **The app's language** (French or English) comes with the code request, so
  that the email is written in your language; it is not stored.
- The host (Cloudflare) may log requests, including the IP address, under its
  own policy.
- **Sign-in with Google**: the sign-in token signed by Google is kept only as a
  **fingerprint**, for as long as it is valid (about an hour), so that it
  cannot be used twice; the nightly purge then erases it. Attempts are capped
  per IP address (20 per quarter of an hour), with the same fingerprint as
  above.
- **The "Continue with Google" button** is provided by a Google script. This
  script is loaded **only when you open the "Account" panel** while signed out —
  never when the app opens: without that action, Google is not contacted. Once
  loaded, Google receives what any website showing its button sends it (IP
  address, browser, and its own session if you are signed in to Google in that
  browser), under **its** privacy policy. You can always sign in with an email
  code instead.

## Why it is lawful (legal bases, GDPR art. 6)

- Account, backup and restore: **performance of the service** you ask for by
  creating an account (art. 6.1.b).
- Rate limits against abuse: **legitimate interest** in protecting the service
  and other people's inboxes (art. 6.1.f).
- Automatic recognition of a photo: **performance of the service** you trigger
  by capturing a car (art. 6.1.b); its daily counters fall under the legitimate
  interest above.

No targeted advertising, no resale, no profiling, no trackers: this data is
used only to give you back your garage.

## Who else has access (processors)

| Provider | Role | Data |
|---|---|---|
| **Cloudflare, Inc.** | Hosting of the server (Workers), the database (D1) and the photos (R2). The database is created under **EU jurisdiction**: it is stored and processed in the European Union (a setting fixed when it was created, confirmed on 2026-10-04 through the Cloudflare API: `jurisdiction: "eu"`) | Everything listed above |
| **Resend** | Sending the sign-in email | Your email address and the code |
| **Google LLC** (only if you choose "Continue with Google") | Signing you in with your Google account: Google confirms your identity and your address | Google knows that you are signing in to Garage Manifest; it receives **nothing** from your collection |
| **Google LLC** (Gemini AI model) | Recognising the car in the photo | The photo sent for identification, without your address or your identifier (the relay passes on only the image); kept 55 days by Google to detect abuse, never to train its models (see above) |

These companies are established in the **United States**. Cloudflare, Google
and Resend declare that they adhere to the **EU–US Data Privacy Framework**,
recognised by the European Commission's adequacy decision of 10 July 2023: the
transfer of your data to them is governed by that decision.
**[TO CHECK at launch on the official list (dataprivacyframework.gov): the
certification is renewed every year.]**

## Security

- Sign-in with a single-use 6-digit code, without a reusable password.
- A code allows only 5 attempts; asking for a new one cancels the previous one,
  and an address cannot receive more than 10 codes per day: guessing a code has
  at most 1 chance in 20,000 per day.
- Neither codes nor sessions are stored in clear: a copy of the database does
  not allow anyone to sign in.
- The answer to a code request is the same whether an account exists or not:
  nobody can test whether your address is registered.
- Each photo is checked against its fingerprint: nobody can replace one of your
  photos with another. Photos are never public; they are served only to you,
  signed in.
- No other website can call the server from your browser: only the app's pages
  are allowed to. And without your session, the server delivers nothing from
  your account, wherever the request comes from.

## Your rights

- **Deletion**: Settings → Account → "Delete my account". **Immediate and
  complete** erasure on the server side: address, sessions, collection and
  photos. Your phone keeps its local garage. Without the app: see
  [Delete your account](./account-deletion.html).
  The host keeps a technical backup of the database, which makes it possible to
  return it to a past state (Cloudflare D1 "Time Travel"): erased data remains
  restorable there for **7 days** with Cloudflare's free plan, used today (30
  days with its paid plan), and then disappears.
- **Access and portability**: Settings → "Export my collection" produces a
  complete JSON file (photos included). A copy of everything the server holds
  (address, creation date, linked sign-in methods, collection, list of photos)
  is also available on request at the contact address.
- **Rectification**: change your collection in the app and back it up; to
  change your email address, contact us.
- **Complaint**: you can refer the matter to the CNIL, the French data
  protection authority ([cnil.fr](https://www.cnil.fr)).

## Inactive accounts

An account with **no activity at all for 2 years** (no sign-in, no backup, no
restore) is **deleted**, as if you had tapped "Delete my account" yourself:
address, saved collection and photos. **One month before**, you receive an
advance-notice email; just open the app and sign in to keep your account.
Without an advance notice actually sent, nothing is deleted. The collection on
your phone is never touched. (Two years: the period the CNIL considers
proportionate for inactive online accounts.)

## Minors

The app can be used **at any age**: without an account, nothing leaves your
phone (except the photo sent for recognition, which you can turn off). The
**account** is open **from the age of 15** — the age at which French law allows
a minor to consent alone to the processing of their data online (French Data
Protection Act, art. 45) — and **before 15 with a parent's consent**. A parent
who discovers an account opened without their consent can ask for it to be
deleted at the contact address.

*Last updated: [TO COMPLETE — publication date].*
