# Connecting your accounts to Publisher

This guide connects YouTube, Instagram, Facebook and TikTok to Publisher. You do each platform **once per computer**. Every platform is free to set up.

**How it works, in one line:** each platform asks you to register a small "app" on its developer website. That app gets two keys, the keys go into Publisher's `.env` file, and then you click **Connect** in Publisher and sign in on the platform's own page. Publisher never sees your passwords.

---

## Before you start

- **Publisher is installed and opens** at `http://localhost:4000`.
- **Find your `.env` file.** It sits in the folder that contains the `publisher` folder (for example `C:\Users\you\Documents\Remotion\.env`). If it doesn't exist, create an empty text file with exactly that name.
- **Never share the keys.** Don't paste them into chats or emails, and don't put `.env` in git.
- **After you edit `.env`, restart Publisher** (close it and run `npm run publisher` again). It reads the keys when it starts.

| Platform | Time | You need |
|---|---|---|
| YouTube | 15 min | A Google account that owns the channel |
| Instagram | 20 min | A Facebook login and an Instagram **professional** account |
| Facebook | 15 min | A Facebook **Page** (not a personal profile) |
| TikTok | 20 min | A TikTok account, plus two simple web pages (terms and privacy) |

---

## 1. YouTube

**What you get:** upload videos and Shorts with title, description, tags, thumbnail, captions and playlist. Uploads go up **private**, or scheduled.

### Steps
1. Go to **console.cloud.google.com** and sign in with the Google account that owns (or manages) the channel. Skip any "free trial" or billing offers; none of this needs billing.
2. Top bar → project picker → **New project** → name it `Publisher` → **Create**. Make sure it's selected.
3. Menu (☰) → **APIs & Services → Library** → search **YouTube Data API v3** → **Enable**.
4. Menu → **Google Auth Platform** → **Get started**:
   - App name `Publisher`, your email as support and contact email, Audience **External** → **Create**.
5. **Audience → Test users → Add users**: add the email of every Google account that owns a channel you'll connect.
6. **Clients → Create client**:
   - Type **Web application**, name `Publisher local`.
   - **Authorized redirect URIs → Add URI**: `http://localhost:4000/api/auth/youtube/callback`
   - **Create**, then copy the **Client ID** and **Client secret**.
7. Add to `.env`:
   ```
   PUBLISHER_GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
   PUBLISHER_GOOGLE_CLIENT_SECRET=your-client-secret
   ```
