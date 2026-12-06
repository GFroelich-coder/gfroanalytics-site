# Froelich Analytics

Static site for [gfroanalytics.com](https://gfroanalytics.com). Plain HTML and CSS, no build step. GitHub Pages serves the files as they are.

The public brand is Froelich Analytics. The footer legal name stays **G-Fro Analytics, LLC** until the Wisconsin name amendment is accepted.

## Pages

| Page | URL |
| --- | --- |
| Home | `/` |
| Services | `/services/` |
| Approach | `/approach/` |
| About | `/about/` |
| Contact | `/contact/` |

Insights is not in this launch. The redesign notes say to add that page once there are three posts. Until then, LinkedIn is linked from the footer: https://www.linkedin.com/company/froelichanalytics

Preview locally from this folder:

```bash
python3 -m http.server 8080
```

Then open http://127.0.0.1:8080/

## Changing the domain

The live domain is still `gfroanalytics.com` (`CNAME`). When a new domain is ready:

1. Replace the hostname in `CNAME`.
2. Replace `https://gfroanalytics.com` in each page's `<head>` (canonical, Open Graph, and structured data), plus `sitemap.xml` and `robots.txt`.

Internal links are root-relative, so they do not need a domain.

## Contact

The form does not store messages. Sending opens the visitor's email app addressed to `gfroelich@gfroanalytics.com`. Search the repo for that address when the new-domain inbox is ready.

## Placeholders Gregg still needs to fill

Anything still waiting on a fact is marked on the page with a short label: **To confirm**, **To add**, or **Optional**. A few items live only in HTML comments so they do not show up in search results.

1. **Trust line (home).** Whether to add "Working with leadership teams" and to say remotely, on site, or both.
2. **Proof line (home).** Years in data, analytics, and BI. Roles or industries that can be named. Credentials, only if held.
3. **Headshot (home and about).** Save it as `images/gregg-froelich.jpg` and replace the GF box. Suggested alt text: "Gregg Froelich, founder of Froelich Analytics."
4. **Meet Gregg (home).** Two or three factual sentences: background, what he has led or built, and why he does fractional work.
5. **Intro conversation.** Whether to offer a no-obligation conversation, and for how long. The draft said 30 minutes. This note is on the home closing band and on Contact. It is not stated as a promise.
6. **How engagements work (services).** Formats and typical duration, for example an ongoing fractional retainer, a fixed-scope assessment, or project work. Do not publish pricing unless you decide to. The old priced dashboard packages are gone.
7. **Who this is for (services).** Organization size, industries, or the kind of leader who needs data strategy but not a full-time chief data officer.
8. **Where you work (services).** The page states Green Bay, Wisconsin. Confirm whether to add remote clients nationwide, on site in Northeast Wisconsin, or both. Structured data `areaServed` matches the city only until this is confirmed.
9. **How I work (approach).** The five steps are a draft. Edit them so they match how an engagement actually runs.
10. **About bio.** Years of experience. Roles, industries, or types of organizations. Why the move into fractional leadership.
11. **About, optional.** A family or community line. Leave it out if you do not want one.
12. **Credentials (about).** Certifications, education, speaking, or publications. Only items actually held. Delete the section if there is nothing to show.
13. **About meta description.** Add one factual credential or specialty. The live description stops before that so a bracket does not appear in search.
14. **Reply time (contact).** How soon you will reply, in business days.
15. **Email.** `gfroelich@gfroanalytics.com` is the working address, including in the footer. Replace it when an address at the new domain exists.
16. **Scheduling (contact).** An optional calendar booking link.
17. **Privacy line (contact).** The sentence on the form matches this email setup: the site does not store what people type. Replace it if you add a booking tool or a form service.
18. **Logo.** The header is a type wordmark. The favicon is a letter F. Replace both when there is an official mark.
19. **Legal name.** Footer copyright is G-Fro Analytics, LLC until the name amendment is accepted.
20. **Street address.** Not published. Say if that should change. Do not put a home address on the site.

Nothing on the site invents clients, results, testimonials, or case studies. Add those only when there is an approved example.

The games and animation line is omitted.

## Notes

- `images/GFro_Analytics_Logo.png` is the retired mark. It is not used on the pages.
- `fonts/OFL.txt` is the license for DM Sans, which the site hosts itself.
- `404.html` is the GitHub Pages missing-page file. It is marked `noindex`.
