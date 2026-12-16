#!/usr/bin/env python3
"""Génère les CV PDF FR et EN en reprenant la mise en page du CV d'origine :
colonne gauche beige avec photo ronde, colonne droite avec surtitre, nom,
profil, expériences, leadership, formation/distinctions sur deux colonnes,
certifications. A4, une page.

Usage : python3 scripts/build-cv.py
"""
import pathlib
import sys

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "cv"
SRC = ROOT / "scripts" / "cv"

PHOTO = (ROOT / "public" / "photos" / "portrait.jpg").as_uri()
INTER400 = (ROOT / "scripts" / "cv" / "fonts" / "inter-400.woff2").as_uri()
INTER700 = (ROOT / "scripts" / "cv" / "fonts" / "inter-700.woff2").as_uri()

CSS = f"""
@font-face {{ font-family: 'Inter'; src: url('{INTER400}') format('woff2'); font-weight: 400; }}
@font-face {{ font-family: 'Inter'; src: url('{INTER700}') format('woff2'); font-weight: 700; }}
@page {{ size: A4; margin: 0; }}
* {{ box-sizing: border-box; }}
html, body {{ margin: 0; padding: 0; }}
body {{ font-family: 'Inter', Arial, Helvetica, sans-serif; color: #403735; font-size: 7pt; line-height: 1.48; }}
.page {{ position: relative; width: 595pt; height: 842pt; background: #fffdf8; overflow: hidden; }}
.band {{ position: absolute; top: 0; left: 0; right: 0; height: 5.2pt; background: #eabab4; }}
.sidebar {{ position: absolute; top: 27.8pt; left: 22.5pt; width: 156pt; height: 791.2pt; background: #f3ece6; }}
.photo {{ position: absolute; top: 18.3pt; left: 12.4pt; width: 83.2pt; height: 82.5pt; border-radius: 50%; overflow: hidden; background: #eabab4; }}
.photo img {{ width: 100%; height: 100%; object-fit: cover; object-position: 50% 16%; }}
.side {{ position: absolute; left: 11.5pt; right: 10.8pt; }}
.side h2, .main h2 {{ font-size: 6.8pt; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #5b1513; margin: 0 0 2.4pt; padding: 0 0 2.2pt; border-bottom: 1px solid #eabab4; }}
.side p, .side ul {{ margin: 0; }}
.side ul {{ padding-left: 8pt; }}
.side li {{ margin-bottom: 1.6pt; }}
.side .label {{ font-size: 6.8pt; font-weight: 700; color: #5b1513; margin: 3.4pt 0 0; }}
.side .label:first-child {{ margin-top: 0; }}
.main {{ position: absolute; top: 28pt; left: 192.7pt; width: 379.5pt; }}
.kicker {{ font-family: 'Courier New', Courier, monospace; font-size: 6.5pt; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: #5b1513; }}
.name {{ font-family: 'Times New Roman', Times, serif; font-size: 25pt; font-weight: 700; color: #302423; margin: 6pt 0 0; line-height: 1; }}
.role {{ font-size: 8pt; color: #5d514d; margin-top: 6pt; }}
.rule {{ height: 1px; background: #ded2ca; margin: 11pt 0 8pt; }}
.section {{ margin-bottom: 0; }}
.section h2 {{ margin-bottom: 6pt; }}
p {{ margin: 0; }}
.item {{ margin-bottom: 5.4pt; }}
.item .head {{ display: grid; grid-template-columns: 1fr auto; align-items: baseline; column-gap: 4pt; }}
.item .date {{ font-family: 'Courier New', Courier, monospace; font-size: 6pt; color: #665b57; white-space: nowrap; text-align: right; }}
.item .body {{ margin-top: 2.2pt; }}
h3 {{ font-size: 7.1pt; font-weight: 700; color: #302423; margin: 0; line-height: 1.15; }}
.cols {{ display: grid; grid-template-columns: 208pt 1fr; column-gap: 7pt; }}
.cols ul {{ margin: 0; padding-left: 8pt; }}
.cols li {{ margin-bottom: 1.4pt; }}
.certs {{ font-size: 6.6pt; }}
.certs ul {{ margin: 0; padding-left: 8pt; }}
.certs li {{ margin-bottom: 1.2pt; }}
.foot {{ margin-top: 16pt; font-family: 'Courier New', Courier, monospace; font-size: 5.6pt; color: #665b57; }}
"""

