# Vaibhav Kr. Mishra — Personal Portfolio

Personal portfolio website for **Vaibhav Kumar Mishra** — **Python Developer (Data Science, Backend & Big Data)** and 3rd-year B.Tech CSE undergraduate at Lovely Professional University (LPU).

Built on a customized, responsive static vCard layout using pure **HTML5**, **CSS3**, and **Vanilla JavaScript** with zero build step.

---

## Sections & Features

- **Sidebar Profile:** Contact details (email, phone, birthday, location), social links (GitHub, LeetCode, LinkedIn, Email), and availability status.
- **About:** Overview, focus highlights (`Python Developer`, `LPU · B.Tech CSE`, `10+ Public Repos`), core service pillars (`Data Science & ML`, `Python Backend`, `Big Data & NoSQL` with Hadoop/Hive/Cassandra/HBase, and `Systems & C / C++`), and interactive `Testimonials` modal.
- **Resume:** Direct PDF downloads for both resumes ([Vaibhav_Resume_v4.pdf](Vaibhav_Resume_v4.pdf) and [Specialised_Vaibhav_CV_V2.pdf](Specialised_Vaibhav_CV_V2.pdf)), followed by **Featured GitHub Builds**, **Education**, and **Training & Certificates** (Coding Spoon, Infosys SpringBoard DBMS, Harvard CS50).
- **Portfolio:** Filterable showcase (`All`, `Systems & C++`, `ML & Data`, `Web & Tools`) with custom SVG cover cards linking directly to live GitHub repositories and deployed Streamlit apps (`Indian Auto Market BI`, `M:N Thread Model Simulator`, `Mark2PDF`):
  - `VClang` · `Indian Mandi Price ML` · `UniPlaza` · `Algorithm Arena` · `Conway's Game of Life` · `Indian Auto Market BI` · `M:N Thread Model Simulator` · `Mark2PDF` · `Air Quality Analysis` · `The Great Biryani CLI`
- **Blog (Technical Notes):** Interactive architecture case-study modals covering `VClang`, `Indian Mandi Price ML`, `UniPlaza`, and `Algorithm Arena` with direct GitHub links.
- **Profiles & Stack:** Live LeetCode stats widget (`@vaibhavkrmishr` solved breakdown, ring, and global rank) plus compact GitHub, LinkedIn, Instagram, and Email tiles at the top, followed by the categorized `Tech Stack` (`Python`, `C`, `C++`, `SQL`, `JavaScript`, `Go`, `Pandas`, `NumPy`, `scikit-learn`, `Hadoop`, `Hive`, `Cassandra`, `HBase`, `Django`, `Flask`, `Docker`, etc.).

---

## Project Structure

```text
VaibhavKrMishra/
├── index.html                    # Main portfolio markup
├── Vaibhav_Resume_v4.pdf         # General SDE / Systems resume
├── Specialised_Vaibhav_CV_V2.pdf # Data Science & ML specialised CV
├── assets/
│   ├── css/style.css             # Responsive vCard styles & UI polish
│   ├── js/script.js              # Tab routing, filters & modal logic
│   └── images/                   # Avatar, icons & custom proj-*.svg covers
├── LICENSE
└── README.md
```

---

## Run Locally

Since this is a static site with no dependencies, serve the root directory with any HTTP server:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173` in your browser.