8. Restart Publisher → **Connections → YouTube → Connect a channel** → sign in → pick the channel (brand channels are chosen on Google's screen) → allow everything.
9. For custom thumbnails and videos over 15 minutes, verify each channel once at **youtube.com/verify**.

### Good to know
- **Weekly sign-in:** while the app is in "Testing", Google signs you out every 7 days. When everything works, go to **Audience → Publish app**. You'll see a one-time "Google hasn't verified this app" screen: click **Continue**.
- **Uploads stay private until YouTube audits the app.** Apply for the free YouTube API audit when you want the app to publish publicly.
- **Daily quota:** about 6 uploads a day on the free quota. You can request more for free.

---

## 2. Instagram

**What you get:** post Reels with caption and cover, and a guided **Schedule on Instagram** (Instagram's API can't schedule Reels, so you press Instagram's own Schedule switch; Publisher prepares everything).

### Before you start
- The Instagram account must be **professional**: in Instagram, **Profile → ☰ → Settings → Account type and tools → Switch to professional account** (Creator or Business). It's free.

### Steps
1. Go to **developers.facebook.com**, log in with Facebook, click **Get started** if asked.
2. **My Apps → Create app.** On *Use cases*, use the filter **Content management** and tick **Manage messaging & content on Instagram** → **Next**. On *Business*, choose **I don't want to connect a business portfolio yet** → **Next** → **Create app**.
3. **Use cases → Customize** (on the Instagram use case) → **API setup with Instagram login**.
   - Note the **Instagram app ID** and **Instagram app secret** at the top (not the Facebook App ID).
4. **Permissions and features** (left menu): click **Add** for `instagram_business_basic` and `instagram_business_content_publish`.
5. Back on **API setup with Instagram login** → **Set up Instagram business login → Business login settings** → **OAuth redirect URIs**:
   `https://localhost:4443/api/auth/instagram/callback` → **Save**.
   (It must be `https`; Meta refuses `http`.)
6. **App roles → Roles → Add people → Instagram Tester** → the Instagram username. Then accept it: log in to Instagram as that account → **instagram.com/accounts/manage_access** → **Tester invites → Accept**.
7. Add to `.env`:
   ```
   PUBLISHER_INSTAGRAM_APP_ID=your-instagram-app-id
   PUBLISHER_INSTAGRAM_APP_SECRET=your-instagram-app-secret
   ```
8. Restart Publisher → **Connections → Instagram → Connect Instagram**.
   - The first time, Windows shows a **Security Warning** about a certificate from "localhost". That's Publisher's own certificate for the secure sign-in: click **Yes**.
   - Log in as the Instagram account → **Allow**.

### Good to know
- **Instagram has no private posts.** "Post now" is public immediately; Publisher always asks you to confirm.
- **Sign-ins last 60 days** and Publisher renews them automatically.

---

## 3. Facebook (Pages)

**What you get:** post Reels and videos to your Facebook **Page** as a draft, now, or scheduled. Facebook schedules them itself, so Publisher doesn't need to be running.

### Before you start
- You need a **Page**, not a personal profile (apps can't post to profiles). If you only have a profile: **facebook.com/pages/create** → name, category (for example *Video Creator*) → **Create Page**.

### Steps
(Use the **same Meta app** as Instagram, if you made one.)
1. **developers.facebook.com → My Apps →** your app → **Use cases → Add use cases** → filter **Content management** → **Manage everything on your Page** → **Add**.
2. On that use case, **Customize** → **Add** the permissions `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`.
3. Left menu **Facebook Login for Business → Settings** → **Valid OAuth Redirect URIs**:
   `https://localhost:4443/api/auth/facebook/callback` → **Save changes**.
4. **Facebook Login for Business → Configurations → Create configuration**:
   - Name `Publisher Pages`, login variation **General**, token type **User access token**, assets **Pages**, permissions the three from step 2 → **Create**.
   - Copy the **Configuration ID**.
5. **App settings → Basic**: copy the **App ID** and **App secret** (click Show).
6. Add to `.env`:
   ```
   PUBLISHER_FACEBOOK_APP_ID=your-app-id
   PUBLISHER_FACEBOOK_APP_SECRET=your-app-secret
   PUBLISHER_FACEBOOK_CONFIG_ID=your-configuration-id
   ```
7. Restart Publisher → **Connections → Facebook → Connect Facebook** → log in as the **profile that manages the Page** → tick the Page → **Continue**.

### Good to know
- **Drafts** are in Meta Business Suite: **business.facebook.com → Content → Drafts** (select the Page at the top left).
- **Instagram → Page sharing:** to have Instagram also share Reels to the Page, link them: open the Page → **Settings → Linked accounts → Instagram → Connect**.
- If the Page ever shows **"Sign in again"** after you change Facebook settings, click **Test** first; it usually fixes itself.

---

## 4. TikTok

**What you get:** send videos to the **TikTok phone app** (they arrive in its Inbox; you finish and post or schedule them there) or post directly. Direct posts stay **private until TikTok audits the app**.

### Ready for you (already made)
- **Terms of Service:** https://sujit-skp.github.io/publisher-legal/terms.html
- **Privacy Policy:** https://sujit-skp.github.io/publisher-legal/privacy.html
- **App icon** (1024×1024): `publisher/legal/icon-1024.png`

### Steps
1. Go to **developers.tiktok.com** → **Log in** (with TikTok or email) → **Manage apps → Connect an app**.
2. Fill in the app details: name `Publisher`, the icon above, category **Photo & Video**, description "Posts my own videos to my TikTok account", the **Terms** and **Privacy** links above. Platform: **Desktop**.
3. **Add products:** **Login Kit** and **Content Posting API**.
   - Login Kit → **Redirect URI**: `http://localhost:4000/api/auth/tiktok/callback`
   - Content Posting API → switch on **Direct Post**.
4. **Scopes:** `user.info.basic`, `video.upload`, `video.publish`.
5. **Sandbox → Create sandbox → Target users → Add** your TikTok account (and accept it if TikTok asks).
6. Copy the **Client key** and **Client secret** and add to `.env`:
   ```
   PUBLISHER_TIKTOK_CLIENT_KEY=your-client-key
   PUBLISHER_TIKTOK_CLIENT_SECRET=your-client-secret
   ```
7. Restart Publisher → **Connections → TikTok → Connect TikTok**.

### Good to know
- **Audit for public posts:** in the TikTok developer site, submit the app for review (Content Posting API) with a short screen recording of Publisher posting. Until it passes, **Post directly only works if the TikTok account itself is set to Private** (TikTok error `unaudited_client_can_only_post_to_private_accounts`), and posts can only be "Only me". "Send to the TikTok app" works before the audit.
- **Send to the TikTok app** (the default): the video arrives as a notification in the **TikTok phone app → Inbox → System notifications**, not in TikTok Studio's Drafts on the web. Tap it to edit, add the cover and sound, then post, schedule or save it as a draft. TikTok's processing of a 4K video can take 10–15 minutes before the notification appears.
- Videos must be 3 seconds to 10 minutes long and vertical (9:16) to look right. Captions up to 2,200 characters; Publisher uses the package's `### TikTok caption`, else the Instagram caption.
- TikTok sign-ins last a year; Publisher refreshes the daily token by itself.

---

## Using Publisher on another computer

The same platform settings work everywhere (all addresses point to `localhost`). On the new computer:
1. Get the code (`git pull`) and run `npm install` in the main folder.
2. Copy the `.env` file over safely (USB stick or password manager, not email).
3. Run `npm run publisher`, add your library folders in **Settings**.
4. Click **Connect** again for each platform. Sign-ins are locked to each computer's Windows user, so they can't be copied.
5. The first Instagram/Facebook connect shows the Windows **Security Warning** once: click **Yes**.

---

## If something goes wrong

| You see | What to do |
|---|---|
| A **"keys are missing"** box on Connections | Check the two (or three) lines in `.env`, no spaces around `=`, then restart Publisher |
| Google **"Access blocked … has not completed verification"** | Add that Google account under **Audience → Test users** |
| Meta **"Error saving redirect URIs"** | The address must start with `https://localhost:4443/` |
| Instagram **"personal account"** message | Switch Instagram to a professional account |
| Facebook **"No Pages were shared"** | Connect again and tick your Page; profiles can't be used |
| A channel shows **"Sign in again"** | Click **Test**; if it stays, click **Reconnect** |
| The Browse / file picker doesn't appear | Look behind other windows or on the taskbar |