FR = {
    "lang": "fr",
    "kicker": "Développement web & mobile · Entrepreneuriat numérique",
    "name": "KODZO Yayra Gracia",
    "role": "Fondatrice d’AgriFlash · Développeuse web & mobile",
    "contact_title": "Contact",
    "contact": ["Lomé (Togo)", "kodzoyayragracia@gmail.com", "LinkedIn : yayra-gracia-kodzo", "GitHub : GraciaYayraKODZO", "graciayayrakodzo.github.io"],
    "skills_title": "Compétences techniques",
    "skills": [
        ("Web, mobile & PWA", "HTML, CSS, JavaScript, React/Vite, Flutter/Dart"),
        ("Back-end & données", "Node.js, Express, PostgreSQL, SQL, Prisma ORM, PHP, Python, Java"),
        ("Outils & IA", "Git/GitHub, outils d’IA, prompt engineering, analyse critique des résultats"),
    ],
    "soft_title": "Compétences transversales",
    "soft": "Leadership et gestion de projets · entrepreneuriat et esprit d’initiative · résolution de problèmes · communication et prise de parole en public · travail en équipe · autonomie et adaptabilité · mentorat.",
    "languages_title": "Langues",
    "languages": "Français (maternel) · Éwé (maternel) · Anglais (B2)",
    "interests_title": "Centres d’intérêt",
    "interests": "Lecture · psychologie et comportements humains · musique et chant · voyages et découverte · pétanque.",
    "profile_title": "Profil",
    "profile": "Étudiante en développement web et mobile à iPNet Institute of Technology (2e année) et fondatrice d’AgriFlash, marketplace agritech qui relie petits producteurs et acheteurs pour réduire les pertes après récolte. J’aime transformer un problème observé en solution utile, puis apprendre au contact de ceux qui l’utilisent.",
    "projects_title": "Projets & expériences",
    "projects": [
        ("AgriFlash — Fondatrice & développeuse principale", "Juin 2026 — aujourd’hui",
         "Marketplace agritech reliant petits producteurs et acheteurs pour réduire les pertes après récolte. MVP construit sur mon ordinateur (React, Node.js, Express, PostgreSQL), en ligne ; à la recherche d’utilisateurs. 1er prix au TCC Hack & Defend 2026 (4 juillet 2026)."),
        ("HANDOO — Responsable technique", "2026",
         "Application mobile reliant clients et artisans, projet professionnel étudiant à iPNet démarré après la première année. Coordination technique, architecture et modélisation UML/Merise ; Flutter et Firebase."),
        ("EcoComfort — Fondatrice et coordinatrice", "2026",
         "Entreprise sociale qui produit des serviettes hygiéniques lavables et réutilisables. En production : les 30 paquets du premier lot ont été vendus. Top 20 du Prix des Jeunes Entrepreneurs, URBIS Foundation."),
        ("AcadPro — Communication & prospection", "2026",
         "Système de gestion scolaire. Prospection auprès des écoles privées de Lomé : base de plus de 60 établissements, stratégie et messages de lancement (18 septembre 2026)."),
    ],
    "leadership_title": "Leadership & engagement",
    "leadership": [
        ("MoNaJeL — Vice-trésorière nationale", "2024 — aujourd’hui",
         "Membre du premier Bureau national des jeunes leaders (BNJL). Modératrice et panéliste à la Journée internationale de la jeune fille, le 11 octobre 2025 à Kara."),
        ("English Action Club — Pilotage", "2026 — aujourd’hui",
         "Projet d’anglais appliqué à une formation en résine époxy ; 1re place au QYLC 2026 (Leadership & Impact social)."),
        ("Communauté SHIFT — Facilitatrice", "2026",
         "Webinaire de leadership du 7 juin 2026."),
    ],
    "education_title": "Formation & programmes",
    "education": [
        ("iPNet Institute of Technology", "2025 — aujourd’hui", "Développement web & mobile · 2e année"),
        ("English Access Scholarship Program", "2026 — 2028", "Ambassade des États-Unis à Lomé · boursière"),
        ("Baccalauréat scientifique, mention Bien", "2025", ""),
        ("Startup Loop · Innov’Up (FEFA-TOGO)", "2026", "Sélection · accompagnement en cours à l’incubateur"),
        ("Nana Tech Summer Camp · Djanta Tech Hub", "2026", "Préincubation de 3 semaines (équipe AgriFlash)"),
    ],
    "awards_title": "Distinctions",
    "awards": [
        "Révélation jeune talent tech féminin — Femmes et IA Awards 2026, avec le Tableau d’Honneur",
        "1er prix — TCC Hack & Defend 2026 (AgriFlash)",
        "1re place — QYLC 2026 (English Action Club)",
        "Top 20 — Prix des Jeunes Entrepreneurs, URBIS Foundation 2026 (EcoComfort)",
        "1er prix — première édition du Qavah Youth Leadership Challenge 2023",
    ],
    "footer_left": "Développer. Entreprendre. Inspirer.",
    "certs_title": "Certifications",
    "certs": [
        "Cisco Networking Academy — Packet Tracer, Networking Basics, Python Essentials 1, English for IT 1 & 2",
        "HP LIFE — 6 modules (e-mails, CV, petite entreprise, valeur, entrepreneuriat social, communication)",
        "Microsoft AI Skills Fest 2026 — agent avec Microsoft Foundry",
        "AfCFTA Digital Inclusion & Entrepreneurship Programme (ADIEP), Google Hustle Academy",
    ],
}

