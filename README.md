# PrestoResto website

This folder is the public website for PrestoResto Inc, a family-owned chimney and stone restoration company in Bloomington, Indiana. It is a set of plain files. There is no app to install and no monthly website-builder fee. GitHub can publish it for free.

The public address is:

https://prestoresto-inc.com/

That address starts working after GitHub Pages is on and the Cloudflare records below are saved. Until then, GitHub may also show the project at https://hoosiermo.github.io/PrestoResto-website-/ and then send people on to the custom domain.

## Turn on the free website (GitHub Pages)

1. Open this repository on GitHub.
2. Click **Settings**.
3. In the left sidebar, click **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Set **Branch** to **main** and the folder to **/ (root)**.
6. Click **Save**.

The file named `CNAME` in this folder already contains `prestoresto-inc.com`. Leave that file as that single line. In **Settings → Pages**, the **Custom domain** box should show `prestoresto-inc.com`. If it is empty, type `prestoresto-inc.com` and save.

Wait a minute or two. If you see a “404” the first time, wait a little longer and refresh. The domain steps in the next section have to be finished before https://prestoresto-inc.com/ will open.

## Change the words

You can edit the site from the GitHub website. You do not need special software.

1. Open this repository on GitHub.
2. Click `index.html`.
3. Click the pencil icon (**Edit this file**).
4. Change the sentence you want. Leave the `<` and `>` tags around the words in place.
5. Click **Commit changes**.

The live site updates a minute or so after that. Refresh the page to see it.

The lines people notice first:

- The big name and “Zero magic, just loads of hard work.”
- The three services
- The About section
- Hours, payments, phone, email, and address

If you change the phone number or the email, search `index.html` for `837-3313` or `PrestoRestoInc@gmail.com` and update every match. That includes the phone links and the block near the top of the file that starts with `{` (that block is what Google reads). Also update the email address at the top of `js/main.js` if you use the quote form.

Facebook and Yelp are linked in the header, the footer, and the contact section. Find us on Google sits next to them in the footer and the contact section. Those addresses are in the top block under `sameAs`. The Google entry there is the Maps profile (`https://www.google.com/maps?cid=1021283836301388888`). The visible Google link uses the share address `https://share.google/MpVAGBR7ITfAyOBpa`.

## Change the big photo at the top

1. Choose a photo of finished work. A wide photo works best. Keep the chimney and its cap near the top of the picture, because the homepage crops the photo.
2. Name the file exactly `red-brick-chimney-new-crown-flashing-hero.jpg`.
3. On GitHub, open the `images` folder.
4. Click **Add file**, then **Upload files**, and upload that file. When GitHub asks, replace the old file.
5. In `index.html`, search for `HERO PHOTO` and rewrite the `alt="..."` text so it describes the new picture. Update the same line in the gallery list if that photo is shown there.

## Add a job photo

Job photos live in `images/gallery/`. The list of them is in one place in `index.html`. Search for `GALLERY PHOTOS`.

1. On GitHub, open `images/gallery/`.
2. Click **Add file**, then **Upload files**, and upload your photo. Use a simple file name with dashes, such as `brick-chimney-crown.jpg`. Avoid spaces.
3. Open `index.html`, search for `GALLERY PHOTOS`, and copy one whole block that starts with `<li>` and ends with `</li>`.
4. Paste it under the other blocks.
5. Change the file name in `src="images/gallery/..."`.
6. Rewrite the caption so it says what is actually in the photo.
7. Set `data-cat` on that block to one of these: `chimneys`, `stone`, `fireplaces`, or `foundations`. That is what the filter buttons use (Chimneys, Stone & walls, Fireplaces, Foundations).

Keep captions plain. Do not add a customer’s name, and do not name a town unless you are sure it belongs in that caption.

Example of one photo block:

```html
<li data-cat="chimneys">
  <button type="button" class="shot" aria-label="Enlarge photo: Describe the photo here.">
    <img src="images/gallery/your-photo.jpg" width="1400" height="1050" alt="Describe the photo here." loading="lazy">
    <span class="shot-caption" aria-hidden="true">Describe the photo here.</span>
  </button>
</li>
```

The `width` and `height` numbers should match the photo if you know them. If you do not, leave the old numbers. The photo will still show.

Phone photos are often very large, and they can hide the house address inside the file. The photos already on this site were made smaller, and that hidden location information was removed. Before you upload a new one:

- About 1400 pixels wide is plenty. Bigger files make the site slower on a phone.
- If you know how, remove location information from the photo first. If you are not sure how, ask someone to help the first time. A photo that is a little too big will still work.

Clicking a photo opens it larger. That viewer reads whatever photos are in the list, so a new block is enough. You do not have to edit `js/main.js` to add a picture.

## Free-quote form

The form does not store messages on the website. When a visitor taps **Email my free-quote request**, their own email app opens with a message already addressed to PrestoRestoInc@gmail.com. They still have to tap Send.

Call and Text buttons use (812) 837-3313.

### Using a form service later (optional)

