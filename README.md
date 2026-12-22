<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="CIS Controls Education Tool">
  </picture>
</p>
<!-- /logo -->

# CIS Controls Education Tool

One page that teaches the CIS Controls v8.1 in English and Arabic. Each of the 18 controls is introduced by the question it answers, and behind the question are its text and its safeguards, all 153 of them in both languages.

Use it at https://siteq8.github.io/cis-edu-tool/

![The first question, with the safeguards of its control and the group that asks for each](docs/about/shot-en.webp)

## On the page

- **The 18 controls.** Each square beside a question is a safeguard, and its color shows the first implementation group that asks for it. Search by a word or by a number such as 8.2, or show only what one group asks for.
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
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

CIS Controls Education Tool is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). CIS adds safeguards and moves others from one group to the next. The page is corrected, and so is what the book says about the implementation groups. It adds:

- A table that sets the CIS Controls beside NIST CSF 2.0 and ISO/IEC 27001 (chapter 4, Laws, Regulations, and Standards)
- An exercise on the five levels of maturity, in three areas (chapter 5, Principles of Security Engineering and Risk)
- One question for each control, to open the first lesson with (chapter 21, People, Culture and Workforce)

The [About page](https://siteq8.github.io/cis-edu-tool/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

صفحة للطالب ولمن يبدأ بضوابط CIS، يعرف منها السؤال الذي يجيب عنه كل ضابط، والمجموعة التي تنتمي إليها مؤسسته، وموضع الضوابط من NIST CSF وISO/IEC 27001.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

يضيف مركز أمن الإنترنت (CIS) إجراءات وينقل أخرى من مجموعة إلى مجموعة، فتصحح الصفحة ويصحح ما يقوله الكتاب عن مجموعات التطبيق.

- سؤال واحد يلخص كل ضابط، ويصلح مدخلا للدرس الأول (الفصل 1، مدخل إلى أمن المعلومات)
- جدول يضع ضوابط CIS أمام NIST CSF 2.0 وISO/IEC 27001 (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- تمرين على مستويات النضج الخمسة في ثلاثة مجالات (الفصل 4، الحوكمة والسياسات والأطر والامتثال)

في [صفحة عن الأداة](https://siteq8.github.io/cis-edu-tool/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

The code is under the [MIT License](LICENSE). The texts of the CIS Controls belong to the Center for Internet Security, which publishes them under CC BY-NC-ND 4.0. This project is independent and is not affiliated with CIS or endorsed by it.