EN = {
    "lang": "en",
    "kicker": "Web & mobile development · Digital entrepreneurship",
    "name": "KODZO Yayra Gracia",
    "role": "Founder of AgriFlash · Web & mobile developer",
    "contact_title": "Contact",
    "contact": ["Lomé (Togo)", "kodzoyayragracia@gmail.com", "LinkedIn: yayra-gracia-kodzo", "GitHub: GraciaYayraKODZO", "graciayayrakodzo.github.io"],
    "skills_title": "Technical skills",
    "skills": [
        ("Web, mobile & PWA", "HTML, CSS, JavaScript, React/Vite, Flutter/Dart"),
        ("Back end & data", "Node.js, Express, PostgreSQL, SQL, Prisma ORM, PHP, Python, Java"),
        ("Tools & AI", "Git/GitHub, AI tools, prompt engineering, critical review of AI outputs"),
    ],
    "soft_title": "Transferable skills",
    "soft": "Leadership and project management · entrepreneurship and initiative · problem solving · communication and public speaking · teamwork · autonomy and adaptability · mentoring.",
    "languages_title": "Languages",
    "languages": "French (native) · Ewe (native) · English (B2)",
    "interests_title": "Interests",
    "interests": "Reading · psychology and human behaviour · music and singing · travel and discovery · pétanque.",
    "profile_title": "Profile",
    "profile": "Web and mobile development student at iPNet Institute of Technology (2nd year) and founder of AgriFlash, an AgriTech marketplace connecting smallholder farmers and buyers to reduce post-harvest losses. I like turning an observed problem into a useful solution, then learning from the people who use it.",
    "projects_title": "Projects & experience",
    "projects": [
        ("AgriFlash — Founder & lead developer", "June 2026 — present",
         "AgriTech marketplace connecting smallholder farmers and buyers to reduce post-harvest losses. MVP built on my own computer (React, Node.js, Express, PostgreSQL), live; looking for users. 1st prize at TCC Hack & Defend 2026 (July 4, 2026)."),
        ("HANDOO — Technical lead", "2026",
         "Mobile app connecting customers and artisans, a student professional project at iPNet started after the first year. Technical coordination, architecture and UML/Merise modelling; Flutter and Firebase."),
        ("EcoComfort — Founder & coordinator", "2026",
         "Social enterprise producing washable, reusable sanitary pads. In production: all 30 packs of the first batch were sold. Top 20, URBIS Foundation Young Entrepreneurs Award."),
        ("AcadPro — Communications & outreach", "2026",
         "School management system. Outreach to private schools in Lomé: a database of more than 60 schools, strategy and launch messages (September 18, 2026)."),
    ],
    "leadership_title": "Leadership & engagement",
    "leadership": [
        ("MoNaJeL — Deputy National Treasurer", "2024 — present",
         "Member of the first National Board of Young Leaders (BNJL). Moderator and panellist at the International Day of the Girl Child on October 11, 2025 in Kara."),
        ("English Action Club — Club lead", "2026 — present",
         "English project applied to epoxy resin training; 1st place at QYLC 2026 (Leadership & Social Impact)."),
        ("SHIFT community — Facilitator", "2026",
         "Leadership webinar on June 7, 2026."),
    ],
    "education_title": "Education & programmes",
    "education": [
        ("iPNet Institute of Technology", "2025 — present", "Web & mobile development · 2nd year"),
        ("English Access Scholarship Program", "2026 — 2028", "U.S. Embassy in Lomé · scholarship recipient"),
        ("Baccalauréat, science track — with honors", "2025", ""),
        ("Startup Loop · Innov’Up (FEFA-TOGO)", "2026", "Selected · support ongoing at the incubator"),
        ("Nana Tech Summer Camp · Djanta Tech Hub", "2026", "3-week pre-incubation (AgriFlash team)"),
    ],
    "awards_title": "Awards",
    "awards": [
        "Emerging Female Tech Talent — Femmes et IA Awards 2026, with the Honourable Mention",
        "1st prize — TCC Hack & Defend 2026 (AgriFlash)",
        "1st place — QYLC 2026 (English Action Club)",
        "Top 20 — URBIS Foundation Young Entrepreneurs Award 2026 (EcoComfort)",
        "1st prize — inaugural Qavah Youth Leadership Challenge 2023",
    ],
    "footer_left": "Develop. Build. Inspire.",
    "certs_title": "Certifications",
    "certs": [
        "Cisco Networking Academy — Packet Tracer, Networking Basics, Python Essentials 1, English for IT 1 & 2",
        "HP LIFE — 6 modules (email, résumé, small business, value proposition, social entrepreneurship, communication)",
        "Microsoft AI Skills Fest 2026 — agent with Microsoft Foundry",
        "AfCFTA Digital Inclusion & Entrepreneurship Programme (ADIEP), Google Hustle Academy",
    ],
}


