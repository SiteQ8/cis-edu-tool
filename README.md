# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> CIS Controls Education Tool

<!-- film -->
![Ten seconds of the tool: a question opens on the control that answers it, then three answers bring up the list of the second group](docs/about/flow.gif)

The CIS Controls for someone meeting them for the first time, and where they meet NIST and ISO 27001.

**[Open it](https://siteq8.github.io/cis-edu-tool/)** | [How it works](https://siteq8.github.io/cis-edu-tool/about/) | [بالعربية](#بالعربية)
<!-- /film -->

One page that teaches the CIS Controls v8.1 in English and Arabic. Each of the 18 controls is introduced by the question it answers, and behind the question are its text and its safeguards, all 153 of them in both languages.

## On the page

- **The 18 controls.** Each bar beside a question is a safeguard, and its color shows the first implementation group that asks for it. Search by a word or by a number such as 8.2, or show only what one group asks for.
- **Your group.** Three questions, about your data, the harm an attack would do and the people you have, lead to IG1, IG2 or IG3. The list of each group (56, 130 or 153 safeguards) downloads as a table to fill in.
- **NIST CSF 2.0 and ISO/IEC 27001:2022.** One row for each control, with the categories and the Annex A controls closest to it.
- **Maturity.** The five levels, tried on three areas: the inventory, the care of data and secure configuration.

The [guide](CIS-Tool-Guide.md) has five exercises for a class or for a reader working alone.

This page is for learning. For work on your own organization see the [CIS Audit Tool](https://siteq8.github.io/CIS-Audit-Tool/), which records the state of every safeguard, and the [CIS Controls Roadmap Tool](https://siteq8.github.io/cis-controls-tool/), which turns the gaps into a plan with dates. Tools and advice for each control are in the [CIS Controls Platform](https://siteq8.github.io/cis-controls-platform/).

## Run it locally

```bash
git clone https://github.com/SiteQ8/cis-edu-tool.git
cd cis-edu-tool
python3 -m http.server --directory docs 8000
```

Then open http://localhost:8000. There is no build step and nothing to install. The content is in `docs/index.html`, with the English and the Arabic of every line side by side.

## Limits

- The comparison with NIST CSF and ISO/IEC 27001 is made by control and is a guide. CIS publishes the [full mapping](https://www.cisecurity.org/cybersecurity-tools/mapping-compliance/mapping-and-compliance-with-the-cis-controls), safeguard by safeguard.
- The group is decided by the answers on data and harm. The answer on people only says how fast you can get there.
- The Arabic wording of the safeguards is for learning. The reference is the [official worksheet in Arabic](https://www.cisecurity.org/insights/white-papers/cis-controls-v8-1-2-worksheet-arabic), which Ali AlEnezi made with the support of CIS.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Kuwait’s national baseline of 2026 will look familiar to anyone who knows the first group of these controls. Appendix D of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), goes through it and names the seven features that are Kuwait’s own.

CIS Controls Education Tool is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من الأداة، سؤال يفتح على الضابط الذي يجيب عنه، ثم ثلاث إجابات تظهر بعدها قائمة المجموعة الثانية](docs/about/flow-ar.gif)

ضوابط CIS لمن يتعلمها أول مرة، وما يقابلها في NIST وISO 27001.

**[افتحها](https://siteq8.github.io/cis-edu-tool/)** | [شرحها](https://siteq8.github.io/cis-edu-tool/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

يقول الفصل الرابع من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) إن ضوابط CIS هي الخيار الأفضل لمن يسأل من أين أبدأ، وهذه الصفحة أول خطوة بعد السؤال.

&rlm;CIS Controls Education Tool من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

The code is under the [MIT License](LICENSE). The texts of the CIS Controls belong to the Center for Internet Security, which publishes them under CC BY-NC-ND 4.0. This project is independent and is not affiliated with CIS or endorsed by it.
