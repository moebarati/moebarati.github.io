---
layout: moe
title: "CV"
permalink: /cv/
redirect_from:
  - /resume
---
<div class="moe-page moe-cv">
<header class="cv-identity" id="cv-top">
  <h1 class="moe-title">Moe Barati</h1>
  <p><strong>Business · Leadership · Technology</strong></p>
  <p class="location">Antwerp, Belgium</p>
  <nav class="profile-links" aria-label="CV actions">
    {% assign application_cv = site.static_files | where: "path", "/files/cv/moe-barati-cv.pdf" | first %}
    {% if application_cv %}
      <a class="profile-link" href="{{ application_cv.path | relative_url }}" type="application/pdf" download>Download CV</a>
    {% endif %}
    <a class="profile-link" href="https://be.linkedin.com/in/mohammadreza-barati">LinkedIn</a>
  </nav>
</header>
<div class="cv-layout">
  <nav class="cv-index" aria-label="CV sections">
    {% include moe-cv-index.html compact=true %}
  </nav>
  <details class="mobile-index">
    <summary><strong>CV sections</strong><span id="current-section" aria-hidden="true">Profile</span></summary>
    <nav aria-label="CV sections on mobile">
      {% include moe-cv-index.html %}
    </nav>
  </details>
  <article class="cv-content" aria-label="Curriculum vitae">
    <section class="cv-section" aria-labelledby="profile">
      <h2 id="profile" tabindex="-1">Professional profile</h2>
      <p>My professional background combines business management, entrepreneurship, people leadership and enterprise technology. Having established and managed businesses, led educational teams and coordinated multidisciplinary stakeholders, I approach organisational challenges with an appreciation of their commercial, operational, technological and human dimensions.</p>
      <p>At Wolters Kluwer, I connect business requirements with enterprise knowledge architecture, coordinate international stakeholders and develop AI-assisted engineering workflows. My interests centre on business strategy, people management, organisational development and technology-enabled innovation.</p>
    </section>
    <section class="cv-section" aria-labelledby="career-highlights">
      <h2 id="career-highlights" tabindex="-1">Career highlights</h2>
      <dl class="cv-highlights">
        <div>
          <dt><a href="#sadr">5 departmental heads</a></dt>
          <dd>Direct reports during my General Manager appointment at Sadr Institute.</dd>
        </div>
        <div>
          <dt><a href="#sadr">Approximately 60 personnel</a></dt>
          <dd>Organisational responsibility at Sadr Institute, serving approximately 750 students.</dd>
        </div>
        <div>
          <dt>2 business ventures</dt>
          <dd>Founded or co-founded <a href="#raimoon">Raimoon</a> and <a href="#ryka">Ryka</a>.</dd>
        </div>
        <div>
          <dt><a href="#raimoon">Up to 13 employees</a></dt>
          <dd>Peak team size managed at Raimoon Café &amp; Pizzeria.</dd>
        </div>
        <div class="cv-enterprise-highlight">
          <dt><a href="#wolters-kluwer">Enterprise technology</a></dt>
          <dd>Ownership of semantic content architecture, international stakeholder coordination and AI-enabled engineering workflows at Wolters Kluwer.</dd>
        </div>
      </dl>
    </section>
    <section class="cv-section" aria-labelledby="competencies">
      <h2 id="competencies" tabindex="-1">Core competencies</h2>
      <dl class="cv-list cv-competencies cv-screen-summary">
        <div><dt>Leadership and people management</dt><dd>People management · Team leadership · Coaching · Organisational development</dd></div>
        <div><dt>Business and entrepreneurship</dt><dd>Business management · Business strategy · Entrepreneurship · Commercial management</dd></div>
        <div><dt>Stakeholder management and organisational delivery</dt><dd>Stakeholder management and enablement · Cross-functional collaboration · Negotiation · Business analysis · Technology adoption</dd></div>
        <div><dt>AI integration and technology</dt><dd>AI integration · Generative AI · Agentic workflows · Process automation</dd></div>
        <div><dt>Knowledge and information management</dt><dd>Knowledge engineering · Semantic architecture · Knowledge governance · Metadata management</dd></div>
        <div><dt>Communication and professional development</dt><dd>Intercultural communication · Business communication · Educational leadership · Training and onboarding</dd></div>
      </dl>
      <details class="cv-disclosure cv-print-content-only">
        <summary>
          <span>View all competencies</span>
        </summary>
        <div class="cv-disclosure-content">
          <dl class="cv-list">
            <div><dt>Leadership and people management</dt><dd>People management, team leadership, operational leadership, coaching, professional development, recruitment, organisational development and decision-making.</dd></div>
            <div><dt>Business and entrepreneurship</dt><dd>Business management, business strategy, entrepreneurship, business development, commercial management, financial management, business operations, marketing and customer experience.</dd></div>
            <div><dt>Stakeholder management and organisational delivery</dt><dd>Stakeholder management, cross-functional collaboration, negotiation, business analysis, project management, process improvement, organisational coordination, stakeholder enablement and technology adoption.</dd></div>
            <div><dt>AI integration and technology</dt><dd>AI integration, generative AI, agentic workflows, AI-assisted engineering, automation, multi-agent orchestration, human-in-the-loop workflows and specification-driven development.</dd></div>
            <div><dt>Knowledge and information management</dt><dd>Knowledge engineering, semantic architecture, ontology stewardship and governance, metadata management, knowledge graphs, ontology alignment, information architecture and technical documentation.</dd></div>
            <div><dt>Communication and professional development</dt><dd>Intercultural communication, business communication, educational leadership, teaching, knowledge transfer, training and onboarding, training material development, translation and interpretation.</dd></div>
          </dl>
        </div>
      </details>
      <details class="cv-disclosure" id="moe-skills">
        <summary id="skills">
          <span>Technical toolkit</span>
        </summary>
        <div class="cv-disclosure-content">
          <dl class="cv-list">
            <div><dt>Semantic technologies</dt><dd>RDF, SHACL, knowledge graphs, ontologies, semantic modelling, metadata and XML.</dd></div>
            <div><dt>Engineering and documentation tools</dt><dd>YAML, Jira, Confluence, Git, Bitbucket and Artifactory.</dd></div>
            <div><dt>AI-assisted engineering</dt><dd>GitHub Copilot, multi-agent orchestration and structured knowledge bases.</dd></div>
            <div><dt>Academic and analytical background</dt><dd>Natural language processing, argument mining, computational linguistics and text mining. Machine learning, neural networks, feature engineering, model evaluation and statistical analysis. Python, BERT, TensorFlow, Keras and scikit-learn.</dd></div>
          </dl>
        </div>
      </details>
    </section>
    <section class="cv-section" id="moe-experience" aria-labelledby="experience">
      <span id="projects" class="cv-legacy-anchor"></span>
      <h2 id="experience" tabindex="-1">Professional experience</h2>
      <div class="cv-experience-controls" role="group" aria-label="Experience details" hidden>
        <button type="button" data-cv-expansion="expand">Expand all</button>
        <button type="button" data-cv-expansion="collapse">Collapse all</button>
      </div>
      <div class="career-entries">
        <section class="cv-entry" aria-labelledby="wolters-kluwer">
          <details class="cv-disclosure cv-entry-disclosure">
            <summary id="wolters-kluwer">
              <span class="entry-date">March 2023 – Present <span aria-hidden="true">·</span> Mechelen, Belgium</span>
              <span class="cv-summary-heading cv-entry-name">Wolters Kluwer</span>
              <span class="entry-role"><strong>Knowledge Engineer &amp; Content Architect</strong></span>
              <span class="entry-official-title">Official employment title: Content &amp; Publishing Analyst</span>
              <span class="cv-entry-intro">Enterprise knowledge architecture, international stakeholder coordination and AI integration.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Working within the Digital Experience Group (DXG), supporting the Legal &amp; Regulatory business division.</p>
              <h4>Key responsibilities</h4>
              <ul>
                <li>Own the lifecycle of an enterprise semantic content model supporting international legal information products.</li>
                <li>Assumed ownership of an extension of the enterprise ontology in April 2026, taking responsibility for its governance and maintenance following a structured knowledge transfer covering ontology architecture, decision-making processes and Protégé.</li>
                <li>Translate business and product requirements into scalable architectural solutions, balancing business needs, technical constraints and downstream implications.</li>
                <li>Coordinate international business and technical stakeholders, negotiate priorities and manage delivery expectations.</li>
                <li>Independently organise and deliver training and onboarding sessions for developers, business analysts, content specialists and product teams, covering enterprise semantic models, technical standards and internal tools.</li>
                <li>Develop training materials and provide ongoing technical support, facilitating knowledge transfer and supporting technology adoption across business and technical functions.</li>
                <li>Assess architectural decisions, implementation risks and cross-system dependencies.</li>
                <li>Manage development, validation, versioning, releases and corrective updates for the semantic content model.</li>
                <li>Design and implement AI-assisted engineering workflows to improve efficiency, consistency and knowledge management.</li>
                <li>Harmonise semantic models across markets.</li>
              </ul>
              <h4>Additional experience and achievements</h4>
              <ul>
                <li>Maintain and validate an additional enterprise semantic content model.</li>
                <li>Develop technical standards, documentation, SHACL constraints and validation artefacts.</li>
                <li>Harmonise modelling requirements across jurisdictions, languages and heterogeneous legacy content structures.</li>
                <li>Independently delivered an urgent corrective patch within 48 hours, receiving recognition from senior platform leadership.</li>
              </ul>
              <details class="cv-disclosure">
                <summary id="technology-projects">
                  <span class="cv-summary-heading">Selected technology initiatives</span>
                </summary>
                <div class="cv-disclosure-content">
                  <div class="cv-project-group">
                    <section class="cv-entry">
                      <h5>Enterprise semantic content architecture</h5>
                      <p>In governing semantic content models for international legal information products, I balance centralised modelling standards with jurisdiction-specific requirements, multilingual content, legacy systems and downstream application constraints.</p>
                    </section>
                    <section class="cv-entry">
                      <h5>Structured technical documentation and validation</h5>
                      <p>Redesigned technical standards documentation towards structured, machine-readable specifications using YAML.</p>
                      <p>Designed an approach to generating SHACL validation artefacts from structured knowledge and co-developed automated testing for individual SHACL constraints. Further development focuses on extending automated validation to complete content assets.</p>
                    </section>
                    <section class="cv-entry">
                      <h5>AI-assisted knowledge engineering workspace</h5>
                      <p>Designed and operationalised an AI-assisted engineering environment integrating:</p>
                      <ul>
                        <li>Semantic modelling and architectural analysis</li>
                        <li>Identification of potential modelling and integration risks</li>
                        <li>Reuse of existing modelling structures</li>
                        <li>Requirements and Jira ticket management</li>
                        <li>Technical documentation generation</li>
                        <li>Domain-specific question answering</li>
                        <li>Knowledge base maintenance</li>
                      </ul>
                      <p>The workspace provides source citations, evidence-linked explanations and direct references to authoritative knowledge, enabling efficient human verification of AI-generated recommendations.</p>
                      <p>The workspace supports more efficient modelling, documentation and architectural analysis, while helping identify potential incompatibilities before release.</p>
                    </section>
                    <section class="cv-entry">
                      <h5>Governed multi-agent architecture</h5>
                      <p class="entry-date"><em>Under development</em></p>
                      <p>Designing a multi-agent engineering environment in which specialised agents collaborate through an orchestration layer and operate against structured, curated knowledge.</p>
                      <p>The architecture is intended to incorporate human authorisation of knowledge changes, evidence-based conflict resolution, provenance, change traceability, integrity controls and exception management.</p>
                      <p>The project explores how AI-assisted engineering can become more consistent, auditable and accountable while retaining human responsibility for architectural decisions.</p>
                    </section>
                  </div>
                </div>
              </details>
            </div>
          </details>
        </section>
        <section class="cv-entry" aria-labelledby="clips-internship">
          <details class="cv-disclosure cv-entry-disclosure">
            <summary id="clips-internship">
              <span class="entry-date">May–September 2022 <span aria-hidden="true">·</span> Antwerp, Belgium</span>
              <span class="cv-summary-heading cv-entry-name">University of Antwerp — CLiPS</span>
              <span class="entry-role"><strong>NLP Research Intern</strong></span>
              <span class="cv-entry-intro">Multilingual linguistic resource development and applied machine learning, contributing to the LiLaH and EUfactcheck projects.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Research internship at the Computational Linguistics and Psycholinguistics Research Centre (CLiPS), combining multilingual linguistic resource development and applied machine learning.</p>
              <h4>Key responsibilities</h4>
              <ul>
                <li><strong>LiLaH Emotion Lexicon.</strong> Contributed to the development of the Persian emotion lexicon through translation, semantic disambiguation and linguistic validation of approximately 6,000 lexical entries.</li>
                <li><strong>EUfactcheck.</strong> Developed and evaluated NLP models for identifying linguistic features associated with the factual checkability of news content, involving dataset preparation, annotation, feature engineering, multi-label classification and hyperparameter optimisation.</li>
              </ul>
              <h4 id="acknowledged-research-contributions" tabindex="-1">Research acknowledgement</h4>
              <p>My contribution to the LiLaH project was acknowledged in the technical report published by the University of Antwerp in February 2023.</p>
              <p id="lilah-emotion-lexicon" tabindex="-1">Lemmens, J., Markov, I., &amp; Daelemans, W. (2023). <cite>The LiLaH Emotion Lexicon of Greek, Kurdish, Turkish, Spanish, Farsi and Chinese.</cite> CLiPS Technical Report Series, CTRS-009, University of Antwerp.</p>
              <p>{% include portfolio-link.html id="lilah-emotion-lexicon" label="LiLaH portfolio entry" %} <span aria-hidden="true">·</span> <a href="https://medialibrary.uantwerpen.be/files/9512/01782d5d-b7fe-4e6f-be23-6deecb0c948b.pdf#page=4">Technical report</a> <span aria-hidden="true">·</span> <a href="https://hdl.handle.net/10032/tm-a2-v7">Research dataset</a> <span aria-hidden="true">·</span> <a href="https://eufactcheck.eu/">EUfactcheck</a></p>

            </div>
          </details>
        </section>
        <section class="cv-entry" id="education-leadership" aria-labelledby="forouz" tabindex="-1">
          <details class="cv-disclosure cv-entry-disclosure">
            <summary id="forouz">
              <span class="entry-date">2016–2021 <span aria-hidden="true">·</span> Isfahan, Iran</span>
              <span class="cv-summary-heading cv-entry-name">Forouz English Language School</span>
              <span class="entry-role"><strong>Director of Studies</strong></span>
              <span class="cv-entry-intro">Academic leadership, teacher development, recruitment and assessment reform.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Responsible for academic leadership, curriculum development, assessment standards and teacher development. Promoted to Director of Studies following an initial appointment as an English language teacher in 2015.</p>
              <ul>
                <li>Provided academic direction and developmental support to a team of English language teachers.</li>
                <li>Participated in teacher recruitment, evaluating candidates through interviews and teaching demonstrations.</li>
                <li>Redesigned the assessment framework, introducing standardised, level-appropriate examinations across the curriculum.</li>
                <li>Developed specialised language courses and learning materials tailored to different learner needs.</li>
                <li>Conducted classroom observations, provided professional feedback and facilitated knowledge-sharing sessions among teachers.</li>
                <li>Advised school management on academic development and potential expansion opportunities.</li>
              </ul>

            </div>
          </details>
        </section>
        <section class="cv-entry" aria-labelledby="ryka">
          <details class="cv-disclosure cv-entry-disclosure">
            <summary id="ryka">
              <span class="entry-date">November 2016 – May 2020 <span aria-hidden="true">·</span> Isfahan, Iran</span>
              <span class="cv-summary-heading cv-entry-name">Ryka — Education &amp; Research Institute</span>
              <span class="entry-role"><strong>Co-founder &amp; Business Owner</strong></span>
              <span class="cv-entry-intro">Business establishment, commercial management and the operation of a five-classroom shared educational workspace.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Co-founded and subsequently became the sole owner of a language and educational services business, providing professional teaching facilities and supporting independent language practitioners.</p>
              <ul>
                <li>Established the business from concept through securing premises, facility design and operational launch.</li>
                <li>Developed the service offering, pricing structure and commercial model.</li>
                <li>Managed business operations, operating expenditure and facility utilisation.</li>
                <li>Built a professional network of educators and language-service practitioners.</li>
                <li>Negotiated partnership arrangements, rental agreements and the acquisition of the co-founder’s ownership interest.</li>
                <li>Managed the eventual sale of business assets and handover of the leased premises.</li>
              </ul>
              <h4>Key achievements</h4>
              <ul>
                <li>Developed and operated a shared workspace of five classrooms, combining educational services with a commercial facility-sharing model. Rental income covered premises rental costs under normal operating conditions.</li>
                <li>Transitioned from joint ownership to sole ownership and negotiated the sale of the business assets.</li>
              </ul>
              <p>{% include portfolio-link.html id="ryka" label="Ryka portfolio entry" %}</p>

            </div>
          </details>
        </section>
        <section class="cv-entry" aria-labelledby="sadr">
          <details class="cv-disclosure cv-entry-disclosure">
            <summary id="sadr">
              <span class="entry-date">October–December 2016 <span aria-hidden="true">·</span> Isfahan, Iran</span>
              <span class="cv-summary-heading cv-entry-name">Sadr Institute of Higher Education</span>
              <span class="entry-role"><strong>General Manager</strong></span>
              <span class="cv-entry-intro">Led five departmental heads, overseeing an institution of approximately 60 teaching and administrative personnel and 750 students.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Held general management responsibility for a language education institute during a two-month appointment.</p>
              <h4>Organisational scope</h4>
              <dl class="cv-scope">
                <div><dt>Students</dt><dd>~750</dd></div>
                <div><dt>Teaching and administrative personnel</dt><dd>~60</dd></div>
                <div><dt>Directly reporting departmental heads</dt><dd>5</dd></div>
              </dl>
              <h4>Key responsibilities and contributions</h4>
              <ul>
                <li>Oversaw academic and administrative operations across five functional departments, coordinated departmental heads and set operational priorities.</li>
                <li>Reviewed organisational processes, addressed operational and financial challenges and improved internal coordination.</li>
                <li>Appointed a new Head of Studies.</li>
              </ul>
              <h4 id="leadership-initiatives" tabindex="-1">Leadership and business initiatives</h4>
              <dl class="cv-list">
                <div><dt>Teacher remuneration reform</dt><dd>Introduced monthly teacher remuneration in place of end-of-term payments to improve financial predictability and attract teaching talent. I implemented the policy in the first month of my appointment.</dd></div>
                <div><dt>Teacher development programme</dt><dd>Coordinated a three-day programme to improve consistency in teaching practices and continuity across courses.</dd></div>
              </dl>
            </div>
          </details>
        </section>
        <section class="cv-entry" aria-labelledby="raimoon">
          <details class="cv-disclosure cv-entry-disclosure">
            <summary id="raimoon">
              <span class="entry-date">2013–2015 <span aria-hidden="true">·</span> Isfahan, Iran</span>
              <span class="cv-summary-heading cv-entry-name">Raimoon Café &amp; Pizzeria</span>
              <span class="entry-role"><strong>Founder &amp; General Manager</strong></span>
              <span class="cv-entry-intro">Established and operated an independent hospitality business, managing up to 13 employees.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Founded and managed an independent food-service business, taking responsibility for its commercial direction and day-to-day operations.</p>
              <ul>
                <li>Developed the business concept and customer experience, coordinating the café’s visual branding, interior design, packaging, menu development and customer engagement initiatives.</li>
                <li>Managed business finances, pricing, operating expenditure and supplier relationships.</li>
                <li>Recruited, trained and managed a team of up to 13 employees across kitchen, service, cashier and delivery functions.</li>
                <li>Oversaw procurement, inventory, food preparation standards and service quality.</li>
                <li>Planned and executed marketing campaigns and customer acquisition initiatives.</li>
                <li>Managed the closure of operations and negotiated the sale of business assets.</li>
              </ul>
              <p>{% include portfolio-link.html id="raimoon" label="Raimoon portfolio entry" %}</p>
            </div>
          </details>
        </section>
        <section class="cv-entry" aria-labelledby="sepahan">
          <details class="cv-disclosure cv-entry-disclosure">
            <summary id="sepahan">
              <span class="entry-date">2010–2016 <span aria-hidden="true">·</span> Isfahan, Iran</span>
              <span class="cv-summary-heading cv-entry-name">Sepahan TOEFL Centre</span>
              <span class="entry-role"><strong>Assistant Test Centre Supervisor</strong></span>
              <span class="cv-entry-intro">Operational administration, examination supervision and technical support for an international language testing centre.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Supported the operational administration of an international English language proficiency testing centre.</p>
              <ul>
                <li>Coordinated candidate registration, enquiries and examination preparation.</li>
                <li>Supported test centre operations and technical readiness.</li>
                <li>Administered candidate identification procedures and examination invigilation.</li>
                <li>Maintained administrative records and supported website management.</li>
              </ul>

            </div>
          </details>
        </section>
        <section class="cv-entry" aria-labelledby="barati-english-school">
          <details class="cv-disclosure cv-entry-disclosure">
            <summary id="barati-english-school">
              <span class="entry-date">2010–2014 <span aria-hidden="true">·</span> Isfahan, Iran</span>
              <span class="cv-summary-heading cv-entry-name">Dr Barati English School</span>
              <span class="entry-role"><strong>Academic &amp; Operations Coordinator</strong></span>
              <span class="cv-entry-intro">Academic coordination, school operations, student services and educational development.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Supported the academic and operational management of a small independent language school alongside teaching responsibilities.</p>
              <ul>
                <li>Coordinated class schedules, student registration and daily school operations.</li>
                <li>Developed and delivered English language courses.</li>
                <li>Managed student enquiries and supported learner retention.</li>
                <li>Developed promotional and student recruitment initiatives.</li>
              </ul>

            </div>
          </details>
        </section>
      </div>
      <details class="cv-disclosure cv-career-group">
        <summary id="freelance-experience">
          <span class="cv-summary-heading cv-entry-name">Freelance and teaching experience</span>
          <span class="cv-freelance-overview cv-screen-summary">
            <span><strong>Freelance Interpreter — 2014–2023</strong>
            <span>International business, governmental and professional interpretation.</span></span>
            <span><strong>Freelance Translator — 2007–2023</strong>
            <span>Academic, scientific and technical translation, including over 100 academic papers.</span></span>
            <span><strong>English Language Educator — 2006–2023</strong>
            <span>English language instruction, curriculum development and examination preparation.</span></span>
          </span>
        </summary>
        <div class="cv-disclosure-content">
          <details class="cv-disclosure cv-freelance-role">
            <summary id="interpreting">
              <span class="cv-summary-heading">Freelance Interpreter</span>
              <span class="entry-date">2014–2023 <span aria-hidden="true">·</span> Iran</span>
              <span class="cv-entry-intro">International business, governmental and professional interpretation.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Provided simultaneous and consecutive interpretation in English and Persian for international business, governmental, academic and professional engagements.</p>
              <ul>
                <li>Facilitated multilingual communication at conferences, business meetings, negotiations and professional training programmes.</li>
                <li>Prepared for assignments through specialist terminology research and subject-matter familiarisation.</li>
                <li>Interpreted executive-level discussions, technical presentations and business excellence assessments.</li>
                <li>Managed client relationships, assignment preparation and service delivery.</li>
              </ul>
              <h5>Selected clients and engagements</h5>
              <ul>
                <li>Office of the President of Iran — interpretation for the First Vice-President and international delegates at the Makran International Investment Conference (2017).</li>
                <li id="mobarakeh-steel-engagement" tabindex="-1">Selected through a competitive, referral-based, multi-stage assessment as the preferred interpreter for Mobarakeh Steel Company's international business excellence programmes. Supported management development activities, EFQM assessments and international consultancy engagements between 2018 and 2021. {% include portfolio-link.html id="mobarakeh-steel-business-excellence" anchor="portfolio-project-title" label="View the Mobarakeh Steel portfolio entry" %}.</li>
                <li>Isfahan Chamber of Commerce — international business delegations, conferences and meetings (2016–2021).</li>
                <li>Isfahan Governor-General’s Office — governmental and international engagements (2019–2022).</li>
                <li>Isfahan Municipality — institutional meetings, conferences and international engagements (2014–2021), including {% include portfolio-link.html id="isfahan-age-friendly-city" label="Isfahan Age-Friendly City" %}.</li>
                <li id="smart-tehran-congress" tabindex="-1">Tehran Municipality — conference interpreter for panels on smart cities, digital transformation and urban innovation at the Third Smart Tehran Congress and Exhibition (Milad Tower International Conference Centre, Tehran, December 2019).</li>
                <li id="wcc-general-assembly" tabindex="-1">World Crafts Council (WCC) and ICCN — international assemblies and cultural events, including the 18th {% include portfolio-link.html id="world-crafts-council-general-assembly" label="World Crafts Council General Assembly" %} (Isfahan, September 2016).</li>
                <li>National Welfare Organisation — specialist professional training programmes (Isfahan Office, 2019–2021).</li>
                <li>University of Isfahan — institutional collaborations (2017–2018).</li>
              </ul>
              <p>Selected televised interpretation assignments are documented in {% include portfolio-link.html id="rahyaft" label="Rahyāft" %}.</p>

            </div>
          </details>
          <details class="cv-disclosure cv-freelance-role">
            <summary id="translation">
              <span class="cv-summary-heading">Freelance Translator</span>
              <span class="entry-date">2007–2023 <span aria-hidden="true">·</span> Iran</span>
              <span class="cv-entry-intro">Academic, scientific and technical translation, including over 100 academic papers.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Provided professional English–Persian translation services, specialising in academic, scientific and technical content across multiple disciplines.</p>
              <ul>
                <li>Translated academic manuscripts, scientific papers, technical documents and books.</li>
                <li>Researched specialist terminology across scientific, engineering and professional disciplines.</li>
                <li>Edited and prepared academic manuscripts for international audiences.</li>
                <li>Supported researchers with manuscript submission and international academic correspondence.</li>
                <li>Managed client relationships, project requirements, deadlines and translation quality.</li>
              </ul>
              <h5>Key achievements</h5>
              <ul>
                <li>Translated over 100 academic papers across a range of disciplines.</li>
                <li>Contributed to book-length translation projects and lexicographic publications. See {% include portfolio-link.html id="fifty-word-stories" label="50-Word Stories" %}.</li>
              </ul>

            </div>
          </details>
          <details class="cv-disclosure cv-freelance-role">
            <summary id="teaching">
              <span class="cv-summary-heading">English Language Educator</span>
              <span class="entry-date">2006–2023 <span aria-hidden="true">·</span> Iran</span>
              <span class="cv-entry-intro">English language instruction, curriculum development and examination preparation.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Provided English language instruction across educational institutions and private learning environments, working with learners of different ages, proficiency levels and professional backgrounds.</p>
              <ul>
                <li>Designed and delivered courses tailored to individual and group learning objectives.</li>
                <li>Developed teaching materials, learning activities and assessment instruments.</li>
                <li>Prepared learners for international language proficiency examinations, including IELTS and TOEFL.</li>
                <li>Delivered specialised English language instruction for academic, professional and business purposes.</li>
                <li>Assessed learner progress and adapted instructional approaches accordingly.</li>
              </ul>
              <h5 id="adaptive-digital-learning" tabindex="-1">Technology &amp; Innovation</h5>
              <p>In 2020, I drew on my teaching experience to propose {% include portfolio-link.html id="adaptive-digital-learning" label="Adaptive Digital Learning" %}, an independent product concept in which children would practise reading English by solving a mystery at school.</p>
              <h5>Selected institutions</h5>
              <ul>
                <li>Academic Centre for Education, Culture and Research (ACECR)</li>
                <li>Forouz English Language School</li>
                <li>Sadr Institute</li>
                <li>Danesh Pajoohan Institute</li>
                <li>Nikan Language Institute</li>
                <li>Pooyesh Language Institute</li>
              </ul>

            </div>
          </details>
        </div>
      </details>
      <details class="cv-disclosure cv-career-group">
        <summary id="earlier-career">
          <span class="cv-summary-heading">Earlier career in the United Kingdom — 2002–2005</span>
          <span class="cv-entry-intro">Experience across customer service, retail, fundraising and employee training.</span>
        </summary>
        <div class="cv-disclosure-content">
          <dl class="cv-list">
            <div><dt>Tim Lilley Fundraising Consultancy — Fundraiser, 2005</dt><dd>Spoke with prospective donors about charitable causes and encouraged financial support through direct fundraising.</dd></div>
            <div><dt>Customer Service Representative — Water utility billing services, 2004–2005</dt><dd>Provided customer service support for water utility billing and customer account enquiries.</dd></div>
            <div><dt>Office World — Sales Assistant, 2003–2004</dt><dd>Supported retail sales operations, helped customers select products and provided customer service.</dd></div>
            <div><dt>McDonald’s — Crew Trainer, 2002–2003</dt><dd>Progressed from Crew Member to Crew Trainer, supporting new employee training, operational standards and customer service.</dd></div>
          </dl>
        </div>
      </details>
    </section>
    <section class="cv-section" id="moe-education" aria-labelledby="education">
      <h2 id="education" tabindex="-1">Education</h2>
      <div class="career-entries">
        <section class="cv-entry">
          <details class="cv-disclosure cv-entry-disclosure">
            <summary>
              <span class="entry-date">2021–2022 <span aria-hidden="true">·</span> Belgium</span>
              <span class="cv-summary-heading cv-entry-name">University of Antwerp</span>
              <span class="entry-role"><strong>Master of Arts — Digital Text Analysis</strong></span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Interdisciplinary postgraduate programme combining computational linguistics, natural language processing, machine learning and digital text analysis.</p>
              <h4>Areas of study</h4>
              <ul>
                <li>Natural language processing and computational linguistics</li>
                <li>Machine learning and text classification</li>
                <li>Programming and quantitative research methods</li>
                <li>Digital humanities and linguistic data analysis</li>
              </ul>
              <p><strong>Thesis:</strong> <cite>Providing Formative Feedback on English Learners’ Persuasive Essays: An End-To-End Argument Mining Task.</cite></p>
              <p><strong>Research:</strong> Developed and evaluated NLP models for argument mining and automated assessment of persuasive writing using BERT embeddings, neural networks and linguistic feature engineering.</p>
            </div>
          </details>
        </section>
        <section class="cv-entry">
          <details class="cv-disclosure cv-entry-disclosure">
            <summary>
              <span class="entry-date">2016–2020 <span aria-hidden="true">·</span> Iran</span>
              <span class="cv-summary-heading cv-entry-name">University of Isfahan</span>
              <span class="entry-role"><strong>Bachelor of Arts — English Translation Studies</strong></span>
              <span class="cv-entry-intro">Final GPA: 17.07/20.</span>
            </summary>
            <div class="cv-disclosure-content">
              <p>Undergraduate programme focusing on translation theory and practice, linguistic analysis, intercultural communication and academic research.</p>
              <h4>Areas of study</h4>
              <ul>
                <li>Translation theory and practice</li>
                <li>Linguistics and language analysis</li>
                <li>English language and literature</li>
                <li>Research methodology and academic writing</li>
              </ul>
            </div>
          </details>
        </section>
        <section class="cv-entry">
          <header class="entry-heading">
            <h3>City Academy, Bristol</h3>
            <p class="entry-role"><strong>GCE Advanced Level (A-levels)</strong></p>
            <p class="entry-date">2001–2003 <span aria-hidden="true">·</span> United Kingdom</p>
          </header>
          <p>A-levels in Mathematics and Physics, alongside Art at AS level.</p>
        </section>
      </div>
    </section>
    <section class="cv-section" id="moe-qualifications" aria-labelledby="qualifications">
      <h2 id="qualifications" tabindex="-1">Professional development</h2>
      <h3 class="subsection-title">Continuing professional development</h3>
      <p>Ongoing professional development through LinkedIn Learning and other learning platforms, focusing on:</p>
      <ul class="cv-learning-topics">
        <li>Business Strategy &amp; Management</li>
        <li>Leadership &amp; Organisational Development</li>
        <li>Project &amp; Programme Management</li>
        <li>Artificial Intelligence &amp; Digital Transformation</li>
        <li>Data &amp; Knowledge Management</li>
        <li>Enterprise Technology &amp; Architecture</li>
      </ul>
      <h3 class="subsection-title">Leadership development</h3>
      <details class="cv-disclosure">
        <summary>
          <span class="cv-summary-heading">Wolters Kluwer GROW Career Development Programme</span>
          <span class="cv-entry-intro cv-screen-summary">Self Leadership Experience (SLX), 2025 · Everyday Coaching Conversations (ECC), 2025</span>
        </summary>
        <div class="cv-disclosure-content">
          <p>Instructor-led professional development workshops delivered by Wolters Kluwer’s Global Learning team:</p>
          <ul>
            <li><strong>Self Leadership Experience (SLX)</strong> — <time datetime="2025-11-12">12 November 2025</time>. One-day programme focusing on personal accountability, initiative, proactive problem-solving and professional development.</li>
            <li><strong>Everyday Coaching Conversations (ECC)</strong> — <time datetime="2025-10-22">22 October 2025</time>. 3.5-hour programme focusing on coaching techniques, mindful listening and collaborative problem-solving through the Explore, Collaborate, Commit framework.</li>
          </ul>
        </div>
      </details>
      <h3 class="subsection-title">Assessed technology qualifications</h3>
      <details class="cv-disclosure">
        <summary>
          <span class="cv-summary-heading">Knowledge Graphs – Foundations and Applications</span>
          <span class="cv-entry-intro">Hasso Plattner Institute (openHPI), 2023.</span>
        </summary>
        <div class="cv-disclosure-content">
          <p>Assessed programme covering knowledge representation, semantic web technologies, ontology engineering and knowledge graph applications.</p>
        </div>
      </details>
      <h3 class="subsection-title">Education and language qualifications</h3>
      <dl class="cv-list">
        <div>
          <dt>ELTeach — Professional Knowledge for ELT</dt>
          <dd>ETS and National Geographic Learning, 2016. Assessment result: 295/300 — Above Band Three.
            <details class="cv-disclosure cv-print-content-only">
              <summary>
                <span>Certificate</span>
              </summary>
              <div class="cv-disclosure-content">
                <p><a href="{{ '/files/cv/elteach-professional-knowledge-for-elt-certificate.pdf' | relative_url }}" data-file-title="ELTeach completion certificate">View certificate (PDF)</a></p>
              </div>
            </details>
          </dd>
        </div>
        <div><dt>Teaching Persian as a Foreign Language</dt><dd>University of Isfahan, 2019.</dd></div>
        <div><dt>TOEFL iBT</dt><dd>111/120, August 2020 — historical examination result.</dd></div>
      </dl>
    </section>
    <section class="cv-section" id="moe-publications" aria-labelledby="publications">
      <h2 id="publications" tabindex="-1">Publications and distinctions</h2>
      <h3 class="subsection-title">Publications</h3>
      <details class="cv-disclosure cv-publication">
        <summary id="spss-survival-manual">
          <span class="cv-summary-heading"><cite>SPSS Survival Manual — Persian Translation</cite> (2022)</span>
          <span class="cv-entry-intro">Jahad Daneshgahi, Isfahan University of Technology · Co-translator</span>
        </summary>
        <div class="cv-disclosure-content">
          <p lang="fa" dir="rtl">راهنمای گام به گام تحلیل داده‌ها با نرم‌افزار SPSS</p>
          <p>By Julie Pallant. <time datetime="2022-12-12">12 December 2022</time> · Persian · 482 pages · ISBN 978-622-5900-08-0.</p>
          <p>Contributed to the Persian translation of Julie Pallant's practical guide to statistical data analysis using SPSS, making research methodology and quantitative analysis techniques accessible to Persian-speaking students and researchers.</p>
          <p>{% include portfolio-link.html id="spss-survival-manual" label="SPSS Survival Manual portfolio entry and full translation credits" %}</p>
          {% assign spss_project = site.portfolio | where: "project_id", "spss-survival-manual" | where: "published", true | first %}
          {% assign spss_record = spss_project.external_references | where: "id", "bibliographic-record" | first %}
          {% if spss_record %}
            <p><a href="{{ spss_record.url | escape }}" target="_blank" rel="noopener noreferrer">{{ spss_record.title | escape }}</a></p>
          {% endif %}
        </div>
      </details>
      <details class="cv-disclosure cv-publication">
        <summary>
          <span class="cv-summary-heading"><cite>An English-Turkish Idiom Dictionary for Turkish and Foreign Learner</cite> (2021)</span>
          <span class="cv-entry-intro">Amin Negar Publications · Co-author</span>
        </summary>
        <div class="cv-disclosure-content">
          <p>Pouria Sadrnia, Mohammadreza Barati, Maryam Kazemi-Rashid and Nasrin Rezaei. Amin Negar Publications. ISBN 978-622-7709-22-3.</p>
          <p>Collaborative publication supporting language learners in understanding idiomatic expressions and their cross-linguistic equivalents.</p>
          <p><a href="{{ '/files/cv/english-turkish-idiom-dictionary-publication-permit-persian.pdf' | relative_url }}" hreflang="fa" aria-label="Publication permit for the English-Turkish Idiom Dictionary (Persian PDF)">Publication permit (Persian PDF)</a></p>
        </div>
      </details>
      <details class="cv-disclosure cv-publication">
        <summary>
          <span class="cv-summary-heading"><cite>50-Word Stories</cite> (2020)</span>
          <span class="cv-entry-intro">Amin Negar Publications · Compiler and translator</span>
        </summary>
        <div class="cv-disclosure-content">
          <p>Amin Negar Publications. ISBN 978-622-683532-9. Contribution: Compiler and translator.</p>
          <p>A bilingual anthology of 150 stories I selected from FiftyWordStories.com and translated into Persian, with each translation presented alongside its English original.</p>
          <p><a href="{{ '/files/cv/50-word-stories-publication-permit-persian.pdf' | relative_url }}" hreflang="fa" aria-label="Publication permit for 50-Word Stories (Persian PDF)">Publication permit (Persian PDF)</a></p>
          <p>{% include portfolio-link.html id="fifty-word-stories" label="50-Word Stories portfolio entry" %}</p>
        </div>
      </details>
      <details class="cv-disclosure cv-publication">
        <summary>
          <span class="cv-summary-heading"><cite>The Effectiveness of Communication Skills Training on Job Stress in Nurses of Isfahan Hojjatieh Hospital</cite> (2015)</span>
          <span class="cv-entry-intro"><cite>Industrial and Organizational Psychology Studies</cite> · Co-author</span>
        </summary>
        <div class="cv-disclosure-content">
          <p>Mahnosh Amini, Hossein Samavatyan, Aleh Haghighi and Mohammadreza Barati. <cite>Industrial and Organizational Psychology Studies</cite>, 2(1), 71–82.</p>
          <p>Credited co-author, with a contribution focused on academic translation, manuscript editing and publication support.</p>
        </div>
      </details>
      <p>Additional translation and interpretation projects are available in the <a href="/portfolio/">Professional Portfolio</a>. My professional articles are available in <a href="/means-and-ends/">Means &amp; Ends</a>.</p>
      <h3 class="subsection-title" id="awards" tabindex="-1">Awards and distinctions</h3>
      <dl class="cv-list">
        <div><dt>Try It Award — Social Entrepreneurship</dt><dd>University of Isfahan Social Entrepreneurship Academy, March 2018. Recognised at the university’s Social Entrepreneurship Awards for developing and pitching the Isfahan Marathon proposal. The proposed international marathon combined cultural heritage, destination branding, tourism and commercial sustainability.</dd></div>
        <div><dt>Top 2% — National University Entrance Examination</dt><dd>National Organisation of Educational Testing (Sanjesh), 2016. Ranked 2,119 out of 115,803 candidates in Iran’s national university entrance examination for foreign languages.</dd></div>
        <div><dt>ELTeach Scholarship, 2016</dt><dd>Scholarship for participation in an international professional development programme for English language teachers.</dd></div>
      </dl>
    </section>
    <section class="cv-section" aria-labelledby="languages">
      <h2 id="languages" tabindex="-1">Languages</h2>
      <dl class="affiliations language-list">
        <div><dt>Persian</dt><dd>Native</dd></div>
        <div><dt>English</dt><dd>Fluent</dd></div>
        <div><dt>Dutch</dt><dd>Intermediate (B1)</dd></div>
      </dl>
    </section>
  </article>
</div>
</div>
<script src="{{ '/assets/moe/cv.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