def html(d: dict) -> str:
    def items(rows):
        return "".join(
            f'<div class="item"><div class="head"><h3>{t}</h3><span class="date">{m}</span></div>'
            f'<div class="body">{p}</div></div>'
            for t, m, p in rows
        )

    def edu(rows):
        return "".join(
            f'<div class="item"><div class="head"><h3>{t}</h3><span class="date">{m}</span></div>'
            + (f'<div class="body">{p}</div>' if p else "")
            + "</div>"
            for t, m, p in rows
        )

    contact = "".join(f"<div>{c}</div>" for c in d["contact"])
    skills = "".join(
        f'<div class="label">{k}</div><p>{v}</p>' for k, v in d["skills"]
    )
    certs = "".join(f"<li>{c}</li>" for c in d["certs"])
    awards = "".join(f"<li>{a}</li>" for a in d["awards"])

    return f"""<!doctype html>
<html lang="{d['lang']}"><head><meta charset="utf-8"><style>{CSS}</style></head>
<body><div class="page">
  <div class="band"></div>
  <aside class="sidebar">
    <div class="photo"><img src="{PHOTO}" alt=""></div>
    <section class="side" style="top:145pt">
      <h2>{d['contact_title']}</h2>
      <div>{contact}</div>
    </section>
    <section class="side" style="top:211pt">
      <h2>{d['skills_title']}</h2>
      {skills}
    </section>
    <section class="side" style="top:347pt">
      <h2>{d['soft_title']}</h2>
      <p>{d['soft']}</p>
    </section>
    <section class="side" style="top:434pt">
      <h2>{d['languages_title']}</h2>
      <p>{d['languages']}</p>
    </section>
    <section class="side" style="top:486pt">
      <h2>{d['interests_title']}</h2>
      <p>{d['interests']}</p>
    </section>
  </aside>
  <main class="main">
    <div class="kicker">{d['kicker']}</div>
    <h1 class="name">{d['name']}</h1>
    <div class="role">{d['role']}</div>
    <div class="rule"></div>
    <div class="section"><h2>{d['profile_title']}</h2><p>{d['profile']}</p></div>
    <div class="section" style="margin-top:7pt"><h2>{d['projects_title']}</h2>{items(d['projects'])}</div>
    <div class="section" style="margin-top:7pt"><h2>{d['leadership_title']}</h2>{items(d['leadership'])}</div>
    <div class="cols section" style="margin-top:7pt">
      <div><h2>{d['education_title']}</h2>{edu(d['education'])}</div>
      <div><h2>{d['awards_title']}</h2><ul>{awards}</ul></div>
    </div>
    <div class="section certs" style="margin-top:7pt"><h2>{d['certs_title']}</h2><ul>{certs}</ul></div>
    <div class="foot">KODZO Yayra Gracia · CV professionnel · graciayayrakodzo.github.io</div>
  </main>
</div></body></html>"""


def build(key: str, data: dict) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    SRC.mkdir(parents=True, exist_ok=True)
    source = SRC / f"cv-source-{key}.html"
    source.write_text(html(data), encoding="utf-8")
    target = OUT / f"CV_KODZO_Yayra_Gracia_{key.upper()}.pdf"
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto(source.as_uri(), wait_until="load")
        page.pdf(path=str(target), format="A4", print_background=True,
                 margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
        browser.close()
    print("écrit", target)


if __name__ == "__main__":
    build("fr", FR)
    build("en", EN)
    sys.exit(0)