If you want the form to send mail without opening the visitor’s email app, a form host such as [Formspree](https://formspree.io) can do that. None is set up now, and you do not need one.

1. Create an account with the form service and point it at PrestoRestoInc@gmail.com. They will give you a form address that looks like `https://formspree.io/f/xxxxxxxx`.
2. In `index.html`, find `<form id="quote-form"`.
3. Replace `action="mailto:PrestoRestoInc@gmail.com"` with the address they gave you.
4. Leave `method="post"` and delete `enctype="text/plain"`.
5. In `js/main.js`, delete the quote-form section at the bottom (from `var form = document.getElementById("quote-form");` to the end of that block). If you leave it, the page will still try to open an email app.
6. You can then change the note under the button. The old site’s thank-you line was: “Thank you! We will get back to you as soon as possible.”

## Connect prestoresto-inc.com and www (Cloudflare)

Both of these addresses should open the site:

- https://prestoresto-inc.com/
- https://www.prestoresto-inc.com/

The domain is at Cloudflare. The website files stay in this repository. Pictures and pages use relative links, so they work on that domain. The contact email stays PrestoRestoInc@gmail.com.

The apex name (`prestoresto-inc.com`, the one without www) is the main address. The `www` name is an extra door to the same site. GitHub sends people from www to the apex.

A file named `CNAME` is already in this folder. It contains only:

```
prestoresto-inc.com
```

Leave it that way. Do not put `www.prestoresto-inc.com` in this file. GitHub reads the apex name when Pages is turned on. The www name is only a DNS record, in the next section.

### DNS records on Cloudflare

1. Sign in at [Cloudflare](https://dash.cloudflare.com) and open **prestoresto-inc.com**.
2. Open **DNS**, then **Records**.
3. Add four **A** records for the root domain (the name is `@`):

   | Type | Name | IPv4 address | Proxy |
   | --- | --- | --- | --- |
   | A | `@` | 185.199.108.153 | DNS only (grey cloud) |
   | A | `@` | 185.199.109.153 | DNS only (grey cloud) |
   | A | `@` | 185.199.110.153 | DNS only (grey cloud) |
   | A | `@` | 185.199.111.153 | DNS only (grey cloud) |

4. Optional, and worth adding: four **AAAA** records, also named `@`, also **DNS only** (grey cloud):

   - `2606:50c0:8000::153`
   - `2606:50c0:8001::153`
   - `2606:50c0:8002::153`
   - `2606:50c0:8003::153`

5. Add one **CNAME** record so `www` reaches GitHub as well:

   | Type | Name | Target | Proxy |
   | --- | --- | --- | --- |
   | CNAME | `www` | `hoosiermo.github.io` | DNS only (grey cloud) |

6. Remove any older A, AAAA, or CNAME records for `@` or `www` that point somewhere else, so only the records above remain for those names.

The cloud icon next to each record must be **grey** (DNS only), at least until GitHub has issued the certificate. An orange cloud sends visitors through Cloudflare first, and GitHub cannot see the site to create the certificate.

### Turn on HTTPS

1. On GitHub, open **Settings → Pages**. Confirm the custom domain is `prestoresto-inc.com`.
2. Wait until GitHub finishes checking the domain and shows that a certificate is ready. This often takes from a few minutes to a few hours.
3. Tick **Enforce HTTPS**.

After that, share https://prestoresto-inc.com/. https://www.prestoresto-inc.com/ should open the same site, because of the www CNAME above. Leave the Cloudflare records on the grey cloud so GitHub can keep renewing that certificate.

## After launch: get found on Google

Do these once the site is actually opening at https://prestoresto-inc.com/.

1. Open [Google Search Console](https://search.google.com/search-console). Add the property `https://prestoresto-inc.com` and verify that you own the domain. A DNS record at Cloudflare is the usual way. Search Console walks you through it.
2. In Search Console, submit the sitemap: `https://prestoresto-inc.com/sitemap.xml`
3. Open [Bing Webmaster Tools](https://www.bing.com/webmasters) and do the same: add the site, verify it, and submit that same sitemap.
4. On your Google Business Profile, on Yelp, on HomeGuide, and on any other listing, set the website to `https://prestoresto-inc.com`.
5. Keep the name, address, and phone identical everywhere: PrestoResto Inc, 497 E Empire Mill Rd, Bloomington, IN 47401, (812) 837-3313.
6. When a customer is happy with the work, ask them if they would leave a Google review.
7. When you finish a job, add the photo to this site (see “Add a job photo” above) and also post it on your Google Business Profile.

The Google Business Profile is already in `sameAs` on every page, as `https://www.google.com/maps?cid=1021283836301388888`. The footer and contact link uses `https://share.google/MpVAGBR7ITfAyOBpa`.

GitHub’s own write-up, if the Pages screen uses different labels: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## What this site leaves out on purpose

A few things were not on the old site or the listings we could check, so they are not written here: a license number, insurance, how many years the company has been open, star ratings, and extra services that only appeared as generic directory categories. Add those only when you have the exact words you want published.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The homepage |
| `chimney-repair/` | Chimney repair page |
| `foundation-block-repair/` | Foundation and block page |
| `stone-masonry-fireplaces/` | Fireplaces and stonework page |
| `faq/` | Questions page |
| `sitemap.xml` | The list of pages for Google and Bing |
| `robots.txt` | Tells search engines they may read the site, and where the sitemap is |
| `css/styles.css` | Colors and layout. Brand colors are at the top. |
| `js/main.js` | Menu, photo viewer, filters, and the email quote form |
| `images/red-brick-chimney-new-crown-flashing-hero.jpg` | The big photo at the top |
| `images/logo.jpg` | The company logo |
| `images/gallery/` | Job photos |
| `fonts/` | Libre Baskerville and Source Sans 3, both under the SIL Open Font License |
| `CNAME` | Tells GitHub Pages the apex domain is `prestoresto-inc.com`. Leave this file as that one line. |

The typefaces are free to use. Their license text is in the `fonts` folder.
