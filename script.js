    (function () {
      try {
        var saved = localStorage.getItem("medmax-theme");
        var theme = saved === "light" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", theme);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", theme === "light" ? "#663399" : "#110A1B");
      } catch (e) { }
    })();
    const MEDMAX_CONFIG = {
      /* 1. Brand identity (supply logoImage path later to replace text logo) */
      brand: {
        name: "MedMax",
        tagline: "Medical Publishing",
        logoImage: "", // e.g. "assets/logo/medmax-logo.png"
        officialDescription: "Maximizing Medical Knowledge with Medical Images, Detailed Illustrations and Visuals.",
        copyrightStartYear: 2026
      },

      /* 2. Editable collection statistics (single source of truth) */
      stats: [
        { value: "7", label: "Books" },
        { value: "1,170", label: "Pages" },
        { value: "2K", label: "Quality" }
      ],

      /* 3. Official contact channels */
      contact: {
        telegram: "https://t.me/MedMaxZU?direct",
        feedback: "https://medmaxzu.sarahah.pro"
      },

      /* 4. Catalog display preferences */
      catalogSettings: {
        initialVisibleCount: 12,
        loadMoreStep: 12
      },

      /* 5. Expandable future product formats (shown in About section) */
      supportedFormats: [
        "Theoretical Books",
        "Practical Books",
        "MCQ Books",
        "Question Banks",
        "Revision Books",
        "Medical Summaries",
        "Examination Resources",
        "Digital Companions"
      ],

      /* 6. Flexible product categories (ONLY categories with products render as filters!) */
      categories: [
        { id: "theoretical", label: "Theoretical Books" },
        { id: "practical", label: "Practical Books" },
        { id: "mcq", label: "MCQ Books" },
        { id: "question-banks", label: "Question Banks" },
        { id: "revision", label: "Revision Books" },
        { id: "summaries", label: "Medical Summaries" },
        { id: "exam-resources", label: "Examination Resources" },
        { id: "digital", label: "Digital Resources" }
      ],

      /* 7. Reusable feature library (attached per product by key!) */
      featureLibrary: {
        "organized-content": {
          title: "Organized Academic Content",
          icon: "book",
          items: [
            "Clear main headings",
            "Structured subheadings",
            "Organized lesson sections",
            "Consistent formatting",
            "Logical content hierarchy"
          ]
        },
        "medical-images": {
          title: "Medical Images & Photography",
          icon: "image",
          items: [
            "Clinical photographs",
            "Relevant pathological images",
            "Medical case visuals",
            "Clinical examination images"
          ]
        },
        "illustrations": {
          title: "Detailed Medical Illustrations",
          icon: "pen",
          items: [
            "Anatomical illustrations",
            "Organ diagrams",
            "Educational vector graphics",
            "Disease-related visual explanations"
          ]
        },
        "radiology-histology": {
          title: "Radiological & Histological Visuals",
          icon: "scan",
          items: [
            "X-ray, CT, MRI & Ultrasound",
            "Histological & microscopic images",
            "Radiological comparison panels"
          ]
        },
        "tables": {
          title: "Tables & Comparisons",
          icon: "table",
          items: [
            "Classification tables",
            "Differential diagnosis comparisons",
            "Clinical comparison tables",
            "Structured summary tables"
          ]
        },
        "clinical-notes": {
          title: "Clinical Notes & Highlights",
          icon: "spark",
          items: [
            "Clinical Note callout boxes",
            "Important terms in bold & red",
            "Key academic reminders",
            "Rule-of-thumb & ILO highlights"
          ]
        },
        "exam-focus": {
          title: "Examination-Focused Features",
          icon: "target",
          items: [
            "MCQ & Written question highlights",
            "Important examination points",
            "Past-year, TBL & Flipped tags",
            "Midterm & Final references"
          ]
        },
        "mcq-bank": {
          title: "MCQ & Question Bank Features",
          icon: "list",
          items: [
            "Structured MCQ practice",
            "Clinical scenario questions",
            "Answer keys & explanations",
            "Written question formats"
          ]
        },
        "abc-classification": {
          title: "ABC Importance Classification",
          icon: "layers",
          items: [
            "A: High-priority topics",
            "B: Medium-priority topics",
            "C: Lower-priority topics"
          ]
        },
        "study-checklists": {
          title: "Study Checklists",
          icon: "check",
          items: [
            "Reading progress tracking",
            "Revision checklist boxes",
            "Exam topics tracking"
          ]
        },
        "lesson-mcqs": {
          title: "Lesson-Based Questions",
          icon: "quiz",
          items: [
            "Important MCQs after lessons",
            "Built-in answer keys",
            "Examination-oriented practice"
          ]
        },
        "note-pages": {
          title: "QR Code",
          icon: "notes",
          items: [
            "Clinical examination videos for practical cases",
            "Educational animation videos",
            "Surgical operation videos",
            "Sounds in some diseases"
          ]
        },
        "pdf-convenience": {
          title: "PDF Study Convenience",
          icon: "file",
          items: [
            "Searchable & copyable text",
            "OCR for image-based pages",
            "Multiple quality editions (where offered)"
          ]
        },
        "visual-quality": {
          title: "High Visual Quality",
          icon: "hd",
          items: [
            "2K Quality rendering",
            "Sharp medical imagery",
            "Detailed illustration clarity",
            "Consistent educational page design"
          ]
        },
        "doctor-notes-transcription": {
          title: "Doctor Video Transcription & Additional Insights",
          icon: "video",
          items: [
            "Transcribed lectures from renowned doctors",
            "Their personal notes and key observations",
            "Important insights not written in the book",
            "Watch-friendly lecture summaries"
          ]
        },
        "mnemonics-motivation": {
          title: "Mnemonics & Page-End Motivation",
          icon: "brain",
          items: [
            "Arabic & English motivational sentences at the end of each blank note page",
            "Mnemonics aids to simplify memorization",
            "Memory hooks for high-yield topics",
            "Quick recall reminders throughout"
          ]
        }
      },

      /* 8. Product Catalog — add any new object here to expand the site!
            Optional fields: subtitle, specialties, pageCount, quality, versions,
            objectives, edition, availability, contactUrl, presentation ('book'|'digital'),
            badge ('new' | 'popular' | custom string), accentColor, colorLabel, colorLabelAr */
      products: [
        {
          id: "cardiology",
          title: "Cardiology",
          subtitle: "Zagazig University · Faculty of Medicine · 2026–2027",
          specialty: "Cardiology",
          specialties: ["Cardiology"],
          category: "theoretical",
          productType: "Theoretical Book",
          presentation: "book",
          shortDescription: "Structured cardiology textbook combining pathophysiology diagrams, clinical edema and dyspnea photography, and concise comparison tables.",
          fullDescription: "Designed in a dedicated crimson visual identity, the MedMax Cardiology edition presents core cardiovascular symptomatology alongside integrated mechanism diagrams, clinical photographs, and structured cause-and-effect tables.",
          cover: "assets/covers/cardiology.jpg",
          previewImages: [
            { src: "assets/previews/cardiology-oedema-1.jpg", caption: "Page 3 — Cardiac symptomatology: oedema pathogenesis diagram, clinical photos, and classification tables." },
            { src: "assets/previews/cardiology-sample-03.jpg", caption: "Page 4 — Pathogenesis of cardiac oedema: RAAS pathway, hepatic congestion, capillary permeability, and hypoalbuminaemia." },
            { src: "assets/previews/cardiology-dyspnea.jpg", caption: "Page 5 — Dependent & pitting oedema visuals paired with cardiac dyspnea mechanisms." },
            { src: "assets/previews/cardiology-sample-04.jpg", caption: "Page 6 — Mechanical, nervous, and chemical causes of dyspnea with NYHA introduction." },
            { src: "assets/previews/cardiology-sample-07.jpg", caption: "Page 7 — NYHA functional classification table, orthopnea visuals, and PND mechanism." },
            { src: "assets/previews/cardiology-sample-06.jpg", caption: "Page 8 — Protective mechanisms in mitral stenosis & cardiac vs. bronchial asthma comparison table." },
            { src: "assets/previews/cardiology-sample-09.jpg", caption: "Page 9 — Acute pulmonary oedema: etiology, alveolar diagram, and clinical picture." },
            { src: "assets/previews/cardiology-sample-08.jpg", caption: "Page 10 — Investigations (CXR, ABG, BNP) and introduction to cardiac syncope." },
            { src: "assets/previews/cardiology-sample-10.jpg", caption: "Page 11 — Arrhythmia, vasomotor, and orthostatic syncope diagrams and clinical photos." },
            { src: "assets/previews/cardiology-sample-11.jpg", caption: "Page 12 — Cerebral syncope, differential diagnosis, and clinical approach." }
          ],
          features: ["organized-content", "medical-images", "illustrations", "tables", "clinical-notes", "visual-quality"],
          objectives: [
            "Connect cardiovascular pathophysiology directly with bedside signs",
            "Compare localized and generalized causes using structured tables",
            "Visualize fluid balance and respiratory mechanics with clear diagrams"
          ],
          quality: "2K Quality",
          availability: "Available — Inquire via Telegram",
          accentColor: "#B3263E",
          colorLabel: "Crimson Editorial",
          colorLabelAr: "قرمزي (Crimson)",
          featured: true,
          displayOrder: 1
        },
        {
          id: "chest",
          title: "Chest Medicine",
          subtitle: "Zagazig University · Faculty of Medicine · 2026–2027",
          specialty: "Chest Medicine",
          specialties: ["Chest Medicine"],
          category: "theoretical",
          productType: "Theoretical Book",
          presentation: "book",
          shortDescription: "Visual respiratory textbook pairing clinical classifications with chest X-rays, gross pathology, and microscopic histology.",
          fullDescription: "Retaining its original deep royal-blue cover and interior palette, the MedMax Chest edition organizes respiratory and extra-respiratory presentations with authentic imaging, pathological visuals, and histology slides.",
          cover: "assets/covers/chest.jpg",
          previewImages: [
            { src: "assets/previews/chest-sample-13.jpg", caption: "Page 3 — Chest symptomatology: cough etiology covering pharyngeal, laryngeal, and tracheobronchial causes." },
            { src: "assets/previews/chest-cough-causes.jpg", caption: "Page 4 — Extra-respiratory causes of cough with chest imaging and anatomical mapping." },
            { src: "assets/previews/chest-sample-15.jpg", caption: "Page 5 — Extra-thoracic hazards of cough and value of sputum examination." },
            { src: "assets/previews/chest-sample-16.jpg", caption: "Page 6 — Expectoration assessment and sputum colour comparison table." },
            { src: "assets/previews/chest-sample-17.jpg", caption: "Page 7 — Sputum character, timing, seasonal variation, and hemoptysis introduction." },
            { src: "assets/previews/chest-sample-18.jpg", caption: "Page 8 — Respiratory causes of hemoptysis with clinical and pathology visuals." },
            { src: "assets/previews/chest-hemoptysis-histology.jpg", caption: "Page 9 — Cardiovascular & systemic causes featuring chest X-ray, pathology, and H&E histology." },
            { src: "assets/previews/chest-sample-20.jpg", caption: "Page 10 — Dyspnea etiology: cardiovascular and respiratory tables with imaging." },
            { src: "assets/previews/chest-sample-21.jpg", caption: "Page 11 — General & neurological causes of dyspnea and acute dyspnea differential." },
            { src: "assets/previews/chest-sample-22.jpg", caption: "Page 12 — Sleep apnea syndrome: types, pathogenesis, clinical features, and treatment." }
          ],
          features: ["organized-content", "medical-images", "illustrations", "radiology-histology", "tables", "clinical-notes", "visual-quality"],
          objectives: [
            "Review thoracic and extra-thoracic etiologies in structured matrices",
            "Correlate clinical causes with authentic chest X-rays and histopathology",
            "Keep high-yield clinical notes highlighted right beside core topics"
          ],
          quality: "2K Quality",
          availability: "Available — Inquire via Telegram",
          accentColor: "#1E56A0",
          colorLabel: "Royal Blue",
          colorLabelAr: "أزرق ملكي (Royal Blue)",
          featured: true,
          displayOrder: 2
        },
        {
          id: "hepatology-gi",
          title: "Hepatology and Gastroenterology",
          subtitle: "Zagazig University · Faculty of Medicine · 2026–2027",
          specialty: "Gastroenterology",
          specialties: ["Gastroenterology"],
          category: "theoretical",
          productType: "Theoretical Book",
          presentation: "book",
          shortDescription: "Emerald-themed GI & hepatology resource integrating abdominal imaging, surgical pathology, anatomical reflux diagrams, and histology.",
          fullDescription: "Organized with a clean emerald visual system, this edition guides learners through gastrointestinal symptomatology with clinical assessment boxes, visceral vs. referred pain illustrations, X-ray/CT examples, and microscopic histology.",
          cover: "assets/covers/hepatology-gi.jpg",
          previewImages: [
            { src: "assets/previews/gi-sample-24.jpg", caption: "Page 4 — History taking & GI symptoms: learning objectives, clinical snapshots, and personal history table." },
            { src: "assets/previews/gi-abdominal-pain.jpg", caption: "Page 5 — Types of abdominal pain with anatomical illustration, X-ray, CT, and gross pathology." },
            { src: "assets/previews/gi-sample-26.jpg", caption: "Page 6 — Chronic recurrent abdominal pain causes and anatomical pain location table." },
            { src: "assets/previews/gi-sample-27.jpg", caption: "Page 7 — Abdominal swelling, ascites types, and upper GI symptoms (anorexia & polyphagia)." },
            { src: "assets/previews/gi-sample-28.jpg", caption: "Page 8 — Parorexia, halitosis, and salivation disturbances with clinical photography." },
            { src: "assets/previews/gi-sample-29.jpg", caption: "Page 9 — Eructation, hiccough, water brash, and heartburn diagrams." },
            { src: "assets/previews/gi-vomiting-diagrams.jpg", caption: "Page 10 — Heartburn vs. angina comparison, anatomical reflux diagrams, timing table, and H&E histology." },
            { src: "assets/previews/gi-sample-31.jpg", caption: "Page 11 — Haematemesis assessment, causes, complications, and dysphagia introduction." },
            { src: "assets/previews/gi-sample-32.jpg", caption: "Page 12 — Dysphagia, dyspepsia timing table, and lower GI flatulence overview." },
            { src: "assets/previews/gi-sample-33.jpg", caption: "Page 13 — Constipation, diarrhea, tenesmus, and dysentery causes with microscopy." }
          ],
          features: ["organized-content", "medical-images", "illustrations", "radiology-histology", "tables", "clinical-notes", "visual-quality"],
          objectives: [
            "Differentiate visceral, parietal, and referred abdominal pain visually",
            "Compare key symptom timelines and diagnostic clues in concise tables",
            "Link anatomical mechanisms with endoscopic, gross, and histologic findings"
          ],
          quality: "2K Quality",
          availability: "Available — Inquire via Telegram",
          accentColor: "#1B7F5A",
          colorLabel: "Emerald Green",
          colorLabelAr: "زمردي (Emerald)",
          featured: true,
          displayOrder: 3
        },
        {
          id: "pediatrics-1",
          title: "Pediatric Book — Part 1",
          subtitle: "Edited by Board of Pediatric Department · 2026–2027",
          specialty: "Pediatrics",
          specialties: ["Pediatrics"],
          category: "theoretical",
          productType: "Theoretical Book",
          presentation: "book",
          shortDescription: "Part 1 of the Pediatrics series featuring growth & development flowcharts, formula tables, ILO boxes, and breastfeeding illustrations.",
          fullDescription: "Presented with a crisp sky-blue academic identity, Pediatric Book Part 1 organizes foundational child health topics with visual flowcharts, anthropometric calculation tables, hormonal physiology diagrams, and Key Points summaries.",
          cover: "assets/covers/pediatrics-1.jpg",
          previewImages: [
            { src: "assets/previews/peds1-sample-35.jpg", caption: "Page 3 — Growth & development: ILOs, prenatal stages, and stages of childhood." },
            { src: "assets/previews/peds1-growth.jpg", caption: "Page 4 — Factors affecting growth & development alongside anthropometric weight milestones and formulas." },
            { src: "assets/previews/peds1-sample-37.jpg", caption: "Page 5 — Length measurement (stadiometer) and body proportions (US/LS ratio)." },
            { src: "assets/previews/peds1-sample-38.jpg", caption: "Page 6 — Arm span/height ratio and bone age ossification center timeline." },
            { src: "assets/previews/peds1-sample-39.jpg", caption: "Page 7 — Delayed vs. advanced bone age and introduction to growth charts." },
            { src: "assets/previews/peds1-sample-40.jpg", caption: "Page 8 — Centile tables, growth velocity, and CDC growth curves." },
            { src: "assets/previews/peds1-sample-41.jpg", caption: "Page 9 — Teething timelines for milk and permanent teeth with eruption factors." },
            { src: "assets/previews/peds1-sample-42.jpg", caption: "Page 10 — Developmental milestones in pediatrics (birth to 9 months)." },
            { src: "assets/previews/peds1-sample-43.jpg", caption: "Page 11 — Developmental milestones (12 months to 5 years) with visual examples." },
            { src: "assets/previews/peds1-breastfeeding.jpg", caption: "Page 12 — Breastfeeding ILO objectives, lactation physiology diagram, positioning guide, and key points." },
            { src: "assets/previews/peds1-sample-45.jpg", caption: "Page 13 — Stages of lactation and breast milk vs. cow's milk comparison." },
            { src: "assets/previews/peds1-sample-46.jpg", caption: "Page 14 — Control of breastfeeding, let-down reflex, and infant suckling reflexes." },
            { src: "assets/previews/peds1-sample-47.jpg", caption: "Page 15 — Advantages of breastfeeding and milk composition summary." },
            { src: "assets/previews/peds1-sample-48.jpg", caption: "Page 16 — Bioactive components and anti-infective properties of breast milk." },
            { src: "assets/previews/peds1-sample-49.jpg", caption: "Page 17 — Direct and indirect antimicrobial agents in breast milk." }
          ],
          features: ["organized-content", "medical-images", "illustrations", "tables", "clinical-notes", "visual-quality"],
          objectives: [
            "Master developmental milestones and weight formulas using structured tables",
            "Follow hormonal and mechanical physiology with clean visual flowcharts",
            "Review essential clinical takeaways via Key Points and Remember boxes"
          ],
          edition: "Part 1",
          quality: "2K Quality",
          availability: "Available — Inquire via Telegram",
          accentColor: "#0E87C9",
          colorLabel: "Sky Blue",
          colorLabelAr: "أزرق سماوي (Sky Blue)",
          featured: true,
          displayOrder: 4
        },
        {
          id: "pediatrics-2",
          title: "Pediatric Book — Part 2",
          subtitle: "Edited by Board of Pediatric Department · 2026–2027",
          specialty: "Pediatrics",
          specialties: ["Pediatrics"],
          category: "theoretical",
          productType: "Theoretical Book",
          presentation: "book",
          shortDescription: "Part 2 of the Pediatrics series styled in a rich violet palette with peripheral blood smears, Rule of Thumb boxes, and treatment tables.",
          fullDescription: "Continuing the Pediatrics curriculum in its own distinct violet interior palette, Part 2 integrates pediatric hematology illustrations, stained blood smear and bone marrow visuals, Rule of Thumb callouts, and structured therapy timelines.",
          cover: "assets/covers/pediatrics-2.jpg",
          previewImages: [
            { src: "assets/previews/peds2-sample-51.jpg", caption: "Page 3 — Hematology & oncology: ILOs, sites of hematopoiesis, and hemoglobin composition." },
            { src: "assets/previews/peds2-blood-indices.jpg", caption: "Page 4 — Blood indices with RBC morphology, blood smear microscopy, and Rule of Thumb box." },
            { src: "assets/previews/peds2-sample-53.jpg", caption: "Page 5 — Anemia definition, clinical features, signs, and decreased production causes." },
            { src: "assets/previews/peds2-sample-54.jpg", caption: "Page 6 — Intra- and extra-corpuscular hemolysis mechanisms and hemorrhagic anemia." },
            { src: "assets/previews/peds2-sample-55.jpg", caption: "Page 7 — Approach to anemia in children and RBC size classification table." },
            { src: "assets/previews/peds2-sample-56.jpg", caption: "Page 8 — Iron deficiency anemia: etiology, dietary sources, and clinical presentation." },
            { src: "assets/previews/peds2-sample-57.jpg", caption: "Page 9 — IDA laboratory investigations, differential diagnosis, and lead poisoning." },
            { src: "assets/previews/peds2-sideroblastic-ida.jpg", caption: "Page 10 — Sideroblastic anemia bone marrow visuals and iron deficiency anemia treatment table." },
            { src: "assets/previews/peds2-sample-59.jpg", caption: "Page 11 — Thalassemia pathogenesis and alpha thalassemia syndromes." },
            { src: "assets/previews/peds2-sample-60.jpg", caption: "Page 12 — HbH disease, hydrops fetalis, and beta thalassemia pathophysiology." },
            { src: "assets/previews/peds2-sample-61.jpg", caption: "Page 13 — Beta thalassemia major (Cooley's anemia) presentation and diagnosis." },
            { src: "assets/previews/peds2-sample-62.jpg", caption: "Page 14 — Chronic hemolytic anemias: complications and transfusion/chelation management." },
            { src: "assets/previews/peds2-sample-63.jpg", caption: "Page 15 — Supportive therapy, splenectomy indications, and thalassemia minor/intermedia." },
            { src: "assets/previews/peds2-sample-64.jpg", caption: "Page 16 — Sickle cell disease: etiology, HbS polymerization, and genetic types." },
            { src: "assets/previews/peds2-sample-65.jpg", caption: "Page 17 — Sickle cell disease clinical picture and crises classification table." }
          ],
          features: ["organized-content", "medical-images", "illustrations", "radiology-histology", "tables", "clinical-notes", "visual-quality"],
          objectives: [
            "Interpret pediatric blood indices alongside visual RBC size comparisons",
            "Recognize stained peripheral smear and bone marrow morphology",
            "Compare oral and parenteral therapeutic regimens in clean side-by-side cards"
          ],
          edition: "Part 2",
          quality: "2K Quality",
          availability: "Available — Inquire via Telegram",
          accentColor: "#7B3EB8",
          colorLabel: "Deep Violet",
          colorLabelAr: "بنفسجي (Violet)",
          featured: true,
          displayOrder: 5
        },
        {
          id: "radiodiagnosis",
          title: "Radiodiagnosis",
          subtitle: "Zagazig University · Faculty of Medicine · 2026–2027",
          specialty: "Radiology",
          specialties: ["Radiology"],
          category: "theoretical",
          productType: "Theoretical Book",
          presentation: "book",
          shortDescription: "Clean slate-silver radiology textbook explaining imaging physics, X-ray tissue densities, MRI principles, and clinical indications.",
          fullDescription: "Built in a crisp slate-silver and gold editorial layout, the MedMax Radiodiagnosis book breaks down core imaging modalities with labeled radiographic density guides, conceptual MRI illustrations, and structured uses/advantages/disadvantages sections.",
          cover: "assets/covers/radiodiagnosis.jpg",
          previewImages: [
            { src: "assets/previews/radio-sample-67.jpg", caption: "Page 3 — Introduction to plain radiography and the 5 X-ray tissue densities." },
            { src: "assets/previews/radio-xray-densities.jpg", caption: "Page 4 — Plain radiography guide showing the five tissue densities on a labeled chest radiograph." },
            { src: "assets/previews/radio-sample-69.jpg", caption: "Page 5 — Fluoroscopy uses and dual-X-ray absorptiometry (DXA scan) overview." },
            { src: "assets/previews/radio-sample-70.jpg", caption: "Page 6 — Ultrasound principles and clinical transducer selection table." },
            { src: "assets/previews/radio-sample-71.jpg", caption: "Page 7 — Echo reflection strengths, US pros/cons, and Doppler sonography basics." },
            { src: "assets/previews/radio-sample-72.jpg", caption: "Page 8 — Advantages and limitations of Doppler ultrasonography with visuals." },
            { src: "assets/previews/radio-sample-73.jpg", caption: "Page 9 — Introduction to CT, multiplanar imaging, and common clinical indications." },
            { src: "assets/previews/radio-sample-74.jpg", caption: "Page 10 — CT machine components, Hounsfield scale, and 3D image reconstruction." },
            { src: "assets/previews/radio-mri-principle.jpg", caption: "Page 11 — MRI principle diagram illustrating magnetic moment alignment alongside clinical indications." },
            { src: "assets/previews/radio-sample-76.jpg", caption: "Page 12 — MRI brain sequences (Axial T1 vs. T2) and contraindications." },
            { src: "assets/previews/radio-sample-77.jpg", caption: "Page 13 — MRI limitations and brain/spine T2-weighted imaging examples." },
            { src: "assets/previews/radio-sample-78.jpg", caption: "Page 14 — Nuclear medicine, scintigraphy precautions, and common radioisotopes." },
            { src: "assets/previews/radio-sample-79.jpg", caption: "Page 15 — Positron emission tomography (PET) principle and hybrid PET/CT imaging." },
            { src: "assets/previews/radio-sample-80.jpg", caption: "Page 16 — PET/CT clinical applications and introduction to interventional radiology." },
            { src: "assets/previews/radio-sample-81.jpg", caption: "Page 17 — Interventional radiology minor and major image-guided procedures." }
          ],
          features: ["organized-content", "illustrations", "radiology-histology", "clinical-notes", "visual-quality"],
          objectives: [
            "Identify the five radiographic tissue densities on plain radiographs",
            "Visualize core imaging physics principles including MRI alignment",
            "Compare clinical uses, advantages, and limitations across modalities"
          ],
          quality: "2K Quality",
          availability: "Available — Inquire via Telegram",
          accentColor: "#C89D3C",
          colorLabel: "Slate Silver & Gold",
          colorLabelAr: "فضي وذهبي (Slate & Gold)",
          featured: true,
          displayOrder: 6
        },
        {
          id: "preventive-medicine",
          title: "Preventive Medicine",
          subtitle: "Faculty of Medicine · Fourth Year · 2026–2027",
          specialty: "Preventive Medicine",
          specialties: ["Preventive Medicine"],
          category: "theoretical",
          productType: "Theoretical Book",
          presentation: "book",
          shortDescription: "Exam-oriented bronze-themed edition featuring ABC priority grades, 3-box study checklists, MCQ/Written tags, lesson MCQs with keys, and lined notes pages.",
          fullDescription: "Crafted in its distinctive warm bronze visual identity, the MedMax Preventive Medicine book combines structured public health and infectious disease lessons with an ABC priority index, check-off study boxes, highlighted medical terms, inline (MCQ) and (Written) tags, end-of-lesson MCQ pages with answer keys, and dedicated lined student notes pages.",
          cover: "assets/covers/preventive-medicine.jpg",
          previewImages: [
            { src: "assets/previews/prev-index-abc.jpg", caption: "Page 2 — Color-coded ABC priority index with three-box study checklists and QR access." },
            { src: "assets/previews/prev-sample-84.jpg", caption: "Page 3 — Fever of Unknown Origin: definition and etiologic categories chart." },
            { src: "assets/previews/prev-sample-85.jpg", caption: "Page 4 — Bacterial causes of FUO paired with X-ray, gross pathology, and clinical photos." },
            { src: "assets/previews/prev-sample-86.jpg", caption: "Page 5 — Viral, fungal, and parasitic infections causing FUO with visual examples." },
            { src: "assets/previews/prev-sample-87.jpg", caption: "Page 6 — Visceral leishmaniasis, neoplasms, and connective tissue disorders in FUO." },
            { src: "assets/previews/prev-text-highlights.jpg", caption: "Page 7 — Structured reading layout with red-highlighted key medical terms." },
            { src: "assets/previews/prev-written-typhoid.jpg", caption: "Inline (MCQ) and (Written) exam tags paired with complications organ diagram." },
            { src: "assets/previews/prev-mcq-fuo.jpg", caption: "End-of-lesson MCQ practice sheet (FUO) complete with an answer key table." },
            { src: "assets/previews/prev-notes-page.jpg", caption: "Dedicated lined MedMax student note-taking page with date header." }
          ],
          features: [
            "organized-content",
            "illustrations",
            "clinical-notes",
            "exam-focus",
            "abc-classification",
            "study-checklists",
            "lesson-mcqs",
            "note-pages",
            "visual-quality"
          ],
          objectives: [
            "Prioritize exam study time using color-coded A, B, and C topic grades",
            "Track reading, revision, and exam readiness via built-in checklists",
            "Practice immediately with lesson-based MCQs and structured answer keys",
            "Record personal annotations on dedicated lined MedMax notes pages"
          ],
          quality: "2K Quality",
          availability: "Available — Inquire via Telegram",
          accentColor: "#9A6338",
          colorLabel: "Warm Bronze",
          colorLabelAr: "برونزي دافئ (Bronze)",
          featured: true,
          displayOrder: 7
        }
      ],

      /* 9. Curated Internal Page Preview Gallery (Authentic samples only) */
      previews: [
        {
          id: "cardiology-oedema",
          src: "assets/previews/cardiology-oedema-1.jpg",
          title: "Oedema Pathogenesis & Clinical Examples",
          source: "Cardiology",
          productId: "cardiology",
          category: "Clinical & Illustrations",
          orientation: "portrait",
          caption: "Capillary pressure diagram, clinical note callout, classification table, and authentic clinical photographs."
        },
        {
          id: "chest-hemoptysis",
          src: "assets/previews/chest-hemoptysis-histology.jpg",
          title: "Imaging, Gross Pathology & Histology",
          source: "Chest Medicine",
          productId: "chest",
          category: "Radiology & Histology",
          orientation: "portrait",
          caption: "Cardiovascular and systemic causes paired with chest X-ray, aortic aneurysm specimen, and H&E ×400 vasculitis histology."
        },
        {
          id: "summary-fuo",
          src: "assets/previews/summary-fuo.jpg",
          title: "One-Page Visual Summary: FUO",
          source: "MedMax Visual Summary Showcase",
          category: "Visual Summaries",
          orientation: "landscape",
          caption: "High-yield single-sheet synthesis organizing definitions, infectious causes, neoplastic & CTD clues, diagnostics, and management."
        },
        {
          id: "gi-abdominal-pain",
          src: "assets/previews/gi-abdominal-pain.jpg",
          title: "Types of Abdominal Pain & Imaging",
          source: "Hepatology & Gastroenterology",
          productId: "hepatology-gi",
          category: "Clinical & Illustrations",
          orientation: "portrait",
          caption: "Anatomical referred-pain illustration paired with clinical assessment guidance, X-ray, CT, and pathology examples."
        },
        {
          id: "gi-vomiting",
          src: "assets/previews/gi-vomiting-diagrams.jpg",
          title: "Comparison Tables, Diagrams & Histology",
          source: "Hepatology & Gastroenterology",
          productId: "hepatology-gi",
          category: "Clinical & Illustrations",
          orientation: "portrait",
          caption: "Heartburn vs. angina table, reflux and hernia illustrations, vomiting timing table, and chronic gastritis histology."
        },
        {
          id: "radio-xray",
          src: "assets/previews/radio-xray-densities.jpg",
          title: "X-Ray Tissue Densities",
          source: "Radiodiagnosis",
          productId: "radiodiagnosis",
          category: "Radiology & Histology",
          orientation: "portrait",
          caption: "Labeled chest radiograph demonstrating Air, Fat, Soft Tissue, Bone, and Metal densities with uses and limitations."
        },
        {
          id: "radio-mri",
          src: "assets/previews/radio-mri-principle.jpg",
          title: "MRI Physics Principle Illustration",
          source: "Radiodiagnosis",
          productId: "radiodiagnosis",
          category: "Radiology & Histology",
          orientation: "portrait",
          caption: "Clear visual explanation of atomic magnetic alignment in an external magnetic field alongside clinical indications."
        },
        {
          id: "summary-imaging",
          src: "assets/previews/summary-chest-heart-thyroid.jpg",
          title: "Imaging Modalities: Chest, Heart & Thyroid",
          source: "MedMax Visual Summary Showcase",
          category: "Visual Summaries",
          orientation: "landscape",
          caption: "Structured comparison sheet covering X-ray, Ultrasound, CT, Echocardiography, Scintigraphy, MRI, and PET/CT."
        },
        {
          id: "peds1-breastfeeding",
          src: "assets/previews/peds1-breastfeeding.jpg",
          title: "Breastfeeding Physiology & ILOs",
          source: "Pediatric Book — Part 1",
          productId: "pediatrics-1",
          category: "Clinical & Illustrations",
          orientation: "portrait",
          caption: "WHO recommendations, ILO objectives, breast anatomy, hormonal control flowchart, positioning guide, and Key Points."
        },
        {
          id: "peds2-blood-indices",
          src: "assets/previews/peds2-blood-indices.jpg",
          title: "Pediatric Blood Indices & Smears",
          source: "Pediatric Book — Part 2",
          productId: "pediatrics-2",
          category: "Radiology & Histology",
          orientation: "portrait",
          caption: "MCV visual sizing, hypochromic blood smear microscopy, reticulocyte supravital stain, and Rule of Thumb box."
        },
        {
          id: "prev-index",
          src: "assets/previews/prev-index-abc.jpg",
          title: "ABC Priority Index & Study Checklists",
          source: "Preventive Medicine",
          productId: "preventive-medicine",
          category: "Exam & MCQs",
          orientation: "portrait",
          caption: "Color-coded A/B/C topic priorities paired with three-box progress checklists and page references."
        },
        {
          id: "prev-mcq-fuo",
          src: "assets/previews/prev-mcq-fuo.jpg",
          title: "Lesson-Based MCQs with Answer Key",
          source: "Preventive Medicine",
          productId: "preventive-medicine",
          category: "Exam & MCQs",
          orientation: "portrait",
          caption: "Structured post-lesson multiple choice questions with clean answer key summary table."
        },
        {
          id: "prev-written",
          src: "assets/previews/prev-written-typhoid.jpg",
          title: "Inline (MCQ) & (Written) Exam Tags",
          source: "Preventive Medicine",
          productId: "preventive-medicine",
          category: "Exam & MCQs",
          orientation: "portrait",
          caption: "Targeted examination highlights paired with a labeled typhoid fever complications organ diagram."
        },
        {
          id: "prev-notes",
          src: "assets/previews/prev-notes-page.jpg",
          title: "Dedicated Student Note-Taking Page",
          source: "Preventive Medicine",
          productId: "preventive-medicine",
          category: "Study Tools",
          orientation: "portrait",
          caption: "Clean lined MedMax note page designed for handwritten annotations, lecture points, and dated reviews."
        },
        {
          id: "summary-xray-us",
          src: "assets/previews/summary-xray-us.jpg",
          title: "X-Ray, Fluoroscopy, DEXA & Ultrasound",
          source: "MedMax Visual Summary Showcase",
          category: "Visual Summaries",
          orientation: "landscape",
          caption: "Concise modality reference covering radiographic densities, probe selection, Doppler sonography, and clinical pros/cons."
        },
        {
          id: "summary-abdominal",
          src: "assets/previews/summary-abdominal.jpg",
          title: "Imaging in Abdominal Pathologies",
          source: "MedMax Visual Summary Showcase",
          category: "Visual Summaries",
          orientation: "landscape",
          caption: "Diagnostic approach matrix across abdominal X-ray, ultrasound, CT protocols, and specialized abdominal MRI."
        }
      ],

      /* 10. Authentic Digital Ecosystem Companions (also opens in Lightbox!) */
      ecosystem: [
        {
          id: "eco-overview",
          src: "assets/previews/eco-overview.jpg",
          title: "MedMax Supports Gemini, Anki & Raindrop.io",
          source: "MedMax Digital Ecosystem",
          caption: "Selected MedMax editions are accompanied by organized study resources across Gemini, Anki, and Raindrop.io."
        },
        {
          id: "eco-gemini",
          src: "assets/previews/eco-gemini.jpg",
          title: "Gemini Notebook Clinical Guides",
          source: "Digital Companion Preview",
          description: "Topic-focused clinical guide notebooks organized directly around curriculum lessons for interactive review.",
          caption: "Authentic preview of Gemini Notebook study guides organized by medical topic."
        },
        {
          id: "eco-anki",
          src: "assets/previews/eco-anki.jpg",
          title: "Anki Spaced-Repetition Decks",
          source: "Digital Companion Preview",
          description: "Structured flashcard decks categorized by lesson (preview shows Preventive Medicine decks with 1,900 cards).",
          caption: "Authentic preview of categorized Anki flashcard decks for active recall."
        },
        {
          id: "eco-raindrop",
          src: "assets/previews/eco-raindrop.jpg",
          title: "Raindrop.io Curated Video Libraries",
          source: "Digital Companion Preview",
          description: "Organized video bookmark collections grouped by specialty and lecture topic (e.g., Radiology & Preventive Medicine).",
          caption: "Authentic preview of Raindrop.io medical video bookmarks sorted by topic."
        }
      ],

      /* 11. Data-Driven Edition Comparison (leave empty until specs are supplied!)
             Example shape:
             comparisons: [{
               title: "Lite vs Max Edition",
               subtitle: "Compare available PDF editions side by side.",
               columns: ["Feature", "Lite Edition", "Max Edition"],
               rows: [["Visual Quality", "Standard", "2K Quality"]]
             }] */
      comparisons: [],

      /* 12. Why Choose MedMax points */
      whyChoose: [
        { title: "Growing Multi-Specialty Brand", text: "Built for long-term expansion across clinical, basic science, and examination-oriented medical specialties." },
        { title: "Distinct Visual Identity per Book", text: "Royal Purple defines the MedMax brand while every publication preserves its own original color design." },
        { title: "Organized Academic Structure", text: "Clear headings, subheadings, and logical content hierarchy make lengthy medical chapters easier to navigate." },
        { title: "Detailed Medical Illustrations", text: "Anatomical diagrams, organ visuals, and mechanism flows translate complex concepts into clear mental models." },
        { title: "Clinical & Imaging Visuals", text: "Authentic clinical photographs, X-rays, CTs, MRIs, pathology specimens, and histology slides where applicable." },
        { title: "Exam & Active Recall Ready", text: "Selected editions add ABC priorities, study checklists, exam tags, lesson MCQs, and companion digital tools." }
      ],

      /* 13. Upcoming Releases / Roadmap (edit anytime to tease future books) */
      upcoming: [
        {
          icon: "stethoscope",
          titleEn: "Clinical & Practical Books",
          titleAr: "كتب العملي والإكلينيكي",
          descEn: "Visual examination guides, clinical steps, and structured practical checklists.",
          descAr: "أدلة فحص إكلينيكي مصورة وخطوات عملية وقوائم مراجعة منظمة."
        },
        {
          icon: "list",
          titleEn: "MCQ Books & Question Banks",
          titleAr: "كتب MCQ وبنوك أسئلة",
          descEn: "Exam-oriented practice organized by topic with clear answer keys.",
          descAr: "تدريبات وأسئلة مركّزة على الامتحانات ومرتبة بالموضوع مع مفاتيح الإجابة."
        },
        {
          icon: "spark",
          titleEn: "High-Yield Visual Summaries",
          titleAr: "ملخصات بصرية سريعة",
          descEn: "One-page revision sheets designed for fast recall before exams.",
          descAr: "صفحات تلخيص مركّزة مصممة للمراجعة السريعة قبل الامتحانات."
        },
        {
          icon: "layers",
          titleEn: "More Medical Specialties",
          titleAr: "تخصصات طبية جديدة",
          descEn: "Continuous expansion into additional clinical and academic subjects.",
          descAr: "توسع مستمر لتخصصات طبية وأكاديمية جديدة بناءً على احتياجات الطلبة."
        }
      ],

      /* 14. FAQ (سؤال وجواب) — strictly based on verified website details */
      faq: [
        {
          qAr: "إيه هو MedMax؟",
          aAr: "MedMax هو براند نشر تعليمي طبي بينمو باستمرار، وفكرته إنه يعظّم المعرفة الطبية من خلال دمج المحتوى الأكاديمي المنظم مع الصور الإكلينيكية والرسوم التوضيحية التفصيلية وجداول المقارنة بجودة بصرية عالية.",
          qEn: "What is MedMax?",
          aEn: "MedMax is a growing medical educational publishing brand focused on maximizing medical knowledge by combining organized academic content with clinical photographs, detailed illustrations, and structured comparison tables."
        },
        {
          qAr: "إيه الكتب والتخصصات المتاحة حالياً في المجموعة؟",
          aAr: "المجموعة الحالية بتضم 7 كتب بإجمالي 1,170 صفحة بجودة 2K Quality في 6 تخصصات: Cardiology، و Chest Medicine، و Gastroenterology (Hepatology and Gastroenterology)، و Pediatrics (Part 1 و Part 2)، و Radiology (Radiodiagnosis)، و Preventive Medicine.",
          qEn: "Which books and specialties are currently available?",
          aEn: "The current collection features 7 books totaling 1,170 pages in 2K Quality across 6 specialties: Cardiology, Chest Medicine, Gastroenterology (Hepatology and Gastroenterology), Pediatrics (Part 1 & Part 2), Radiology (Radiodiagnosis), and Preventive Medicine."
        },
        {
          qAr: "إزاي أستفسر عن الشراء وأطلب أكتر من كتاب مرة واحدة؟",
          aAr: "كل استفسارات الشراء بتتم مباشرة من خلال قناتنا الرسمية على Telegram. وتقدر تدوس على علامة الحفظ فوق أي كتاب عشان تجمّع كتبك في «قائمتك» وتبعتها رسالة واحدة جاهزة على Telegram.",
          qEn: "How can I inquire about purchasing or multiple books?",
          aEn: "All purchasing inquiries are handled directly through our official Telegram channel. You can also bookmark books into your Shortlist and send a single pre-filled inquiry message listing all selected titles.",
          linkType: "telegram"
        },
        {
          qAr: "هل الكتب الكاملة متاحة للقراءة أو التحميل أونلاين؟",
          aAr: "لا — الموقع معمول ككتالوج تعريفي ومعرض معاينات فقط، وبيعرض صفحات وعينات حقيقية مختارة من كل كتاب عشان تشوف جودة التصميم والمحتوى، من غير إتاحة الكتب الكاملة للقراءة أو التحميل.",
          qEn: "Are the full books available for online reading or download?",
          aEn: "No — this website is a showcase catalog displaying selected authentic sample pages so you can inspect the design and visual quality. Full books are not available for online reading or download."
        },
        {
          qAr: "ليه كل كتاب له ألوان ومميزات مختلفة؟",
          aAr: "البنفسجي الملكي هو هوية موقع MedMax فقط، لكن كل كتاب بيحتفظ بهوية ألوانه الأصلية (زي القرمزي لـ Cardiology، والأزرق لـ Chest، والزمردي لـ GI، والسماوي والبنفسجي لـ Pediatrics، والفضي الذهبي لـ Radiodiagnosis، والبرونزي لـ Preventive Medicine). وتوفّر المميزات (زي ABC و MCQ و Written وصفحات Notes) بيختلف حسب الإصدار المؤكد.",
          qEn: "Why does each book have different colors and features?",
          aEn: "Royal Purple is the MedMax website identity, while every book preserves its own original design palette (crimson Cardiology, royal-blue Chest, emerald GI, sky-blue & violet Pediatrics, slate-gold Radiodiagnosis, and bronze Preventive Medicine). Features like ABC grades, MCQ/Written tags, checklists, and lined Notes pages vary per edition."
        },
        {
          qAr: "إيه الإضافات الرقمية اللي بتدعمها بعض الإصدارات؟",
          aAr: "في الإصدارات المدعومة، MedMax بتكمّل الكتاب بمصادر رقمية منظمة عبر Gemini Notebook (أدلة Clinical)، و Anki (بطاقات استرجاع نشط)، و Raindrop.io (مكتبات فيديو مرتبة بالتخصص والموضوع).",
          qEn: "What digital study companions are supported?",
          aEn: "Where supported, MedMax pairs selected editions with organized digital study resources across Gemini Notebook (clinical guides), Anki (spaced-repetition flashcard decks), and Raindrop.io (curated video libraries)."
        },
        {
          qAr: "إزاي أشارك رابط كتاب معين مع زمايلي؟",
          aAr: "افتح تفاصيل أي كتاب ودوس على زرار «شارك رابط الكتاب»، هيتنسخ رابط مباشر (#book=...) لما أي حد يفتحه بتفتحله نافذة الكتاب ده تلقائياً.",
          qEn: "How can I share a direct link to a specific book?",
          aEn: "Open any book's details modal and click Share Link. It copies a direct link (#book=...) that automatically opens that exact book when visited."
        },
        {
          qAr: "هل الموقع بيدعم العربي والإنجليزي والوضع الفاتح والغامق؟",
          aAr: "أيوه! الموقع بيفتح بالعربي المصري والوضع الغامق (Dark Mode) كأساس، وتقدر تبدّل من الشريط العلوي أو قائمة الموبايل بين العربي والإنجليزي، وبين Dark Mode و Light Mode، واختيارك بيتحفظ تلقائياً.",
          qEn: "Does the site support Arabic, English, Dark, and Light modes?",
          aEn: "Yes! You can switch anytime from the header or mobile menu between Egyptian Arabic (RTL) and English (LTR), as well as Dark Mode and Light Mode. Your preferences are saved automatically."
        },
        {
          qAr: "هل فيه كتب وتخصصات جديدة جاية؟ وإزاي أقترح كتاب؟",
          aAr: "أيوه، MedMax بيتوسع باستمرار ناحية كتب العملي، وكتب MCQ وبنوك الأسئلة، والملخصات البصرية السريعة، وتخصصات طبية جديدة. تقدر تبعت اقتراحك أو رأيك مباشرة عبر رابط Sarahah الرسمي.",
          qEn: "Are more books and specialties coming? How can I suggest one?",
          aEn: "Yes, MedMax continues expanding into practical guides, MCQ books and question banks, high-yield visual summaries, and new medical specialties. You can suggest the next book or share feedback via our official Sarahah link.",
          linkType: "feedback"
        }
      ]
    };

    /* =====================================================================
       ICON LIBRARY (Crisp inline SVGs — zero external dependencies)
       ===================================================================== */
    const ICONS = {
      book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
      image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
      pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
      scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
      table: '<path d="M3 3h18v18H3z"/><path d="M3 9h18M3 15h18M9 3v18"/>',
      spark: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
      list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
      layers: '<path d="m12 2 9 4.5L12 11 3 6.5 12 2Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 17.5 9 4.5 9-4.5"/>',
      check: '<path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
      quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
      notes: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
      file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
      hd: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M7 15V9m0 3h3m0-3v6m4-6h2a2 2 0 0 1 0 4h-2V9z"/>',
      telegram: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
      zoom: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>',
      checkSm: '<path d="m5 12 4.5 4.5L19 7"/>',
      bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
      share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
      trash: '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>',
      stethoscope: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      video: '<path d="M16 13V6h4v14h-4Z"/><path d="M22 8v8"/><path d="M16 13H2v5h14v-5Z"/>',
      brain: '<path d="M12 2a4 4 0 0 1 4 4c2 0 4 1 4 3 2 0 4 1 4 3a4 4 0 0 1-4 3c0 2-2 3-4 3H12a4 4 0 0 1-4-4c-2 0-4-1-4-3-2 0-4-1-4-3 0-2 2-3 4-3a4 4 0 0 1 4-4Z"/>'
    };

    const svgIcon = (name, size = 20) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.book}</svg>`;

    const escapeHtml = (value) => {
      if (value == null) return "";
      return String(value).replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[ch]));
    };

    /* =====================================================================
       BILINGUAL UI DICTIONARY (DEFAULT: EGYPTIAN ARABIC · EN TOGGLE)
       Book names, book descriptions, and medical terms ALWAYS stay English!
       ===================================================================== */
    const I18N = {
      ar: {
        pageTitle: "ميدماكس — بنحسَّن المعرفة الطبية",
        pageDesc: "ميدماكس – بنحسَّن المعرفة الطبية بالصور الطبية والرسوم التوضيحية التفصيلية والمرئيات.",
        langShort: "EN",
        langDrawer: "English (EN)",
        langAria: "تغيير اللغة إلى الإنجليزية",
        themeToLight: "الوضع الفاتح",
        themeToDark: "الوضع الليلي",
        skipLink: "عدّي للمحتوى الرئيسي",
        brandTagline: "للكتب الطبية",
        brandDesc: "بنحسَّن المعرفة الطبية بالصور الطبية والرسوم التوضيحية التفصيلية والمرئيات.",
        loaderTagline: "بنحسَّن المعرفة الطبية",
        loaderPrep: "بنجهّز الكتالوج البصري…",
        loaderCovers: "بنحمّل أغلفة الكتب الطبية…",
        loaderFonts: "بنجهّز الخطوط…",
        loaderFinal: "بنخلّص الترتيب…",
        loaderReady: "جاهز!",
        navHome: "الرئيسية",
        navAnswers: "اجابات",
        navAbout: "عن ميدماكس",
        navCollection: "مجموعتنا",
        navFeatures: "المميزات",
        navPreviews: "المعاينات",
        navContact: "تواصل معانا",
        navCta: "تواصل معانا",
        heroEyebrow: "براند تعليم طبي بيكبر معاك",
        heroDesc: "استكشف مجموعة متنامية من الموارد التعليمية الطبية المصممة عشان تجمع بين المحتوى الأكاديمي المنظم، والرسوم الطبية التوضيحية الدقيقة، والصور الإكلينيكية، والمواد العملية، والمصادر المركّزة على الامتحانات.",
        heroBtnExplore: "استكشف المجموعة",
        heroBtnContact: "تواصل مع ميدماكس",
        heroTag: "دوس على أي غلاف عشان تشوف تفاصيله",
        statsLabels: { Books: "كتاب", Pages: "صفحة", Quality: "جودة" },
        aboutEyebrow: "عن MedMax",
        aboutTitle: "أكتر من مجرد مذكرات طبية. تجربة تعليم بصري متكاملة.",
        aboutLead1: "MedMax هو براند نشر تعليمي طبي بيتطور باستمرار على فكرة بسيطة: المعلومة الطبية المعقّدة بتبقى أسهل بكتير في الفهم والمراجعة لما التنظيم الأكاديمي الواضح يتجمع مع التصميم البصري المدروس.",
        aboutLead2: "عبر تخصصات وصيغ مذاكرة مختلفة — من الكتب النظرية المنظمة، لحد الموارد العملية، وبنوك الأسئلة، وملخصات المراجعة السريعة — كل إصدار بيحافظ على هوية ألوانه الأصلية مع الالتزام بمعيار MedMax في الوضوح والدقة والجودة البصرية.",
        aboutFormatsTitle: "مصمّم عشان يكبر عبر كل الصيغ",
        formats: {
          "Theoretical Books": "كتب النظري",
          "Practical Books": "كتب العملي",
          "MCQ Books": "كتب MCQ",
          "Question Banks": "بنوك أسئلة",
          "Revision Books": "كتب مراجعة",
          "Medical Summaries": "ملخصات طبية",
          "Examination Resources": "مصادر امتحانات",
          "Digital Companions": "مرافق رقمية"
        },
        pillar1Title: "معرفة طبية منظمة",
        pillar1Text: "عناوين رئيسية وفرعية واضحة وترتيب دروس منطقي مصمّم عشان تقرأ وتستوعب براحتك.",
        pillar2Title: "صور طبية وفوتوغرافية",
        pillar2Text: "صور إكلينيكية حقيقية، وحالات Pathology، وأشعة Radiology، وشرائح ميكروسكوب محطوطة جنب الكلام مباشرة.",
        pillar3Title: "رسوم طبية توضيحية مفصلة",
        pillar3Text: "رسوم تشريحية ومخططات أعضاء وشرح بصري للـ Pathophysiology يخلي الميكانيزمات تثبت في دماغك.",
        pillar4Title: "جداول ومقارنات واضحة",
        pillar4Text: "جداول Differential Diagnosis وتصنيفات ومقارنات سريعة تخلي المراجعة أسرع وأوضح.",
        pillar5Title: "موارد مركّزة على الامتحانات",
        pillar5Text: "إصدارات مختارة بتضم علامات الامتحان، وتصنيف الأولويات ABC، وقوائم المذاكرة، وأسئلة MCQ بمفاتيح إجابات.",
        pillar6Title: "صيغ مذاكرة مرنة",
        pillar6Text: "منصة جاهزة تتوسع بسلاسة بين الكتب النظرية والعملية وبنوك الأسئلة وملخصات الصفحة الواحدة والمرافق الرقمية.",
        catalogEyebrow: "مجموعتنا",
        catalogTitle: "استكشف كتالوج MedMax",
        catalogDesc: "تصفّح مكتبتنا المتنامية حسب التخصص أو نوع المنتج أو البحث. دوس على أي إصدار عشان تشوف مميزاته المؤكدة ونماذج الصفحات الحقيقية وطريقة الاستفسار.",
        searchPlaceholder: "ابحث باسم الكتاب أو التخصص أو الموضوع...",
        allSpecialties: (n) => `كل التخصصات (${n})`,
        allFormats: "كل الصيغ",
        sortFeatured: "الترتيب: المميز",
        sortAsc: "الترتيب: أ – ي",
        sortDesc: "الترتيب: ي – أ",
        sortNewest: "الترتيب: الأحدث إضافة",
        resetFilters: "مسح الفلاتر",
        loadMore: "اعرض المزيد",
        countAll: (total) => `متاح ${total} ${total === 1 ? "مورد" : "موارد"}`,
        countFiltered: (shown, total) => `عرض ${shown} من ${total}`,
        emptyTitle: "مفيش نتايج مطابقة",
        emptyText: "جرّب تغيّر كلمات البحث أو تمسح الفلاتر المختارة للتخصص والصيغة.",
        emptyReset: "امسح كل الفلاتر",
        btnDetails: "شوف التفاصيل",
        btnContact: "تواصل",
        btnPurchase: "تواصل للشراء",
        btnContinue: "كمّل تصفّح",
        pagesChip: (n) => `${n} صفحة`,
        samplesChip: (n) => `${n} معاينة`,
        editionsChip: (n) => `${n} إصدارات`,
        typeLabels: {
          theoretical: "كتاب نظري",
          practical: "كتاب عملي",
          mcq: "كتاب MCQ",
          "question-banks": "بنك أسئلة",
          revision: "كتاب مراجعة",
          summaries: "ملخص طبي",
          "exam-resources": "مصدر امتحانات",
          digital: "مورد رقمي"
        },
        availabilityDefault: "متاح — للاستفسار عبر Telegram",
        specSpecialty: "التخصص",
        specFormat: "الصيغة",
        specEdition: "الإصدار",
        specLength: "الطول",
        specQuality: "جودة العرض",
        specStatus: "الحالة",
        modalVersions: "الإصدارات المتاحة",
        modalObjectives: "الأهداف التعليمية",
        modalFeatures: "المميزات المؤكدة",
        modalPreviews: (n) => `نماذج معاينة مختارة (${n})`,
        featuresEyebrow: "نظام المميزات",
        featuresTitle: "مميزات تعليمية مرنة لكل كتاب",
        featuresDesc: "MedMax بتعتمد على مكتبة مميزات أكاديمية وبصرية وعملية ومركّزة على الامتحانات. كل كتاب بيظهر فيه فقط المميزات المؤكدة الخاصة بالإصدار ده.",
        featuresNote: "توفّر المميزات بيختلف من منتج للتاني — افتح تفاصيل كل كتاب عشان تشوف المؤكد فيه.",
        featuresMap: {
          "organized-content": { title: "محتوى أكاديمي منظم", items: ["عناوين رئيسية واضحة", "عناوين فرعية مرتبة", "أقسام دروس منظمة", "تنسيق ثابت ومريح", "تسلسل منطقي للمحتوى"] },
          "medical-images": { title: "صور طبية وفوتوغرافية", items: ["صور Clinical حقيقية", "صور Pathology مرتبطة بالدرس", "صور حالات طبية", "صور Clinical Examination"] },
          "illustrations": { title: "رسوم طبية توضيحية مفصلة", items: ["رسوم Anatomy توضيحية", "مخططات للأعضاء", "رسومات Vector تعليمية", "شرح بصري للأمراض والميكانيزمات"] },
          "radiology-histology": { title: "صور Radiology و Histology", items: ["أشعة X-ray و CT و MRI و Ultrasound", "شرائح Histology وميكروسكوب", "مقارنات أشعة جنب بعض"] },
          "tables": { title: "جداول ومقارنات", items: ["جداول تصنيفات", "مقارنات Differential Diagnosis", "جداول مقارنة إكلينيكية", "جداول تلخيص سريعة"] },
          "clinical-notes": { title: "ملاحظات Clinical وتمييز المعلومات", items: ["بوكسات Clinical Note", "المصطلحات المهمة بخط عريض وأحمر", "تذكيرات أكاديمية مهمة", "بوكسات Rule of Thumb و ILO"] },
          "exam-focus": { title: "مميزات مركّزة على الامتحانات", items: ["علامات أسئلة MCQ و Written", "نقط الامتحان المهمة", "إشارات امتحانات سابقة و TBL و Flipped", "إشارات Midterm و Final"] },
          "mcq-bank": { title: "مميزات الـ MCQ وبنوك الأسئلة", items: ["تدريب MCQ منظم", "أسئلة Clinical Scenarios", "مفاتيح إجابات وشرح", "صيغ أسئلة Written"] },
          "abc-classification": { title: "تصنيف الأولويات ABC", items: ["A: مواضيع أولوية عالية", "B: مواضيع أولوية متوسطة", "C: مواضيع أولوية أقل"] },
          "study-checklists": { title: "قوائم متابعة المذاكرة", items: ["متابعة القراءة Reading", "متابعة المراجعة Revision", "متابعة مواضيع الامتحان Exam Topics"] },
          "lesson-mcqs": { title: "أسئلة بعد الدروس", items: ["أسئلة MCQ مهمة بعد الدروس", "مفاتيح إجابات مرفقة", "تدريب على شكل الامتحان"] },
          "note-pages": { title: "رمز الاستجابة السريعة QR Code", items: ["فديوهات فحص سريري لحالات العملي", "فيديوهات انيميشن تعليمية", "فيديوهات العمليات الجراحية", "الأصوات في بعض الأمراض"] },
          "pdf-convenience": { title: "سهولة المذاكرة على الـ PDF", items: ["نص قابل للبحث والنسخ", "دعم OCR للصفحات المصورة", "نسخ جودة متعددة (عند توفرها)"] },
          "visual-quality": { title: "جودة بصرية عالية", items: ["عرض بجودة 2K Quality", "وضوح عالي للصور الطبية", "دقة الرسومات التوضيحية", "تصميم صفحات تعليمي متناسق"] },
          "doctor-notes-transcription": { title: "تفريغ فيديوهات دكاتره مشهوره وملاحظاتهم", items: ["مصادرة محاضرات دكاتره مشهوره", "ملاحظاتهم الشخصية وأهم مشاهداتهم", "رؤى مهمة مش مكتوبه في الكتاب", "ملخصات محاضرات سهلة التشغيل"] },
          "mnemonics-motivation": { title: "نيومنكس ومحفزات نهاية الصفحة", items: ["جمل تحفيزية عربي-إنجليزي في نهاية كل نوتة فاضية", "مساعدي نيومنكس لتسهيل الحفظ", "شرواكات حفظ للمواضيع المهمة", "تذكيرات استرجاع سريعة"] }
        },
        previewsEyebrow: "من جوه MedMax",
        previewsTitle: "استكشف المعاينات",
        previewsDesc: "صفحات حقيقية مختارة من إصدارات MedMax عشان تشوف بنفسك جودة التصميم والخطوط والرسوم الطبية والأشعة وجداول المقارنة والملخصات.",
        previewsPolicy: "نماذج ترويجية فقط — الكتب الكاملة مش متاحة للقراءة أو التحميل أونلاين",
        previewCats: {
          "All Samples": "كل النماذج",
          "Clinical & Illustrations": "Clinical ورسوم توضيحية",
          "Radiology & Histology": "Radiology و Histology",
          "Visual Summaries": "ملخصات بصرية",
          "Exam & MCQs": "الامتحانات والـ MCQ",
          "Study Tools": "أدوات المذاكرة"
        },
        previewFallbackSource: "عرض MedMax",
        ecoEyebrow: "دعم رقمي متكامل",
        ecoTitle: "أبعد من مجرد صفحات",
        ecoDesc: "في الإصدارات المدعومة، MedMax بتكمّل الكتاب بمصادر مذاكرة رقمية منظمة على أحدث منصات التعليم.",
        ecoText: {
          "eco-overview": { title: "MedMax بيدعم Gemini و Anki و Raindrop.io", desc: "إصدارات مختارة من MedMax بتيجي مع مصادر مذاكرة رقمية منظمة على Gemini و Anki و Raindrop.io." },
          "eco-gemini": { title: "Gemini Notebook — أدلة Clinical", desc: "دفاتر شرح منظمة مباشرة على دروس المنهج للمراجعة التفاعلية السريعة." },
          "eco-anki": { title: "Anki — بطاقات استرجاع نشط", desc: "حزم Flashcards مقسمة بالدروس (المعاينة بتوضح Preventive Medicine بعدد 1,900 كارت)." },
          "eco-raindrop": { title: "Raindrop.io — مكتبات فيديو مختارة", desc: "تجميعات فيديوهات شرح مرتبة بالتخصص والموضوع (زي Radiology و Preventive Medicine)." }
        },
        previewText: {
          "cardiology-oedema": {
            title: "شرح Oedema Pathogenesis وأمثلة Clinical",
            caption: "رسم توضيحي لضغط الشعيرات الدموية، وبوكس Clinical Note، وجدول تصنيفات، وصور إكلينيكية حقيقية."
          },
          "chest-hemoptysis": {
            title: "صور الأشعة والـ Pathology والـ Histology",
            caption: "أسباب القلب والجسم مرفقة بـ Chest X-ray، وصورة aortic aneurysm، وشريحة H&E ×400 للـ vasculitis."
          },
          "summary-fuo": {
            title: "ملخص بصري صفحة واحدة: FUO",
            caption: "تجميعة مركّزة في صفحة واحدة فيها التعريف والأسباب المعدية والـ neoplasm والـ CTD والتشخيص والعلاج."
          },
          "gi-abdominal-pain": {
            title: "أنواع Abdominal Pain مع الأشعة والصور",
            caption: "رسم تشريحي للـ referred pain جنب إرشادات التقييم الإكلينيكي وأمثلة X-ray و CT و pathology."
          },
          "gi-vomiting": {
            title: "جداول مقارنة ورسوم توضيحية و Histology",
            caption: "مقارنة heartburn مع angina، ورسوم reflux و hernia، وجدول توقيت القيء، وشريحة chronic gastritis."
          },
          "radio-xray": {
            title: "كثافات الأنسجة في أشعة X-Ray",
            caption: "صورة صدر موضّحة عليها كثافات Air و Fat و Soft Tissue و Bone و Metal مع الاستخدامات والعيوب."
          },
          "radio-mri": {
            title: "رسم توضيحي لفكرة عمل الـ MRI",
            caption: "شرح بصري بسيط لترتيب الأقطاب المغناطيسية جوه المجال الخارجي جنب الاستخدامات الإكلينيكية."
          },
          "summary-imaging": {
            title: "طرق التصوير: Chest و Heart و Thyroid",
            caption: "ملخص مقارنة منظم بيغطي X-ray و Ultrasound و CT و Echocardiography و Scintigraphy و MRI و PET/CT."
          },
          "peds1-breastfeeding": {
            title: "فسيولوجي Breastfeeding وأهداف ILOs",
            caption: "توصيات WHO وأهداف ILO وتشريح الثدي ومخطط التحكم الهرموني ووضعية الرضاعة ونقط Key Points."
          },
          "peds2-blood-indices": {
            title: "مؤشرات Blood Indices ومسحات الدم للأطفال",
            caption: "مقارنة بصرية لحجم كرات الدم MCV، وصورة hypochromic blood smear، وصبغة reticulocytes، وبوكس Rule of Thumb."
          },
          "prev-index": {
            title: "فهرس أولويات ABC وقوائم المذاكرة",
            caption: "تصنيف أولويات A/B/C ملوّن مع 3 خانات متابعة للمذاكرة وأرقام الصفحات."
          },
          "prev-mcq-fuo": {
            title: "أسئلة MCQ بعد الدرس مع مفتاح الإجابة",
            caption: "أسئلة اختيار من متعدد منظمة بعد نهاية الدرس مرفقة بجدول Answer Key مرتّب."
          },
          "prev-written": {
            title: "علامات (MCQ) و (Written) جوه الشرح",
            caption: "تحديد واضح لنقط الامتحان جنب رسم تشريحي لمضاعفات typhoid fever."
          },
          "prev-notes": {
            title: "صفحة ملاحظات مسطّرة مخصصة للطالب",
            caption: "صفحة MedMax مسطّرة ونظيفة عشان تكتب ملاحظاتك ونقط المحاضرات بتاريخها."
          },
          "summary-xray-us": {
            title: "ملخص X-Ray و Fluoroscopy و DEXA و Ultrasound",
            caption: "مرجع سريع بيغطي كثافات الأشعة واختيار الـ probe و Doppler sonography والمميزات والعيوب."
          },
          "summary-abdominal": {
            title: "طرق التصوير في أمراض البطن",
            caption: "مقارنة عملية للتشخيص باستخدام abdominal X-ray و ultrasound وبروتوكولات CT و abdominal MRI."
          }
        },
        compareEyebrow: "مقارنة الإصدارات",
        whyEyebrow: "ليه تختار MedMax؟",
        whyTitle: "معمولة عشان المذاكرة الطبية البصرية الجادة",
        whyDesc: "هوية نشر تعليمية متنامية بتجمع بين التنظيم الأكاديمي والتصميم البصري المفصل عبر التخصصات وصيغ المذاكرة المختلفة.",
        whyChoose: [
          { title: "براند طبي بيكبر معاك", text: "مصمّم للتوسع المستمر عبر التخصصات الإكلينيكية والأساسية ومصادر الامتحانات." },
          { title: "هوية ألوان مميزة لكل كتاب", text: "البنفسجي الملكي هو هوية MedMax، لكن كل كتاب بيحتفظ بألوانه وتصميمه الأصلي." },
          { title: "تنظيم أكاديمي واضح", text: "عناوين رئيسية وفرعية وتسلسل منطقي يخلي الشباتر الكبيرة أسهل في المذاكرة والمراجعة." },
          { title: "رسوم طبية توضيحية مفصلة", text: "مخططات تشريحية وأعضاء وشرح للميكانيزمات يحوّل المعلومات المعقّدة لصورة سهلة الفهم." },
          { title: "صور Clinical وأشعة حقيقية", text: "صور إكلينيكية وأشعة X-ray و CT و MRI و Pathology وشرائح Histology عند الحاجة." },
          { title: "جاهز للامتحانات والمراجعة", text: "إصدارات مختارة بتضيف أولويات ABC وقوائم متابعة وعلامات امتحان و MCQ وأدوات رقمية مساعدة." }
        ],
        contactEyebrow: "تواصل مباشر",
        contactTitle: "اكتشف مجموعة MedMax",
        contactDesc: "استكشف مجموعتنا المتنامية من الموارد التعليمية الطبية. تواصل مع MedMax عشان تعرف أكتر عن الإصدارات المتاحة وتفاصيل الشراء.",
        contactTelegram: "تواصل على Telegram",
        sendFeedback: "ابعت رأيك",
        contactNote: "كل استفسارات الشراء بتتم مباشرة من خلال قناتنا الرسمية على Telegram.",
        footerNavTitle: "التنقل",
        footerAbout: "عن MedMax",
        footerFeatures: "المميزات التعليمية",
        footerPreviews: "معرض المعاينات",
        footerChannelsTitle: "القنوات الرسمية",
        footerTelegram: "تواصل على Telegram ↗",
        footerFeedback: "ابعت رأيك ↗",
        footerBrowse: "تصفّح كل المنتجات",
        copyright: (yr) => `© ${yr} MedMax. جميع الحقوق محفوظة.`,
        badgeNew: "جديد",
        badgePopular: "الأكثر طلباً",
        saveAdd: "احفظ الكتاب",
        saveAdded: "محفوظ ✓",
        shortlistFab: "قائمتك",
        shortlistTitle: "قائمة الكتب المختارة",
        shortlistEmpty: "لسه ما حفظتش أي كتب. دوس على علامة الحفظ فوق أي كتاب عشان تجمّع طلبك وتبعته رسالة واحدة على Telegram!",
        shortlistSendBtn: (n) => `ابعت استفسار عن (${n}) ${n === 1 ? "كتاب" : "كتب"} على Telegram`,
        shortlistClearBtn: "امسح القائمة",
        shortlistMsgIntro: "أهلاً MedMax، محتاج أستفسر عن تفاصيل الكتب دي:",
        shortlistMsgOutro: "ممكن التفاصيل من فضلكم؟",
        toastSaved: "اتضاف الكتاب لقائمتك!",
        toastRemoved: "اتشال الكتاب من قائمتك",
        toastCopied: "تم نسخ رابط الكتاب للمشاركة!",
        shareBtn: "شارك رابط الكتاب",
        upcomingEyebrow: "إصدارات جاية",
        upcomingTitle: "لسه في الطريق — قريباً",
        upcomingDesc: "MedMax براند بيتوسع باستمرار عبر تخصصات وصيغ تعليمية جديدة. شاركنا رأيك واقترح الكتاب الجاي!",
        upcomingBadge: "قريباً",
        upcomingSuggestBtn: "اقترح الكتاب الجاي",
        faqEyebrow: "الأسئلة الشائعة",
        faqTitle: "سؤال وجواب",
        faqDesc: "كل اللي محتاج تعرفه عن كتب MedMax، وطريقة الاستفسار، والمعاينات، والإضافات الرقمية.",
        faqTelegramLink: "افتح قناة Telegram ↗",
        faqFeedbackLink: "ابعت اقتراحك أو رأيك على Sarahah ↗",
        baEyebrow: "الفرق بعينك",
        baTitle: "قبل وبعد — شوف تحوّل الصفحات",
        baDesc: "اسحب السلايدر يمين وشمال عشان تقارن بين المذكرات التقليدية وصفحة MedMax الحقيقية من كتاب Pediatric Book — Part 2.",
        baBefore: "قبل · التقليدي",
        baAfter: "بعد · MedMax",
        baHint: "اسحب السهم أو اضغط في أي مكان على الصفحة للتحكم اليدوي",
        baOpenBook: "افتح الكتاب",
        baPageLabel: (n) => `ص ${n}`,
        baPause: "إيقاف تلقائي",
        baPlay: "تشغيل تلقائي",
        baSpeedLabel: "السرعة",
        baStatusBefore: "عرض الصفحة التقليدية…",
        baStatusSweep: "تحويل إلى MedMax…",
        baStatusAfter: "النتيجة النهائية · MedMax",
        baStatusPaused: "التشغيل التلقائي متوقف",
        backToTopLabel: "ارجع لأول الصفحة",
        atlasTitle: "أطلس MedMax الطبي",
        atlasDesc: "موقع أطلس تشريحي تفاعلي مدمج في موقع MedMax، افتح المحتوى الطبي مع دعم وضع ملء الشاشة للعرض الكامل.",
        atlasFullscreen: "شاشة كاملة",
        atlasFullscreenLabel: "شاشة كاملة",
        atlasFeaturesTitle: "مميزات الأطلس",
        atlasFeaturePaletteTitle: "لوحة الألوان",
        atlasFeaturePaletteDesc: "لوحة ألوان فيها Classic و Ignition و Ultraviolet و Iris & Ember، مع وضعين فاتح ومظلم مستقلين. اختر اللوحة من إعدادات العرض أو قائمة المظهر.",
        atlasFeatureLearnTitle: "التعلم (Learn)",
        atlasFeatureLearnDesc: "أداة اختيار زجاجية للمواد تفتح فوق الصفحة الحالية. جهاز الهضمي فيه نظرة عامة، Deep Dive، كيف يتصل، من يهتم؟، تصور، معرض، مراجعة الامتحان، وأدوات الدراسة.",
        atlasFeatureVisualizeTitle: "التشريح المرئي (Visualize)",
        atlasFeatureVisualizeDesc: "بيستخدم محرك Explore لتشريح تفاعلي، اختيار البنى الأساسية، تركيز مخصص للنموذج، وسياق محيط مع روابط رجوع ل Explore.",
        atlasFeatureGalleryTitle: "معرض الدورات (Course Gallery)",
        atlasFeatureGalleryDesc: "فيه 30 Figure و 30 صورة مصغرة أصلية WebP، مع تصفية حسب الفئة والبحث، ومُشاهد تكبير/تحريك بعناصر تحكم لمسية ولوحة المفاتيح.",
        atlasFeatureNotesTitle: "ملاحظات وتحديد شخصي",
        atlasFeatureNotesDesc: "إضافة /notes في الرأس المشترك، وتحديد المقاطع في جميع صفحات Learn، مع ملاحظات اختيارية، واستعادة محفوظة، وفلاتر، ونسخ احتياطية JSON.",
        atlasFeatureStudyTitle: "أدوات الدراسة (Study Tools)",
        atlasFeatureStudyDesc: "111 سؤال متعدد الخيارات، 55 سؤال إكمال فراغ، 194 مفهوم في المعجم، و 101 بطاقة فلاش عبر 12 موضوعاً مع تقدم دراسي منفصل.",
        atlasFeatureModelsTitle: "نماذج ذكر وأنثى",
        atlasFeatureModelsDesc: "نماذج ذكر وأنثى للدراسة مع تمثيل تشريحي مرتبط بالنموذج بدون استعادة تلقائية من الذكر إلى الأنثى.",
        atlasFeatureRegionsTitle: "مناطق التشريح ومناطق التعليم",
        atlasFeatureRegionsDesc: "تنقل واسع للجسم (رأس وفك، عنق، كتف، صدري، بطني، حوضي، عضو علوي، عضو سفلي) و 17 منطقة تعليمية للتنقل المركّز.",
        atlasFeatureSearchTitle: "بحث وتصفح",
        atlasFeatureSearchDesc: "بحث وتصفح في مخزون النماذج النشط مع أسماء مستعارة، أعداد القطع المصممة، ترتيب، تصفية حسب النظام، ودخول لوحة المفاتيح.",
        atlasFeatureIsolationTitle: "مساحات عزلة مستمرة",
        atlasFeatureIsolationDesc: "اعزل تجميعاً تشريحياً، تفحص أعضائه الفردية، واستمر في التشريح دون فقدان مساحة العزلة.",
        atlasFeatureDissectionTitle: "تشريح بنيوي لكل هيكل",
        atlasFeatureDissectionDesc: "إخفاء، استعادة، تتبع سجل الإخفاء، عناصر تحكم لوحة مفاتيح، ومعرفات تمثيل آمنة للنموذج لكل هيكل.",
        atlasFeatureExplosionTitle: "انفجار تشريحي تدريجي",
        atlasFeatureExplosionDesc: "فصل تدريجي للعائلات التشريحية الكبرى ثم القطع الفردية مع سلوك كاميرا مستمر.",
        atlasFeatureRandomTitle: "تشريح عشوائي",
        atlasFeatureRandomDesc: "اكتشاف وعزل البنى التشريحية المصممة بسرعة.",
        atlasFeatureControlsTitle: "عناصر التحكم في العرض",
        atlasFeatureControlsDesc: "أنماط فاتح/مظلم، السطوع، التباين، وسرعة الدوران التلقائي.",
        atlasFeatureMotionTitle: "الحركة والسلاسة",
        atlasFeatureMotionDesc: "حركة دخول منسقة، انتقالات نموذجية أسرع، دعم تقليل الحركة، وردود فعل تفاعلية محسنة."
      },
      en: {
        pageTitle: "MedMax — Maximizing Medical Knowledge",
        pageDesc: "MedMax – Maximizing Medical Knowledge with Medical Images, Detailed Illustrations and Visuals. Explore a growing catalog of medical educational resources.",
        langShort: "عربي",
        langDrawer: "العربية (مصر)",
        langAria: "Switch language to Arabic",
        themeToLight: "Light Mode",
        themeToDark: "Dark Mode",
        skipLink: "Skip to main content",
        brandTagline: "Medical Publishing",
        brandDesc: "Maximizing Medical Knowledge with Medical Images, Detailed Illustrations and Visuals.",
        loaderTagline: "Maximizing Medical Knowledge",
        loaderPrep: "Preparing visual catalog…",
        loaderCovers: "Loading medical book covers…",
        loaderFonts: "Preparing typography…",
        loaderFinal: "Finalizing layout…",
        loaderReady: "Ready",
        navHome: "Home",
        navAnswers: "Answer",
        navAbout: "About",
        navCollection: "Our Collection",
        navFeatures: "Features",
        navPreviews: "Previews",
        navContact: "Contact",
        navCta: "Contact Us",
        heroEyebrow: "Growing Medical Educational Brand",
        heroDesc: "Explore a growing collection of medical educational resources designed to combine organized academic content, detailed medical illustrations, clinical images, practical learning materials, and examination-focused resources.",
        heroBtnExplore: "Explore the Collection",
        heroBtnContact: "Contact MedMax",
        heroTag: "Click any cover to inspect details",
        statsLabels: { Books: "Books", Pages: "Pages", Quality: "Quality" },
        aboutEyebrow: "About MedMax",
        aboutTitle: "More Than Medical Notes. A Complete Visual Learning Experience.",
        aboutLead1: "MedMax is an evolving medical educational publishing brand built around a simple principle: complex medical knowledge becomes easier to follow and review when clear academic organization is paired with thoughtful visual design.",
        aboutLead2: "Across specialties and study formats — from structured theoretical textbooks to practical resources, question banks, and high-yield revision sheets — each publication preserves its own editorial color identity while upholding the MedMax standard of clarity, accuracy, and visual quality.",
        aboutFormatsTitle: "Designed to Grow Across Formats",
        formats: {},
        pillar1Title: "Organized Medical Knowledge",
        pillar1Text: "Logical headings, structured subheadings, and clean lesson hierarchy designed for effortless academic reading.",
        pillar2Title: "Clinical Images & Photography",
        pillar2Text: "Relevant clinical photographs, pathological specimens, radiological scans, and microscopic views placed right beside the text.",
        pillar3Title: "Detailed Medical Illustrations",
        pillar3Text: "Anatomical visuals, organ diagrams, pathophysiology flows, and educational vector illustrations that clarify mechanisms.",
        pillar4Title: "Tables & Comparisons",
        pillar4Text: "Differential diagnosis tables, classification summaries, and side-by-side comparisons tailored for rapid comprehension.",
        pillar5Title: "Exam-Focused Resources",
        pillar5Text: "Selected editions integrate exam tags, priority classifications, study checklists, and lesson-based MCQs with answer keys.",
        pillar6Title: "Flexible Study Formats",
        pillar6Text: "Built to expand seamlessly across textbooks, practical guides, question banks, one-page summaries, and digital companions.",
        catalogEyebrow: "Our Collection",
        catalogTitle: "Explore the MedMax Catalog",
        catalogDesc: "Browse our growing library by specialty, product type, or keyword. Select any edition to inspect confirmed features, authentic sample pages, and inquiry details.",
        searchPlaceholder: "Search by title, specialty, or topic...",
        allSpecialties: (n) => `All Specialties (${n})`,
        allFormats: "All Formats",
        sortFeatured: "Sort: Featured Order",
        sortAsc: "Sort: Title (A–Z)",
        sortDesc: "Sort: Title (Z–A)",
        sortNewest: "Sort: Latest Added",
        resetFilters: "Reset filters",
        loadMore: "Load More Products",
        countAll: (total) => `${total} ${total === 1 ? "Resource" : "Resources"} Available`,
        countFiltered: (shown, total) => `Showing ${shown} of ${total} ${total === 1 ? "resource" : "resources"}`,
        emptyTitle: "No matching resources found",
        emptyText: "Try adjusting your search keywords or clearing the active specialty and format filters.",
        emptyReset: "Clear all filters",
        btnDetails: "View Details",
        btnContact: "Contact",
        btnPurchase: "Contact to Purchase",
        btnContinue: "Continue Browsing",
        pagesChip: (n) => `${n} Pages`,
        samplesChip: (n) => `${n} Sample Previews`,
        editionsChip: (n) => `${n} Editions`,
        typeLabels: {},
        availabilityDefault: "Available — Inquire via Telegram",
        specSpecialty: "Specialty",
        specFormat: "Format",
        specEdition: "Edition",
        specLength: "Length",
        specQuality: "Visual Quality",
        specStatus: "Status",
        modalVersions: "Available Versions",
        modalObjectives: "Educational Objectives",
        modalFeatures: "Confirmed Features",
        modalPreviews: (n) => `Selected Sample Previews (${n})`,
        featuresEyebrow: "Feature Architecture",
        featuresTitle: "Configurable Educational Features",
        featuresDesc: "MedMax maintains a modular library of academic, visual, practical, and examination-oriented features. Each publication includes only the features confirmed for that specific edition.",
        featuresNote: "Availability varies by product — inspect individual cards for confirmed features.",
        featuresMap: {},
        previewsEyebrow: "Inside MedMax",
        previewsTitle: "Explore the Preview",
        previewsDesc: "Authentic sample pages selected from MedMax publications to showcase visual quality, typography, medical diagrams, imaging, comparison tables, and high-yield summaries.",
        previewsPolicy: "Promotional Samples Only — Full books are not available for online reading or download",
        previewCats: {},
        previewFallbackSource: "MedMax Showcase",
        ecoEyebrow: "Connected Study Support",
        ecoTitle: "Expanding Beyond the Page",
        ecoDesc: "Where supported, MedMax pairs selected editions with organized digital learning companions across modern study platforms.",
        ecoText: {},
        compareEyebrow: "Compare Editions",
        whyEyebrow: "Why Choose MedMax",
        whyTitle: "Crafted for Serious Visual Medical Study",
        whyDesc: "A growing educational publishing identity combining academic structure with detailed visual design across specialties and study formats.",
        whyChoose: null,
        contactEyebrow: "Direct Inquiries",
        contactTitle: "Discover the MedMax Collection",
        contactDesc: "Explore our growing collection of medical educational resources. Contact MedMax to learn more about available products and purchasing details.",
        contactTelegram: "Contact on Telegram",
        sendFeedback: "Send Feedback",
        contactNote: "All purchasing inquiries are handled directly through our official Telegram channel.",
        footerNavTitle: "Navigation",
        footerAbout: "About MedMax",
        footerFeatures: "Educational Features",
        footerPreviews: "Preview Gallery",
        footerChannelsTitle: "Official Channels",
        footerTelegram: "Contact on Telegram ↗",
        footerFeedback: "Send Feedback ↗",
        footerBrowse: "Browse All Products",
        copyright: (yr) => `© ${yr} MedMax. All rights reserved.`,
        badgeNew: "NEW",
        badgePopular: "POPULAR",
        saveAdd: "Save to List",
        saveAdded: "Saved ✓",
        shortlistFab: "Saved Books",
        shortlistTitle: "Your Shortlist",
        shortlistEmpty: "You haven't saved any books yet. Tap the bookmark icon on any book to build a single Telegram inquiry message!",
        shortlistSendBtn: (n) => `Inquire About (${n}) ${n === 1 ? "Book" : "Books"} on Telegram`,
        shortlistClearBtn: "Clear List",
        shortlistMsgIntro: "Hello MedMax, I would like to inquire about these books:",
        shortlistMsgOutro: "Could you please share the details?",
        toastSaved: "Added to your shortlist!",
        toastRemoved: "Removed from shortlist",
        toastCopied: "Book link copied to clipboard!",
        shareBtn: "Share Link",
        upcomingEyebrow: "Upcoming Releases",
        upcomingTitle: "More on the Way — Coming Soon",
        upcomingDesc: "MedMax continues expanding into new specialties and educational formats. Suggest what we should publish next!",
        upcomingBadge: "Coming Soon",
        upcomingSuggestBtn: "Suggest the Next Book",
        faqEyebrow: "FAQ",
        faqTitle: "Frequently Asked Questions",
        faqDesc: "Everything you need to know about the MedMax catalog, previews, inquiries, and digital study companions.",
        faqTelegramLink: "Open Telegram Channel ↗",
        faqFeedbackLink: "Send Feedback on Sarahah ↗",
        baEyebrow: "See the Difference",
        baTitle: "Before & After — Page Transformation",
        baDesc: "Drag the slider left and right to compare plain traditional notes with the authentic MedMax page from Pediatric Book — Part 2.",
        baBefore: "Before · Plain",
        baAfter: "After · MedMax",
        baHint: "Drag the handle or tap anywhere on the page to control manually",
        baOpenBook: "View Book",
        baPageLabel: (n) => `Page ${n}`,
        baPause: "Pause Auto",
        baPlay: "Auto-Play",
        baSpeedLabel: "Speed",
        baStatusBefore: "Showing plain page…",
        baStatusSweep: "Transforming to MedMax…",
        baStatusAfter: "Final result · MedMax",
        baStatusPaused: "Auto-play paused",
        backToTopLabel: "Back to top",
        atlasTitle: "MedMax Medical Atlas",
        atlasDesc: "An interactive anatomical atlas embedded within the MedMax website. Open medical content with fullscreen support for full-view display.",
        atlasFullscreen: "Fullscreen",
        atlasFullscreenLabel: "Fullscreen",
        atlasFeaturesTitle: "Atlas Features",
        atlasFeaturePaletteTitle: "Color Palette",
        atlasFeaturePaletteDesc: "A color palette including Classic, Ignition, Ultraviolet, and Iris & Ember with independent light/dark modes. Choose a palette from Explore's Display settings or the Appearance menu on Learn/Notes.",
        atlasFeatureLearnTitle: "Learn",
        atlasFeatureLearnDesc: "A glass subject chooser opens over the current page. Digestive System at /learn/digestive has General Overview, Deep Dive, How It Connects, Who Cares? (original interesting facts), Visualize, Gallery, Exam Cram, and Study Tools. All five readings have compact section indexes with scroll-aware highlighting and previous/next arrows.",
        atlasFeatureVisualizeTitle: "Visualize",
        atlasFeatureVisualizeDesc: "Reuses the Explore renderer for interactive digestive anatomy, canonical structure selection, model-specific focusing, surrounding context, and links back to Explore.",
        atlasFeatureGalleryTitle: "Course Gallery",
        atlasFeatureGalleryDesc: "Includes all 30 supplied figures and 30 original WebP thumbnails, category/search filtering, and a zoom/pan viewer with keyboard and touch controls.",
        atlasFeatureNotesTitle: "Personal Notes and Highlights",
        atlasFeatureNotesDesc: "Adds /notes in the shared header, passage highlighting throughout Learn, optional notes, conservative recovery after content changes, source revisiting, filters, and JSON backups.",
        atlasFeatureStudyTitle: "Study Tools",
        atlasFeatureStudyDesc: "111 multiple-choice questions, 55 fill-in-the-blank questions, 194 glossary concepts, and 101 flashcards across 12 topics, with separate local study progress and contextual reading links.",
        atlasFeatureModelsTitle: "Male and Female Study Models",
        atlasFeatureModelsDesc: "Male and female study models with model-scoped anatomical representation identity and no automatic male-to-female geometry fallback.",
        atlasFeatureRegionsTitle: "Anatomical Regions and Teaching Areas",
        atlasFeatureRegionsDesc: "Broad body navigation (Head & Jaw, Cervical, Shoulder, Thoracic, Abdominal, Pelvic, Upper Limb, Lower Limb) including primary and spanning memberships, plus 17 Teaching Areas for focused educational navigation.",
        atlasFeatureSearchTitle: "Search and Browse",
        atlasFeatureSearchDesc: "Search and browse the active model inventory with aliases, modeled-piece counts, sorting, system filtering, and keyboard access.",
        atlasFeatureIsolationTitle: "Persistent Isolation Workspaces",
        atlasFeatureIsolationDesc: "Isolate an anatomical assembly, inspect its individual members, and continue dissecting without losing the workspace.",
        atlasFeatureDissectionTitle: "Per-Structure Dissection",
        atlasFeatureDissectionDesc: "Hide, restore, hidden-history tracking, keyboard controls, and model-safe representation IDs per structure.",
        atlasFeatureExplosionTitle: "Staged Anatomical Explosion",
        atlasFeatureExplosionDesc: "First separates major anatomical families, then progressively separates individual pieces with continuous camera behavior.",
        atlasFeatureRandomTitle: "Random Anatomy",
        atlasFeatureRandomDesc: "Quickly discover and isolate modeled structures.",
        atlasFeatureControlsTitle: "Display Controls",
        atlasFeatureControlsDesc: "Light/Dark themes, brightness, contrast, and autorotation speed.",
        atlasFeatureMotionTitle: "Presentation and Motion Polish",
        atlasFeatureMotionDesc: "Coordinated entrance motion, smoother model transitions, reduced-motion support, and refined interaction feedback."
      }
    };

    const savedLang = (() => {
      try { return localStorage.getItem("medmax-lang"); } catch { return null; }
    })();
    const savedTheme = (() => {
      try { return localStorage.getItem("medmax-theme"); } catch { return null; }
    })();
    const savedShortlist = (() => {
      try {
        const raw = JSON.parse(localStorage.getItem("medmax-shortlist") || "[]");
        return Array.isArray(raw) ? raw : [];
      } catch { return []; }
    })();

    /* =====================================================================
       APPLICATION STATE
       ===================================================================== */
    const state = {
      lang: savedLang === "en" ? "en" : "ar",
      theme: savedTheme === "light" ? "light" : "dark",
      shortlist: savedShortlist,
      baIndex: 0,
      baPlaying: true,
      baSpeed: 1,
      statsAnimated: false,
      search: "",
      category: "all",
      specialty: "all",
      sort: "featured",
      visibleLimit: MEDMAX_CONFIG.catalogSettings.initialVisibleCount,
      previewFilter: "All Samples",
      lightboxItems: [],
      lightboxIndex: 0,
      lastFocusedEl: null,
      activeProductId: null
    };

    const t = () => I18N[state.lang] || I18N.ar;

    /* =====================================================================
       PERFORMANCE UTILITIES — debounce, throttle, DOM cache
       ===================================================================== */
    const debounce = (fn, wait) => {
      let timeout;
      return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn.apply(this, args), wait);
      };
    };

    const throttle = (fn, limit) => {
      let inThrottle;
      return (...args) => {
        if (!inThrottle) {
          fn.apply(this, args);
          inThrottle = true;
          setTimeout(() => (inThrottle = false), limit);
        }
      };
    };

    /* Cached DOM references to avoid repeated querySelectorAll */
    const $els = (() => {
      const get = (id) => document.getElementById(id);
      return {
        productGrid: get("productGrid"),
        catalogCount: get("catalogCount"),
        resetBtn: get("resetFilters"),
        loadWrap: get("loadMoreWrap"),
        loadMoreBtn: get("loadMoreBtn"),
        catalogSearch: get("catalogSearch"),
        specialtyFilter: get("specialtyFilter"),
        sortFilter: get("sortFilter"),
        categoryPills: get("categoryPills"),
        previewTabs: get("previewTabs"),
        previewGrid: get("previewGrid"),
        ecosystemItems: get("ecosystemItems"),
        upcomingGrid: get("upcomingGrid"),
        faqList: get("faqList"),
        shortlistBody: get("shortlistBody"),
        shortlistFab: get("shortlistFab"),
        shortlistCount: get("shortlistCount"),
        shortlistFabLabel: get("shortlistFabLabel"),
        heroStats: get("heroStats"),
        heroSubtitle: get("heroSubtitle"),
        heroFan: get("heroFan"),
        featuresGrid: get("featuresGrid"),
        aboutFormatChips: get("aboutFormatChips"),
        whyGrid: get("whyGrid"),
        pageLoader: get("pageLoader"),
        loaderBar: get("loaderBar"),
        loaderPercent: get("loaderPercent"),
        loaderStatus: get("loaderStatus"),
        markEl: get("loaderMark"),
        siteHeader: get("siteHeader"),
        scrollProgressBar: get("scrollProgressBar"),
        mobileDrawer: get("mobileDrawer"),
        menuToggle: get("menuToggle"),
        baStage: get("baStage"),
        baRange: get("baRange"),
        baPills: get("baPills"),
        baBeforeImg: get("baBeforeImg"),
        baAfterImg: get("baAfterImg"),
        baPlayBtn: get("baPlayBtn"),
        baPlayLabel: get("baPlayLabel"),
        baPlayIcon: get("baPlayIcon"),
        baLiveDot: get("baLiveDot"),
        baStatusText: get("baStatusText"),
        baPrevBtn: get("baPrevBtn"),
        baNextBtn: get("baNextBtn"),
        backToTop: get("backToTop"),
        bttProgress: get("bttProgress"),
        modalClose: get("modalClose"),
        productModal: get("productModal"),
        modalContent: get("modalContent"),
        modalDismissBtn: get("modalDismissBtn"),
        lightbox: get("lightbox"),
        lbClose: get("lbClose"),
        lbImage: get("lbImage"),
        lbTitle: get("lbTitle"),
        lbSource: get("lbSource"),
        lbCaption: get("lbCaption"),
        lbCounter: get("lbCounter"),
        lbPrev: get("lbPrev"),
        lbNext: get("lbNext"),
        shortlistModal: get("shortlistModal"),
        shortlistClose: get("shortlistClose"),
        shortlistClearBtn: get("shortlistClearBtn"),
        toast: get("medmaxToast"),
        drawerBackdrop: get("drawerBackdrop"),
        drawerClose: get("drawerClose"),
        emptyResetBtn: null,
      };
    })();

    /* =====================================================================
       HELPER: Safe product lookup & cover rendering
       ===================================================================== */
    const getProductSpecialties = (p) => {
      if (Array.isArray(p.specialties) && p.specialties.length) return p.specialties;
      return p.specialty ? [p.specialty] : [];
    };

    const getCategoryLabel = (id) => {
      const tr = t();
      if (tr.typeLabels && tr.typeLabels[id]) return tr.typeLabels[id];
      const found = MEDMAX_CONFIG.categories.find((c) => c.id === id);
      return found ? found.label : id;
    };

    const getProductTypeDisplay = (p) => {
      if (state.lang === "ar" && t().typeLabels[p.category]) return t().typeLabels[p.category];
      return p.productType || getCategoryLabel(p.category) || "Educational Resource";
    };

    const getFeatureLocalized = (key, feat) => {
      const map = t().featuresMap;
      if (map && map[key]) return map[key];
      return feat;
    };

    const getPreviewCatLabel = (cat) => {
      const map = t().previewCats;
      return (map && map[cat]) ? map[cat] : cat;
    };

    const renderCoverVisual = (product, eager = false) => {
      const isDigital = product.presentation === "digital";
      const wrapClass = isDigital ? "digital-mockup" : "book-mockup";
      const title = escapeHtml(product.title || "MedMax Resource");
      const loadingAttr = eager ? "eager" : "lazy";

      if (product.cover) {
        return `
          <div class="${wrapClass}">
            <img src="${escapeHtml(product.cover)}" alt="${title} cover" loading="${loadingAttr}"
              decoding="async" width="174" height="235"
              onerror="this.parentElement.innerHTML='<div class=&quot;cover-placeholder&quot;>${svgIcon('book', 38).replace(/"/g, '&quot;')}<span>${title}</span></div>'">
          </div>`;
      }
      return `
        <div class="${wrapClass}">
          <div class="cover-placeholder">
            ${svgIcon(isDigital ? "hd" : "book", 38)}
            <span>${title}</span>
          </div>
        </div>`;
    };

    /* =====================================================================
       INITIALIZE BRAND, LINKS, STATS, HERO & STATIC DATA-DRIVEN SECTIONS
       ===================================================================== */
    function initBrand() {
      const { brand, contact, stats, supportedFormats, featureLibrary, whyChoose } = MEDMAX_CONFIG;
      const tr = t();

      // Document language, direction & SEO meta
      document.documentElement.lang = state.lang;
      document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
      document.title = tr.pageTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", tr.pageDesc);

      // Update static [data-i18n] nodes
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (typeof tr[key] === "string") el.textContent = tr[key];
      });

      // Update language toggle buttons
      document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
        btn.setAttribute("aria-label", tr.langAria);
        const lbl = btn.querySelector("[data-lang-label]");
        if (lbl) lbl.textContent = btn.closest(".drawer-footer") ? tr.langDrawer : tr.langShort;
      });

      // Update search placeholder
      if ($els.catalogSearch) $els.catalogSearch.placeholder = tr.searchPlaceholder;

      // Optional logo image auto-swap
      if (brand.logoImage) {
        document.querySelectorAll("[data-brand-logo]").forEach((el) => {
          el.innerHTML = `<img src="${escapeHtml(brand.logoImage)}" alt="${escapeHtml(brand.name)} logo">`;
        });
      }

      // Official links
      document.querySelectorAll("[data-telegram-link]").forEach((a) => {
        a.href = contact.telegram;
      });
      document.querySelectorAll("[data-feedback-link]").forEach((a) => {
        a.href = contact.feedback;
      });

      // Copy & copyright
      if ($els.heroSubtitle) $els.heroSubtitle.textContent = tr.brandDesc || brand.officialDescription;
      const footerDesc = document.getElementById("footerDesc");
      if (footerDesc) footerDesc.textContent = `${brand.name} – ${tr.brandDesc || brand.officialDescription}`;
      const year = new Date().getFullYear();
      const yearText = year > brand.copyrightStartYear ? `${brand.copyrightStartYear}–${year}` : `${year}`;
      const footerCopyright = document.getElementById("footerCopyright");
      if (footerCopyright) footerCopyright.textContent = tr.copyright(yearText);

      // Editable collection stats (with smooth Count-Up target data)
      if ($els.heroStats) $els.heroStats.innerHTML = stats.map((s) => `
        <div class="stat-item">
          <span class="stat-value" data-count-target="${escapeHtml(s.value)}">${escapeHtml(s.value)}</span>
          <span class="stat-label">${escapeHtml((tr.statsLabels && tr.statsLabels[s.label]) || s.label)}</span>
        </div>
      `).join("");

      // Supported format chips
      if ($els.aboutFormatChips) $els.aboutFormatChips.innerHTML = supportedFormats
        .map((f) => `<span class="format-chip">${escapeHtml((tr.formats && tr.formats[f]) || f)}</span>`).join("");

      // Hero balanced book fan (up to 7 featured products)
      const featured = [...MEDMAX_CONFIG.products]
        .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999))
        .filter((p) => p.featured !== false && p.cover)
        .slice(0, 7);

      if ($els.heroFan) $els.heroFan.innerHTML = featured.map((p, i) => `
        <button type="button" class="hero-book" data-slot="${i}" data-open-product="${escapeHtml(p.id)}" aria-label="${escapeHtml(p.title)}">
          <img src="${escapeHtml(p.cover)}" alt="${escapeHtml(p.title)} cover" loading="eager" width="174" height="235">
        </button>
      `).join("");

      // Educational feature library grid
      if ($els.featuresGrid) $els.featuresGrid.innerHTML = Object.entries(featureLibrary).map(([key, feat]) => {
        const loc = getFeatureLocalized(key, feat);
        return `
          <article class="feature-card">
            <div class="feature-top">
              <div class="feature-icon">${svgIcon(feat.icon, 20)}</div>
              <h3>${escapeHtml(loc.title)}</h3>
            </div>
            <ul class="feature-list">
              ${loc.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </article>
        `;
      }).join("");

      // Why choose MedMax
      const whyList = Array.isArray(tr.whyChoose) ? tr.whyChoose : whyChoose;
      if ($els.whyGrid) $els.whyGrid.innerHTML = whyList.map((item, idx) => `
        <article class="why-card">
          <div class="why-num">0${idx + 1}</div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.text)}</p>
        </article>
      `).join("");
    }

    /* =====================================================================
       DYNAMIC CATALOG FILTERS & RENDERING
       ===================================================================== */
    let catalogControlsBound = false;

    function initCatalogFilters() {
      const products = MEDMAX_CONFIG.products;
      const tr = t();

      // Only show specialties that exist in active products (kept in English!)
      const specialtySet = new Set();
      products.forEach((p) => getProductSpecialties(p).forEach((sp) => specialtySet.add(sp)));
      const specialties = [...specialtySet].sort((a, b) => a.localeCompare(b));

      const specSelect = $els.specialtyFilter;
      specSelect.innerHTML = `<option value="all">${escapeHtml(tr.allSpecialties(specialties.length))}</option>` +
        specialties.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");
      specSelect.value = state.specialty;

      // Only show categories that contain at least one product!
      const activeCatIds = new Set(products.map((p) => p.category).filter(Boolean));
      const activeCategories = MEDMAX_CONFIG.categories.filter((c) => activeCatIds.has(c.id));
      activeCatIds.forEach((cid) => {
        if (!activeCategories.some((c) => c.id === cid)) {
          activeCategories.push({ id: cid, label: cid });
        }
      });

      const pillsEl = $els.categoryPills;
      const pills = [{ id: "all", label: tr.allFormats }, ...activeCategories.map((c) => ({ id: c.id, label: getCategoryLabel(c.id) }))];
      pillsEl.innerHTML = pills.map((cat) => `
        <button type="button" class="pill-btn ${cat.id === state.category ? "active" : ""}"
          role="tab" aria-selected="${cat.id === state.category}" data-category="${escapeHtml(cat.id)}">
          ${escapeHtml(cat.label)}
        </button>
      `).join("");

      pillsEl.querySelectorAll("[data-category]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.category = btn.dataset.category;
          state.visibleLimit = MEDMAX_CONFIG.catalogSettings.initialVisibleCount;
          pillsEl.querySelectorAll(".pill-btn").forEach((b) => {
            const active = b.dataset.category === state.category;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderCatalog();
        });
      });

      if (catalogControlsBound) return;
      catalogControlsBound = true;

      // Debounced search input to avoid render on every keystroke
      $els.catalogSearch.addEventListener("input", debounce((e) => {
        state.search = e.target.value.trim().toLowerCase();
        state.visibleLimit = MEDMAX_CONFIG.catalogSettings.initialVisibleCount;
        renderCatalog();
      }, 150));

      specSelect.addEventListener("change", (e) => {
        state.specialty = e.target.value;
        state.visibleLimit = MEDMAX_CONFIG.catalogSettings.initialVisibleCount;
        renderCatalog();
      });

      $els.sortFilter.addEventListener("change", (e) => {
        state.sort = e.target.value;
        renderCatalog();
      });

      $els.resetBtn.addEventListener("click", () => {
        state.search = "";
        state.category = "all";
        state.specialty = "all";
        state.sort = "featured";
        state.visibleLimit = MEDMAX_CONFIG.catalogSettings.initialVisibleCount;
        $els.catalogSearch.value = "";
        specSelect.value = "all";
        $els.sortFilter.value = "featured";
        document.querySelectorAll("#categoryPills .pill-btn").forEach((b) => {
          const active = b.dataset.category === "all";
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderCatalog();
      });

      $els.loadMoreBtn.addEventListener("click", () => {
        state.visibleLimit += MEDMAX_CONFIG.catalogSettings.loadMoreStep;
        renderCatalog();
      });
    }

    function getFilteredProducts() {
      let list = MEDMAX_CONFIG.products.filter((p) => {
        if (state.category !== "all" && p.category !== state.category) return false;
        if (state.specialty !== "all" && !getProductSpecialties(p).includes(state.specialty)) return false;
        if (state.search) {
          const haystack = [
            p.title, p.subtitle, p.specialty, ...getProductSpecialties(p),
            p.productType, p.shortDescription, p.fullDescription
          ].filter(Boolean).join(" ").toLowerCase();
          if (!haystack.includes(state.search)) return false;
        }
        return true;
      });

      if (state.sort === "title-asc") {
        list.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
      } else if (state.sort === "title-desc") {
        list.sort((a, b) => (b.title || "").localeCompare(a.title || ""));
      } else if (state.sort === "newest") {
        list.sort((a, b) => (b.displayOrder ?? 0) - (a.displayOrder ?? 0));
      } else {
        list.sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
      }
      return list;
    }

    function renderCatalog() {
      const grid = $els.productGrid;
      const countEl = $els.catalogCount;
      const resetBtn = $els.resetBtn;
      const loadWrap = $els.loadWrap;
      const tr = t();

      if (!grid) return;

      const all = getFilteredProducts();
      const total = MEDMAX_CONFIG.products.length;
      const visible = all.slice(0, state.visibleLimit);
      const isFiltered = state.search !== "" || state.category !== "all" || state.specialty !== "all";

      countEl.textContent = isFiltered ? tr.countFiltered(all.length, total) : tr.countAll(total);
      resetBtn.hidden = !isFiltered;

      if (!visible.length) {
        grid.innerHTML = `
          <div class="catalog-empty">
            ${svgIcon("zoom", 42)}
            <h3>${escapeHtml(tr.emptyTitle)}</h3>
            <p>${escapeHtml(tr.emptyText)}</p>
            <button type="button" class="btn btn-secondary btn-sm" id="emptyResetBtn">${escapeHtml(tr.emptyReset)}</button>
          </div>`;
        document.getElementById("emptyResetBtn").addEventListener("click", () => {
          $els.resetBtn.click();
        });
        loadWrap.hidden = true;
        return;
      }

      grid.innerHTML = visible.map((p) => {
        const specs = getProductSpecialties(p);
        const typeLabel = getProductTypeDisplay(p);
        const versionBadge = Array.isArray(p.versions) && p.versions.length
          ? `<span class="badge badge-version">${escapeHtml(tr.editionsChip(p.versions.length))}</span>`
          : (p.edition ? `<span class="badge badge-version">${escapeHtml(p.edition)}</span>` : "");
        const flagBadge = getProductFlagBadge(p);
        const saved = isShortlisted(p.id);
        const contactUrl = p.contactUrl || MEDMAX_CONFIG.contact.telegram;

        const chips = [];
        if (p.quality) chips.push(`<span class="mini-chip en-isolate">${escapeHtml(p.quality)}</span>`);
        if (p.pageCount) chips.push(`<span class="mini-chip">${escapeHtml(tr.pagesChip(p.pageCount))}</span>`);
        if (Array.isArray(p.previewImages) && p.previewImages.length) {
          chips.push(`<span class="mini-chip">${escapeHtml(tr.samplesChip(p.previewImages.length))}</span>`);
        }

        return `
          <article class="product-card">
            <div class="product-media" data-open-product="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="${escapeHtml(p.title)}">
              <div class="media-badges">
                <span class="badge badge-type">${escapeHtml(typeLabel)}</span>
                <div class="card-top-right">
                  ${flagBadge}
                  ${versionBadge}
                  <button type="button" class="save-btn ${saved ? "saved" : ""}" data-toggle-save="${escapeHtml(p.id)}"
                    aria-label="${escapeHtml(saved ? tr.saveAdded : tr.saveAdd)}" aria-pressed="${saved}" title="${escapeHtml(saved ? tr.saveAdded : tr.saveAdd)}">
                    ${svgIcon("bookmark", 15)}
                  </button>
                </div>
              </div>
              ${renderCoverVisual(p)}
            </div>
            <div class="product-body">
              ${specs.length ? `<div class="product-specialties">${specs.slice(0, 2).map((s) => `<span class="spec-tag">${escapeHtml(s)}</span>`).join('<span class="spec-tag" aria-hidden="true">·</span>')}</div>` : ""}
              <h3>${escapeHtml(p.title)}</h3>
              ${p.subtitle ? `<p class="product-sub">${escapeHtml(p.subtitle)}</p>` : ""}
              ${p.shortDescription ? `<p class="product-desc">${escapeHtml(p.shortDescription)}</p>` : ""}
              ${chips.length ? `<div class="product-meta-line">${chips.join("")}</div>` : ""}
              <div class="product-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-open-product="${escapeHtml(p.id)}">${escapeHtml(tr.btnDetails)}</button>
                <a href="${escapeHtml(contactUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                  ${svgIcon("telegram", 14)}
                  ${escapeHtml(tr.btnContact)}
                </a>
              </div>
            </div>
          </article>`;
      }).join("");

      loadWrap.hidden = all.length <= state.visibleLimit;
    }

    /* =====================================================================
       PRODUCT DETAILS MODAL
       ===================================================================== */
    function openProductModal(productId, triggerEl) {
      const product = MEDMAX_CONFIG.products.find((p) => p.id === productId);
      if (!product) return;

      const tr = t();
      state.activeProductId = productId;
      state.lastFocusedEl = triggerEl || document.activeElement;
      const specs = getProductSpecialties(product);
      const typeLabel = getProductTypeDisplay(product);
      const contactUrl = product.contactUrl || MEDMAX_CONFIG.contact.telegram;

      // Specs box (only real, supplied values!)
      const specRows = [];
      if (product.specialty || specs.length) specRows.push([tr.specSpecialty, specs.join(", "), true]);
      if (typeLabel) specRows.push([tr.specFormat, typeLabel, false]);
      if (product.edition) specRows.push([tr.specEdition, product.edition, true]);
      if (product.pageCount) specRows.push([tr.specLength, tr.pagesChip(product.pageCount), false]);
      if (product.quality) specRows.push([tr.specQuality, product.quality, true]);
      if (product.availability) {
        const statusText = state.lang === "ar" && product.availability.startsWith("Available")
          ? tr.availabilityDefault
          : product.availability;
        specRows.push([tr.specStatus, statusText, false]);
      }

      // Resolve confirmed features from featureLibrary
      const featureItems = [];
      if (Array.isArray(product.features)) {
        product.features.forEach((key) => {
          const base = MEDMAX_CONFIG.featureLibrary[key];
          if (base) {
            featureItems.push(getFeatureLocalized(key, base).title);
          } else if (typeof key === "string") {
            featureItems.push(key);
          }
        });
      }

      const versionsHtml = Array.isArray(product.versions) && product.versions.length
        ? `<div class="modal-block">
            <h3>${escapeHtml(tr.modalVersions)}</h3>
            <div class="version-pills">${product.versions.map((v) => `<span class="version-pill en-isolate">${escapeHtml(typeof v === "string" ? v : v.name)}</span>`).join("")}</div>
          </div>`
        : "";

      const objectivesHtml = Array.isArray(product.objectives) && product.objectives.length
        ? `<div class="modal-block">
            <h3>${escapeHtml(tr.modalObjectives)}</h3>
            <ul class="modal-checklist modal-objectives-list">
              ${product.objectives.map((o) => `<li>${svgIcon("checkSm", 16)}<span>${escapeHtml(o)}</span></li>`).join("")}
            </ul>
          </div>`
        : "";

      const featuresHtml = featureItems.length
        ? `<div class="modal-block">
            <h3>${escapeHtml(tr.modalFeatures)}</h3>
            <ul class="modal-checklist">
              ${featureItems.map((f) => `<li>${svgIcon("checkSm", 16)}<span>${escapeHtml(f)}</span></li>`).join("")}
            </ul>
          </div>`
        : "";

      const previewsHtml = Array.isArray(product.previewImages) && product.previewImages.length
        ? `<div class="modal-block">
            <h3>${escapeHtml(tr.modalPreviews(product.previewImages.length))}</h3>
            <div class="modal-previews">
              ${product.previewImages.map((img, i) => `
                <button type="button" class="modal-preview-thumb" data-product-preview="${escapeHtml(product.id)}" data-preview-index="${i}" aria-label="${escapeHtml(product.title)} sample ${i + 1}">
                  <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption || product.title + ' preview')}" loading="lazy" decoding="async">
                </button>
              `).join("")}
            </div>
          </div>`
        : "";

      document.getElementById("modalContent").innerHTML = `
        <div class="modal-cover-col">
          <div class="modal-cover-box">${renderCoverVisual(product, true)}</div>
          ${specRows.length ? `
            <div class="modal-specs">
              ${specRows.map(([k, v, isEn]) => `<div class="spec-row"><span>${escapeHtml(k)}</span><strong${isEn ? ' class="en-isolate"' : ''}>${escapeHtml(v)}</strong></div>`).join("")}
            </div>` : ""}
        </div>
        <div class="modal-info-col">
          <div class="modal-badges">
            <span class="badge badge-type" style="background:var(--lavender);">${escapeHtml(typeLabel)}</span>
            ${getProductFlagBadge(product)}
            ${product.edition ? `<span class="badge badge-version en-isolate">${escapeHtml(product.edition)}</span>` : ""}
          </div>
          <h2 id="modalTitle">${escapeHtml(product.title)}</h2>
          ${product.subtitle ? `<p class="modal-subtitle">${escapeHtml(product.subtitle)}</p>` : ""}
          ${(product.fullDescription || product.shortDescription) ? `<p class="modal-desc">${escapeHtml(product.fullDescription || product.shortDescription)}</p>` : ""}
          ${versionsHtml}
          ${objectivesHtml}
          ${featuresHtml}
          ${previewsHtml}
          <div class="modal-cta">
            <a href="${escapeHtml(contactUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              ${svgIcon("telegram", 16)}
              ${escapeHtml(tr.btnPurchase)}
            </a>
            <button type="button" class="btn btn-secondary" data-toggle-save="${escapeHtml(product.id)}" aria-pressed="${isShortlisted(product.id)}">
              ${svgIcon("bookmark", 15)}
              <span>${escapeHtml(isShortlisted(product.id) ? tr.saveAdded : tr.saveAdd)}</span>
            </button>
            <button type="button" class="btn btn-secondary" data-share-book="${escapeHtml(product.id)}">
              ${svgIcon("share", 15)}
              <span>${escapeHtml(tr.shareBtn)}</span>
            </button>
            <button type="button" class="btn btn-secondary" id="modalDismissBtn">${escapeHtml(tr.btnContinue)}</button>
          </div>
        </div>
      `;

      document.getElementById("modalDismissBtn").addEventListener("click", closeProductModal);

      const overlay = document.getElementById("productModal");
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      overlay.querySelector(".modal-dialog").scrollTop = 0;
      // #9 Deep Linking: keep URL hash synced cleanly
      if (window.location.hash !== `#book=${productId}`) {
        try { history.replaceState(null, "", `#book=${encodeURIComponent(productId)}`); } catch { }
      }
      setTimeout(() => document.getElementById("modalClose").focus(), 40);
    }

    function closeProductModal() {
      const overlay = document.getElementById("productModal");
      if (!overlay.classList.contains("open")) return;
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
      state.activeProductId = null;
      if (window.location.hash.startsWith("#book=")) {
        try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch { }
      }
      if (!document.getElementById("lightbox").classList.contains("open") &&
        !document.getElementById("shortlistModal").classList.contains("open")) {
        document.body.classList.remove("modal-open");
      }
      if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
        state.lastFocusedEl.focus();
      }
    }

    /* =====================================================================
       PREVIEW GALLERY & ECOSYSTEM
       ===================================================================== */
    function initPreviewGallery() {
      const tabsEl = document.getElementById("previewTabs");
      const cats = ["All Samples", ...new Set(MEDMAX_CONFIG.previews.map((p) => p.category).filter(Boolean))];
      const tr = t();

      if (tabsEl) {
        tabsEl.innerHTML = cats.map((cat) => `
          <button type="button" class="pill-btn ${cat === state.previewFilter ? "active" : ""}"
            role="tab" aria-selected="${cat === state.previewFilter}" data-preview-cat="${escapeHtml(cat)}">
            ${escapeHtml(getPreviewCatLabel(cat))}
          </button>
        `).join("");

        tabsEl.querySelectorAll("[data-preview-cat]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.previewFilter = btn.dataset.previewCat;
            tabsEl.querySelectorAll(".pill-btn").forEach((b) => {
              const active = b.dataset.previewCat === state.previewFilter;
              b.classList.toggle("active", active);
              b.setAttribute("aria-selected", String(active));
            });
            renderPreviewGrid();
          });
        });
      }

      renderPreviewGrid();

      // Digital Ecosystem items (excludes hero poster eco-overview)
      const ecoList = MEDMAX_CONFIG.ecosystem.filter((item) => item.id !== "eco-overview");
      document.getElementById("ecosystemItems").innerHTML = ecoList.map((item) => {
        const loc = (tr.ecoText && tr.ecoText[item.id]) || null;
        return `
          <button type="button" class="eco-item" data-lightbox-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(loc ? loc.title : item.title)}">
            <div class="eco-thumb">
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async">
            </div>
            <div>
              <h3>${escapeHtml(loc ? loc.title : item.title)}</h3>
              <p>${escapeHtml(loc ? loc.desc : (item.description || item.caption))}</p>
            </div>
          </button>
        `;
      }).join("");
    }

    function getFilteredPreviews() {
      if (state.previewFilter === "All Samples") return MEDMAX_CONFIG.previews;
      return MEDMAX_CONFIG.previews.filter((p) => p.category === state.previewFilter);
    }

    function getPreviewLocalized(item) {
      const tr = t();
      const entry = (tr.previewText && tr.previewText[item.id]) || (tr.ecoText && tr.ecoText[item.id]) || null;
      if (state.lang === "ar" && entry) {
        return {
          title: entry.title || item.title,
          caption: entry.caption || entry.desc || item.caption || ""
        };
      }
      return {
        title: item.title,
        caption: item.caption || ""
      };
    }

    function renderPreviewGrid() {
      const items = getFilteredPreviews();
      const grid = document.getElementById("previewGrid");
      const tr = t();

      if (!grid) return;

      grid.innerHTML = items.map((item, idx) => {
        const loc = getPreviewLocalized(item);
        return `
          <button type="button" class="preview-card ${item.orientation === "landscape" ? "landscape" : ""}"
            data-gallery-index="${idx}" aria-label="${escapeHtml(loc.title)}">
            <div class="preview-frame">
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(loc.title)} — ${escapeHtml(item.source)}" loading="lazy" decoding="async">
              <span class="preview-zoom-hint" aria-hidden="true">${svgIcon("zoom", 17)}</span>
            </div>
            <div class="preview-caption">
              <div class="preview-kicker">
                <span class="en-isolate">${escapeHtml(item.source || tr.previewFallbackSource)}</span>
                <span>${escapeHtml(getPreviewCatLabel(item.category || "Sample"))}</span>
              </div>
              <h3>${escapeHtml(loc.title)}</h3>
              ${loc.caption ? `<p>${escapeHtml(loc.caption)}</p>` : ""}
            </div>
          </button>
        `;
      }).join("");
    }

    /* =====================================================================
       LIGHTBOX VIEWER
       ===================================================================== */
    function openLightbox(items, startIndex = 0) {
      if (!items || !items.length) return;
      state.lightboxItems = items;
      state.lightboxIndex = startIndex;
      updateLightbox();

      const lb = document.getElementById("lightbox");
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      setTimeout(() => document.getElementById("lbClose").focus(), 30);
    }

    function updateLightbox() {
      const item = state.lightboxItems[state.lightboxIndex];
      if (!item) return;
      const loc = getPreviewLocalized(item);
      const multi = state.lightboxItems.length > 1;
      document.getElementById("lbImage").src = item.src;
      document.getElementById("lbImage").alt = loc.title || loc.caption || "MedMax preview";
      document.getElementById("lbTitle").textContent = loc.title || "MedMax Sample Preview";
      document.getElementById("lbSource").textContent = item.source || (state.lang === "ar" ? "نموذج معاينة" : "Promotional Sample");
      document.getElementById("lbCaption").textContent = loc.caption || "";
      document.getElementById("lbCounter").textContent = `${state.lightboxIndex + 1} / ${state.lightboxItems.length}`;
      document.getElementById("lbPrev").style.visibility = multi ? "visible" : "hidden";
      document.getElementById("lbNext").style.visibility = multi ? "visible" : "hidden";
    }

    function stepLightbox(delta) {
      const len = state.lightboxItems.length;
      if (len < 2) return;
      state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
      updateLightbox();
    }

    function closeLightbox() {
      const lb = document.getElementById("lightbox");
      if (!lb.classList.contains("open")) return;
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
      if (!document.getElementById("productModal").classList.contains("open")) {
        document.body.classList.remove("modal-open");
      }
    }

    /* =====================================================================
       OPTIONAL DATA-DRIVEN COMPARISON SECTION
       Automatically remains hidden unless MEDMAX_CONFIG.comparisons has data
       ===================================================================== */
    function initComparisons() {
      const section = document.getElementById("comparison");
      if (!section) return;
      if (!Array.isArray(MEDMAX_CONFIG.comparisons) || !MEDMAX_CONFIG.comparisons.length) {
        section.hidden = true;
        return;
      }
      const comp = MEDMAX_CONFIG.comparisons[0];
      section.hidden = false;
      document.getElementById("comparisonHeading").textContent = comp.title || "Edition Comparison";
      document.getElementById("comparisonSubtitle").textContent = comp.subtitle || "";
      document.getElementById("comparisonContainer").innerHTML = `
        <div class="comparison-table-wrap">
          <table class="comparison-table">
            <thead><tr>${comp.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>
            <tbody>
              ${comp.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>`;
    }

    /* =====================================================================
       NAVIGATION, EVENTS & SCROLL REVEAL
       ===================================================================== */
    function initInteractions() {
      // Sticky header shadow
      const header = document.getElementById("siteHeader");
      const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 18);
      window.addEventListener("scroll", throttle(updateHeader, 16), { passive: true });
      updateHeader();

      // Mobile drawer
      const drawer = document.getElementById("mobileDrawer");
      const menuToggle = document.getElementById("menuToggle");
      if (drawer && menuToggle) {
        const setDrawer = (open) => {
          drawer.classList.toggle("open", open);
          drawer.setAttribute("aria-hidden", String(!open));
          menuToggle.setAttribute("aria-expanded", String(open));
          document.body.classList.toggle("modal-open", open);
        };
        menuToggle.addEventListener("click", () => setDrawer(true));
        document.getElementById("drawerClose").addEventListener("click", () => setDrawer(false));
        document.getElementById("drawerBackdrop").addEventListener("click", () => setDrawer(false));
        drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));
      }

      // Delegated clicks for dynamic product cards, hero covers, previews, save, share & ecosystem
      document.addEventListener("click", (e) => {
        const saveBtn = e.target.closest("[data-toggle-save]");
        if (saveBtn) {
          e.stopPropagation();
          toggleShortlist(saveBtn.dataset.toggleSave);
          return;
        }
        const shareBtn = e.target.closest("[data-share-book]");
        if (shareBtn) {
          e.stopPropagation();
          shareBookLink(shareBtn.dataset.shareBook);
          return;
        }
        const prodTrigger = e.target.closest("[data-open-product]");
        if (prodTrigger) {
          openProductModal(prodTrigger.dataset.openProduct, prodTrigger);
          return;
        }
        const prodPreview = e.target.closest("[data-product-preview]");
        if (prodPreview) {
          const p = MEDMAX_CONFIG.products.find((x) => x.id === prodPreview.dataset.productPreview);
          if (p && p.previewImages) {
            const list = p.previewImages.map((img, i) => ({
              src: img.src,
              title: `${p.title} — Sample ${i + 1}`,
              source: p.productType || "MedMax Book",
              caption: img.caption || ""
            }));
            openLightbox(list, Number(prodPreview.dataset.previewIndex) || 0);
          }
          return;
        }
        const galleryCard = e.target.closest("[data-gallery-index]");
        if (galleryCard) {
          openLightbox(getFilteredPreviews(), Number(galleryCard.dataset.galleryIndex) || 0);
          return;
        }
        const ecoTrigger = e.target.closest("[data-lightbox-id]");
        if (ecoTrigger) {
          const idx = MEDMAX_CONFIG.ecosystem.findIndex((x) => x.id === ecoTrigger.dataset.lightboxId);
          openLightbox(MEDMAX_CONFIG.ecosystem, idx >= 0 ? idx : 0);
        }
      });

      // Keyboard accessibility on clickable media divs
      document.addEventListener("keydown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && e.target.matches(".product-media[data-open-product]")) {
          e.preventDefault();
          openProductModal(e.target.dataset.openProduct, e.target);
        }
        if (e.key === "Escape") {
          if (document.getElementById("lightbox").classList.contains("open")) {
            closeLightbox();
          } else if (document.getElementById("shortlistModal").classList.contains("open")) {
            closeShortlistModal();
          } else if (document.getElementById("productModal").classList.contains("open")) {
            closeProductModal();
          } else if (drawer.classList.contains("open")) {
            setDrawer(false);
          }
        }
        if (document.getElementById("lightbox").classList.contains("open")) {
          if (e.key === "ArrowRight") stepLightbox(1);
          if (e.key === "ArrowLeft") stepLightbox(-1);
        }
      });

      // Modal & Lightbox chrome controls
      document.getElementById("modalClose").addEventListener("click", closeProductModal);
      document.getElementById("productModal").addEventListener("click", (e) => {
        if (e.target.id === "productModal") closeProductModal();
      });
      document.getElementById("lbClose").addEventListener("click", closeLightbox);
      document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
      document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));
      document.getElementById("lightbox").addEventListener("click", (e) => {
        if (e.target.id === "lightbox" || e.target.classList.contains("lightbox-stage")) closeLightbox();
      });

      // Touch swipe navigation for Lightbox on mobile devices
      const lbStage = document.querySelector(".lightbox-stage");
      if (lbStage) {
        let touchStartX = 0;
        let touchStartY = 0;
        lbStage.addEventListener("touchstart", (e) => {
          if (e.touches.length !== 1) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        }, { passive: true });
        lbStage.addEventListener("touchend", (e) => {
          if (e.changedTouches.length !== 1) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
            const isRtl = document.documentElement.dir === "rtl";
            if (dx < 0) stepLightbox(isRtl ? -1 : 1);
            else stepLightbox(isRtl ? 1 : -1);
          }
        }, { passive: true });
      }

      // Scroll-spy for active desktop nav link
      const sections = document.querySelectorAll("main section[id]");
      const navLinks = document.querySelectorAll("#desktopNav a");
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px" });
      sections.forEach((s) => spy.observe(s));

      // Smooth reveal observer + staggered card entrances + scroll progress + click ripples
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Scroll progress bar
      const progressBar = document.getElementById("scrollProgressBar");
      if (progressBar) {
        const updateProgress = () => {
          const doc = document.documentElement;
          const scrollable = doc.scrollHeight - window.innerHeight;
          const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
          progressBar.style.transform = `scaleX(${pct})`;
        };
        window.addEventListener("scroll", throttle(updateProgress, 16), { passive: true });
        window.addEventListener("resize", throttle(updateProgress, 16), { passive: true });
        updateProgress();
      }

      // Click ripple micro-interaction for buttons, pills, toggles
      if (!prefersReduced) {
        document.addEventListener("pointerdown", (e) => {
          const target = e.target.closest(".btn, .pill-btn, .lang-toggle, .theme-toggle");
          if (!target) return;
          const rect = target.getBoundingClientRect();
          const size = Math.max(rect.width, rect.height) * 0.9;
          const wave = document.createElement("span");
          wave.className = "ripple-wave";
          wave.style.width = `${size}px`;
          wave.style.height = `${size}px`;
          wave.style.left = `${e.clientX - rect.left - size / 2}px`;
          wave.style.top = `${e.clientY - rect.top - size / 2}px`;
          target.appendChild(wave);
          wave.addEventListener("animationend", () => wave.remove(), { once: true });
        }, { passive: true });

        // Subtle pointer parallax on the Hero book fan (desktop only)
        const heroEl = document.getElementById("home");
        const heroFan = document.getElementById("heroFan");
        if (heroEl && heroFan && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          let rafId = null;
          heroEl.addEventListener("pointermove", (e) => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
              const r = heroEl.getBoundingClientRect();
              const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
              const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
              heroFan.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
            });
          }, { passive: true });
          heroEl.addEventListener("pointerleave", () => {
            heroFan.style.transform = "translate3d(0, 0, 0)";
          }, { passive: true });
        }
      }

      // Section reveals
      const reveals = document.querySelectorAll(".reveal");
      if (prefersReduced || !("IntersectionObserver" in window)) {
        reveals.forEach((el) => el.classList.add("in-view"));
      } else {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08 });
        reveals.forEach((el) => io.observe(el));

        // Staggered card entrances inside grids
        const cardGroups = document.querySelectorAll(".pillar-grid, .features-grid, .why-grid, .ecosystem-items");
        const cardIo = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              cardIo.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08 });
        cardGroups.forEach((group) => {
          Array.from(group.children).forEach((child, idx) => {
            child.classList.add("stagger-card");
            child.style.transitionDelay = `${Math.min(idx * 55, 380)}ms`;
            cardIo.observe(child);
          });
        });
      }
    }

    /* =====================================================================
       SMART PAGE LOADER (Tracks fonts + hero covers with safety timeout)
       ===================================================================== */
    function initPageLoader() {
      const loader = document.getElementById("pageLoader");
      const bar = document.getElementById("loaderBar");
      const pctEl = document.getElementById("loaderPercent");
      const statusEl = document.getElementById("loaderStatus");
      const markEl = document.getElementById("loaderMark");
      if (!loader) return;

      if (MEDMAX_CONFIG.brand.logoImage && markEl) {
        markEl.innerHTML = `<img src="${escapeHtml(MEDMAX_CONFIG.brand.logoImage)}" alt="${escapeHtml(MEDMAX_CONFIG.brand.name)} logo">`;
      }

      const startTime = performance.now();
      const minDisplayMs = 550;
      const maxTimeoutMs = 4500;
      let finished = false;
      let currentPct = 8;

      const setProgress = (value, text) => {
        if (value > currentPct) currentPct = Math.min(100, Math.round(value));
        if (bar) bar.style.width = `${currentPct}%`;
        if (pctEl) pctEl.textContent = `${currentPct}%`;
        if (text && statusEl) statusEl.textContent = text;
      };

      const tr = t();
      const finishLoader = () => {
        if (finished) return;
        finished = true;
        setProgress(100, tr.loaderReady);
        const elapsed = performance.now() - startTime;
        const wait = Math.max(0, minDisplayMs - elapsed);
        setTimeout(() => {
          loader.classList.add("loaded");
          document.body.classList.remove("is-loading");
          document.body.classList.add("hero-ready");
          animateStatsCountUp();
          window.scrollTo(0, 0);
          setTimeout(() => loader.setAttribute("aria-hidden", "true"), 650);
        }, wait);
      };

      const heroImgs = Array.from(document.querySelectorAll("#heroFan img"));
      const fontReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
      const totalTasks = heroImgs.length + 1;
      let doneTasks = 0;

      const tick = (label) => {
        doneTasks++;
        const ratio = doneTasks / totalTasks;
        setProgress(12 + ratio * 86, label);
        if (doneTasks >= totalTasks) finishLoader();
      };

      setProgress(14, tr.loaderCovers);

      fontReady.then(() => tick(tr.loaderFonts)).catch(() => tick(tr.loaderPrep));

      heroImgs.forEach((img) => {
        if (img.complete) {
          tick(tr.loaderCovers);
        } else {
          const onDone = () => tick(tr.loaderCovers);
          img.addEventListener("load", onDone, { once: true });
          img.addEventListener("error", onDone, { once: true });
        }
      });

      window.addEventListener("load", () => {
        if (currentPct < 96) setProgress(96, tr.loaderFinal);
        finishLoader();
      }, { once: true });

      // Hard safety fallback so slow connections never stay locked on loader
      setTimeout(finishLoader, maxTimeoutMs);
    }

    function updateThemeButtons() {
      const tr = t();
      const label = state.theme === "dark" ? tr.themeToLight : tr.themeToDark;
      document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
        btn.setAttribute("aria-label", label);
        btn.setAttribute("title", label);
        btn.setAttribute("aria-pressed", String(state.theme === "light"));
        const lbl = btn.querySelector("[data-theme-label]");
        if (lbl) lbl.textContent = label;
      });
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) themeMeta.setAttribute("content", state.theme === "light" ? "#663399" : "#110A1B");
    }

    function applyTheme(theme) {
      state.theme = theme === "light" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      try { localStorage.setItem("medmax-theme", state.theme); } catch { }
      updateThemeButtons();
    }

    /* =====================================================================
       CREATIVE FEATURES SUITE (#3 #5 #6 #7 #8 #9)
       ===================================================================== */
    let toastTimer = null;
    function showToast(message) {
      const toast = $els.toast;
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
    }

    /* #7 Dynamic optional badge helper ('new' | 'popular' | custom) */
    function getProductFlagBadge(product) {
      if (!product || !product.badge) return "";
      const tr = t();
      const raw = String(product.badge).trim().toLowerCase();
      if (raw === "new") return `<span class="badge-flag">${escapeHtml(tr.badgeNew)}</span>`;
      if (raw === "popular") return `<span class="badge-flag badge-flag--popular">${escapeHtml(tr.badgePopular)}</span>`;
      return `<span class="badge-flag">${escapeHtml(product.badge)}</span>`;
    }

    /* #7 Live Count-Up animation on Hero stats */
    function animateStatsCountUp() {
      if (state.statsAnimated) return;
      state.statsAnimated = true;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      document.querySelectorAll("#heroStats [data-count-target]").forEach((el) => {
        const raw = el.dataset.countTarget || "";
        const match = raw.match(/^([\d,]+)(.*)$/);
        if (!match) return;
        const targetNum = parseInt(match[1].replace(/,/g, ""), 10);
        const suffix = match[2] || "";
        if (!Number.isFinite(targetNum) || targetNum <= 0) return;

        // Reset to 0 immediately so the count-up starts from zero with no flash
        const hasComma = match[1].includes(",");
        el.textContent = hasComma ? "0" : String(0) + suffix;

        const duration = Math.min(1300, Math.max(650, targetNum > 100 ? 1150 : 750));
        const start = performance.now();

        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const current = Math.round(targetNum * eased);
          el.textContent = (hasComma ? current.toLocaleString("en-US") : String(current)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = raw;
        };
        requestAnimationFrame(tick);
      });
    }

    /* #3 Shortlist / Save Books + Ready Telegram Message Builder */
    const isShortlisted = (id) => state.shortlist.includes(id);

    function persistShortlist() {
      try { localStorage.setItem("medmax-shortlist", JSON.stringify(state.shortlist)); } catch { }
    }

    function toggleShortlist(id) {
      if (!MEDMAX_CONFIG.products.some((p) => p.id === id)) return;
      const tr = t();
      if (isShortlisted(id)) {
        state.shortlist = state.shortlist.filter((x) => x !== id);
        showToast(tr.toastRemoved);
      } else {
        state.shortlist = [...state.shortlist, id];
        showToast(tr.toastSaved);
      }
      persistShortlist();
      syncShortlistUI();
      if (document.getElementById("shortlistModal").classList.contains("open")) renderShortlistModal();
    }

    function buildTelegramShortlistUrl(books) {
      const tr = t();
      const lines = [tr.shortlistMsgIntro, ...books.map((b, i) => `${i + 1}. ${b.title}`), "", tr.shortlistMsgOutro];
      const base = MEDMAX_CONFIG.contact.telegram.split("?")[0];
      return `${base}?text=${encodeURIComponent(lines.join("\n"))}`;
    }

    function syncShortlistUI() {
      const tr = t();
      // Keep only valid product IDs
      state.shortlist = state.shortlist.filter((id) => MEDMAX_CONFIG.products.some((p) => p.id === id));
      const count = state.shortlist.length;
      const fab = $els.shortlistFab;
      if (fab) {
        fab.classList.toggle("visible", count > 0);
        if ($els.shortlistCount) $els.shortlistCount.textContent = String(count);
        if ($els.shortlistFabLabel) $els.shortlistFabLabel.textContent = tr.shortlistFab;
      }
      document.querySelectorAll("[data-toggle-save]").forEach((btn) => {
        const saved = isShortlisted(btn.dataset.toggleSave);
        btn.classList.toggle("saved", saved);
        btn.setAttribute("aria-pressed", String(saved));
        const lbl = btn.querySelector("span");
        if (lbl) lbl.textContent = saved ? tr.saveAdded : tr.saveAdd;
        else btn.setAttribute("aria-label", saved ? tr.saveAdded : tr.saveAdd);
      });
    }

    function renderShortlistModal() {
      const body = document.getElementById("shortlistBody");
      const tr = t();
      const books = state.shortlist
        .map((id) => MEDMAX_CONFIG.products.find((p) => p.id === id))
        .filter(Boolean);

      if (!books.length) {
        body.innerHTML = `<div class="shortlist-empty"><p>${escapeHtml(tr.shortlistEmpty)}</p></div>`;
        return;
      }

      const tgUrl = buildTelegramShortlistUrl(books);
      const previewMsg = [tr.shortlistMsgIntro, ...books.map((b, i) => `${i + 1}. ${b.title}`), tr.shortlistMsgOutro].join("\n");

      body.innerHTML = `
        <div class="shortlist-list">
          ${books.map((b) => `
            <div class="shortlist-row">
              <img src="${escapeHtml(b.cover)}" alt="${escapeHtml(b.title)}" loading="lazy" decoding="async" width="52" height="72">
              <div class="shortlist-row-info">
                <strong>${escapeHtml(b.title)}</strong>
                <span>${escapeHtml(getProductSpecialties(b).join(" · "))}</span>
              </div>
              <button type="button" class="shortlist-remove" data-toggle-save="${escapeHtml(b.id)}" aria-label="Remove ${escapeHtml(b.title)}">
                ${svgIcon("trash", 16)}
              </button>
            </div>
          `).join("")}
        </div>
        <div class="shortlist-msg-preview" dir="${state.lang === "ar" ? "rtl" : "ltr"}">${escapeHtml(previewMsg)}</div>
        <div class="shortlist-actions">
          <a href="${escapeHtml(tgUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            ${svgIcon("telegram", 16)}
            <span>${escapeHtml(tr.shortlistSendBtn(books.length))}</span>
          </a>
          <button type="button" class="btn btn-secondary btn-sm" id="shortlistClearBtn">${escapeHtml(tr.shortlistClearBtn)}</button>
        </div>
      `;

      document.getElementById("shortlistClearBtn").addEventListener("click", () => {
        state.shortlist = [];
        persistShortlist();
        syncShortlistUI();
        renderShortlistModal();
        showToast(tr.toastRemoved);
      });
    }

    function openShortlistModal() {
      renderShortlistModal();
      const overlay = document.getElementById("shortlistModal");
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    }

    function closeShortlistModal() {
      const overlay = document.getElementById("shortlistModal");
      if (!overlay.classList.contains("open")) return;
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
      if (!document.getElementById("productModal").classList.contains("open") &&
        !document.getElementById("lightbox").classList.contains("open")) {
        document.body.classList.remove("modal-open");
      }
    }

    /* #9 Deep Linking (#book=<id>) & Share Link Button */
    function shareBookLink(productId) {
      const base = window.location.href.split("#")[0];
      const shareUrl = `${base}#book=${encodeURIComponent(productId)}`;
      const tr = t();
      const fallbackCopy = () => {
        const ta = document.createElement("textarea");
        ta.value = shareUrl;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch { }
        ta.remove();
        showToast(tr.toastCopied);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(() => showToast(tr.toastCopied)).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    }

    function checkDeepLink() {
      const match = window.location.hash.match(/^#book=([a-zA-Z0-9_-]+)$/);
      if (!match) return;
      const id = decodeURIComponent(match[1]);
      if (MEDMAX_CONFIG.products.some((p) => p.id === id)) {
        openProductModal(id);
      }
    }

    /* #6 Upcoming Releases / Roadmap */
    function initUpcoming() {
      const grid = document.getElementById("upcomingGrid");
      const section = document.getElementById("upcoming");
      if (!grid || !section) return;
      if (!Array.isArray(MEDMAX_CONFIG.upcoming) || !MEDMAX_CONFIG.upcoming.length) {
        section.hidden = true;
        return;
      }
      section.hidden = false;
      const tr = t();
      grid.innerHTML = MEDMAX_CONFIG.upcoming.map((item) => `
        <article class="upcoming-card">
          <span class="upcoming-pill">${svgIcon("clock", 13)}<span>${escapeHtml(tr.upcomingBadge)}</span></span>
          <div class="upcoming-icon">${svgIcon(item.icon || "book", 24)}</div>
          <h3>${escapeHtml(state.lang === "ar" ? item.titleAr : item.titleEn)}</h3>
          <p>${escapeHtml(state.lang === "ar" ? item.descAr : item.descEn)}</p>
        </article>
      `).join("");
    }

    /* #14 FAQ Accordion (سؤال وجواب) */
    function initFaq() {
      const list = document.getElementById("faqList");
      const section = document.getElementById("faq");
      if (!list || !section) return;
      if (!Array.isArray(MEDMAX_CONFIG.faq) || !MEDMAX_CONFIG.faq.length) {
        section.hidden = true;
        return;
      }
      section.hidden = false;
      const tr = t();
      const isAr = state.lang === "ar";

      list.innerHTML = MEDMAX_CONFIG.faq.map((item, idx) => {
        const q = isAr ? item.qAr : item.qEn;
        const a = isAr ? item.aAr : item.aEn;
        let extraLink = "";
        if (item.linkType === "telegram") {
          extraLink = ` <a class="faq-inline-link" href="${escapeHtml(MEDMAX_CONFIG.contact.telegram)}" target="_blank" rel="noopener noreferrer">${escapeHtml(tr.faqTelegramLink)}</a>`;
        } else if (item.linkType === "feedback") {
          extraLink = ` <a class="faq-inline-link" href="${escapeHtml(MEDMAX_CONFIG.contact.feedback)}" target="_blank" rel="noopener noreferrer">${escapeHtml(tr.faqFeedbackLink)}</a>`;
        }
        return `
          <article class="faq-item ${idx === 0 ? "open" : ""}">
            <button type="button" class="faq-q" aria-expanded="${idx === 0}" aria-controls="faq-ans-${idx}">
              <span>${escapeHtml(q)}</span>
              <span class="faq-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
              </span>
            </button>
            <div class="faq-a-wrap" id="faq-ans-${idx}">
              <div class="faq-a-inner">
                <p class="faq-a">${escapeHtml(a)}${extraLink}</p>
              </div>
            </div>
          </article>
        `;
      }).join("");

      list.querySelectorAll(".faq-q").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = btn.closest(".faq-item");
          const willOpen = !item.classList.contains("open");
          list.querySelectorAll(".faq-item").forEach((other) => {
            other.classList.remove("open");
            const ob = other.querySelector(".faq-q");
            if (ob) ob.setAttribute("aria-expanded", "false");
          });
          if (willOpen) {
            item.classList.add("open");
            btn.setAttribute("aria-expanded", "true");
          }
        });
      });
    }

    /* =====================================================================
       BEFORE & AFTER INTERACTIVE SLIDER (assets/compare/old-*.jpg & new-*.jpg)
       ===================================================================== */
    const BEFORE_AFTER_PAGES = [
      { page: 3, ar: "مقدمة Hematology & Oncology وأهداف ILO ومواقع hematopoiesis وتركيب Hb.", en: "Hematology & Oncology ILOs, sites of hematopoiesis, and Hb composition." },
      { page: 4, ar: "مؤشرات Blood Indices وصور RBC morphology ومسحة الدم و Rule of Thumb.", en: "Blood indices, RBC morphology, blood smear microscopy, and Rule of Thumb." },
      { page: 5, ar: "تعريف Anemia والأعراض والعلامات الإكلينيكية وأسباب نقص الإنتاج.", en: "Anemia definition, clinical features, signs, and decreased production causes." },
      { page: 6, ar: "ميكانيزمات Hemolysis داخل وخارج كرات الدم و Hemorrhagic anemia.", en: "Intra- and extra-corpuscular hemolysis mechanisms and hemorrhagic anemia." },
      { page: 7, ar: "خطوات تشخيص Anemia في الأطفال وجدول تصنيف حجم RBC.", en: "Approach to anemia in children and RBC size classification table." },
      { page: 8, ar: "أنيميا نقص الحديد IDA: الأسباب ومصادر التغذية والصورة الإكلينيكية.", en: "Iron deficiency anemia: etiology, dietary sources, and clinical presentation." },
      { page: 9, ar: "فحوصات IDA المعملية و Differential Diagnosis و Lead poisoning.", en: "IDA laboratory investigations, differential diagnosis, and lead poisoning." },
      { page: 10, ar: "Sideroblastic anemia بصور نخاع العظم وجدول مقارنة علاج IDA.", en: "Sideroblastic anemia bone marrow visuals and IDA treatment comparison." },
      { page: 11, ar: "شرح Thalassemia pathogenesis وأنواع Alpha thalassemia.", en: "Thalassemia pathogenesis and alpha thalassemia syndromes." },
      { page: 12, ar: "HbH disease و Hydrops fetalis ومخطط Beta thalassemia.", en: "HbH disease, hydrops fetalis, and beta thalassemia pathophysiology." },
      { page: 13, ar: "Beta thalassemia major (Cooley's anemia) والأعراض والتشخيص.", en: "Beta thalassemia major (Cooley's anemia) presentation and diagnosis." }
    ];

    let baBound = false;
    let baInView = false;
    let baRafId = null;
    let baPhase = "hold-before"; // "hold-before" | "sweep" | "hold-after"
    let baPhaseStart = 0;
    let baInitialized = false;

    const BA_TIMINGS = {
      holdBefore: 650,
      sweep: 1850,
      holdAfter: 1000
    };

    function getBaPhaseDuration(phase = baPhase) {
      const speed = state.baSpeed || 1;
      if (phase === "hold-before") return BA_TIMINGS.holdBefore / speed;
      if (phase === "sweep") return BA_TIMINGS.sweep / speed;
      return BA_TIMINGS.holdAfter / speed;
    }

    function preloadBaPage(index) {
      for (let offset = 0; offset < 2; offset++) {
        const item = BEFORE_AFTER_PAGES[(index + offset) % BEFORE_AFTER_PAGES.length];
        if (!item) continue;
        [`assets/compare/old-${item.page}.jpg`, `assets/compare/new-${item.page}.jpg`].forEach((src) => {
          const im = new Image();
          im.src = src;
        });
      }
    }

    function syncBaControlsUI() {
      const tr = t();
      const playBtn = document.getElementById("baPlayBtn");
      const playLabel = document.getElementById("baPlayLabel");
      const playIcon = document.getElementById("baPlayIcon");
      const liveDot = document.getElementById("baLiveDot");
      const statusText = document.getElementById("baStatusText");

      if (playBtn) {
        playBtn.classList.toggle("paused", !state.baPlaying);
        playBtn.setAttribute("aria-pressed", String(state.baPlaying));
      }
      if (playLabel) playLabel.textContent = state.baPlaying ? tr.baPause : tr.baPlay;
      if (playIcon) {
        playIcon.innerHTML = state.baPlaying
          ? '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>'
          : '<path d="M8 5v14l11-7z"/>';
      }
      if (liveDot) liveDot.classList.toggle("active", state.baPlaying && baInView);
      if (statusText) {
        if (!state.baPlaying) statusText.textContent = tr.baStatusPaused;
        else if (baPhase === "hold-before") statusText.textContent = tr.baStatusBefore;
        else if (baPhase === "sweep") statusText.textContent = tr.baStatusSweep;
        else statusText.textContent = tr.baStatusAfter;
      }

      document.querySelectorAll(".ba-speed-btn").forEach((btn) => {
        const active = Number(btn.dataset.baSpeed) === state.baSpeed;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    function stopBaLoop() {
      if (baRafId) {
        cancelAnimationFrame(baRafId);
        baRafId = null;
      }
    }

    function startBaLoop(resetPhase = false, preserveProgress = null) {
      stopBaLoop();
      if (!state.baPlaying || !baInView) {
        syncBaControlsUI();
        return;
      }
      if (resetPhase) {
        baPhase = "hold-before";
        baPhaseStart = performance.now();
        setBaSplit(100);
      } else if (preserveProgress !== null) {
        baPhaseStart = performance.now() - preserveProgress * getBaPhaseDuration(baPhase);
      } else {
        baPhaseStart = performance.now();
      }
      syncBaControlsUI();

      const easeInOutCubic = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

      const step = (now) => {
        if (!state.baPlaying || !baInView) {
          baRafId = null;
          syncBaControlsUI();
          return;
        }
        const elapsed = now - baPhaseStart;
        const durBefore = getBaPhaseDuration("hold-before");
        const durSweep = getBaPhaseDuration("sweep");
        const durAfter = getBaPhaseDuration("hold-after");

        if (baPhase === "hold-before") {
          setBaSplit(100);
          if (elapsed >= durBefore) {
            baPhase = "sweep";
            baPhaseStart = now;
            syncBaControlsUI();
          }
        } else if (baPhase === "sweep") {
          const p = Math.min(1, elapsed / durSweep);
          setBaSplit((1 - easeInOutCubic(p)) * 100); // 100% (old) -> 0% (MedMax)
          if (p >= 1) {
            baPhase = "hold-after";
            baPhaseStart = now;
            preloadBaPage(state.baIndex + 1);
            syncBaControlsUI();
          }
        } else if (baPhase === "hold-after") {
          setBaSplit(0);
          if (elapsed >= durAfter) {
            state.baIndex = (state.baIndex + 1) % BEFORE_AFTER_PAGES.length;
            updateBaPage(true);
            preloadBaPage(state.baIndex + 1);
            baPhase = "hold-before";
            baPhaseStart = now;
            setBaSplit(100);
            syncBaControlsUI();
          }
        }
        baRafId = requestAnimationFrame(step);
      };
      baRafId = requestAnimationFrame(step);
    }

    function pauseBaForManual() {
      if (!state.baPlaying) return;
      state.baPlaying = false;
      stopBaLoop();
      syncBaControlsUI();
    }

    function setBaSplit(pct) {
      const clamped = Math.max(0, Math.min(100, Number(pct)));
      const stage = document.getElementById("baStage");
      const range = document.getElementById("baRange");
      const tagBefore = document.getElementById("baTagBefore");
      const tagAfter = document.getElementById("baTagAfter");
      if (!stage) return;
      stage.style.setProperty("--split", `${clamped}%`);
      if (range && Number(range.value) !== Math.round(clamped)) range.value = String(Math.round(clamped));
      if (tagBefore) tagBefore.style.opacity = clamped < 16 ? "0.2" : "1";
      if (tagAfter) tagAfter.style.opacity = clamped > 84 ? "0.2" : "1";
    }

    function updateBaPage(fromAuto = false) {
      const item = BEFORE_AFTER_PAGES[state.baIndex];
      if (!item) return;
      const tr = t();
      const beforeImg = document.getElementById("baBeforeImg");
      const afterImg = document.getElementById("baAfterImg");
      const stage = document.getElementById("baStage");
      if (stage && baInitialized && baBound) {
        stage.classList.remove("ba-switching");
        void stage.offsetWidth;
        stage.classList.add("ba-switching");
      }
      if (beforeImg) {
        beforeImg.src = `assets/compare/old-${item.page}.jpg`;
        beforeImg.alt = `Before: Pediatric Book Part 2 Page ${item.page}`;
      }
      if (afterImg) {
        afterImg.src = `assets/compare/new-${item.page}.jpg`;
        afterImg.alt = `After: MedMax Pediatric Book Part 2 Page ${item.page}`;
      }
      const titleEl = document.getElementById("baPageTitle");
      const descEl = document.getElementById("baPageDesc");
      if (titleEl) titleEl.textContent = `Pediatric Book — Part 2 · ${tr.baPageLabel(item.page)}`;
      if (descEl) descEl.textContent = state.lang === "ar" ? item.ar : item.en;

      document.querySelectorAll("#baPills .ba-pill").forEach((pill, i) => {
        const active = i === state.baIndex;
        pill.classList.toggle("active", active);
        pill.setAttribute("aria-selected", String(active));
        // Only auto-scroll the pill strip when the user interacts or when this section is actively visible
        if (active && !fromAuto && pill.scrollIntoView) {
          pill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        } else if (active && fromAuto && baInView) {
          const strip = document.getElementById("baPills");
          if (strip) {
            const target = pill.offsetLeft - strip.clientWidth / 2 + pill.clientWidth / 2;
            strip.scrollTo({ left: target, behavior: "smooth" });
          }
        }
      });
    }

    function initBeforeAfter() {
      const pillsEl = document.getElementById("baPills");
      const stage = document.getElementById("baStage");
      const range = document.getElementById("baRange");
      if (!pillsEl || !stage || !range) return;
      const tr = t();

      if (!baInitialized) {
        baInitialized = true;
        // Auto-play is explicitly enabled by default; user can pause anytime via button
        state.baPlaying = true;
      }

      pillsEl.innerHTML = BEFORE_AFTER_PAGES.map((item, idx) => `
        <button type="button" class="ba-pill ${idx === state.baIndex ? "active" : ""}"
          role="tab" aria-selected="${idx === state.baIndex}" data-ba-index="${idx}">
          ${escapeHtml(tr.baPageLabel(item.page))}
        </button>
      `).join("");

      pillsEl.querySelectorAll("[data-ba-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.baIndex = Number(btn.dataset.baIndex) || 0;
          updateBaPage(false);
          setBaSplit(100);
          if (state.baPlaying) startBaLoop(true);
          else syncBaControlsUI();
        });
      });

      updateBaPage(false);
      syncBaControlsUI();
      if (baBound) return;
      baBound = true;

      setBaSplit(100);
      preloadBaPage(state.baIndex + 1);

      const updateFromClientX = (clientX) => {
        const rect = stage.getBoundingClientRect();
        if (!rect.width) return;
        setBaSplit(((clientX - rect.left) / rect.width) * 100);
      };

      range.addEventListener("input", () => {
        pauseBaForManual();
        setBaSplit(range.value);
      });

      let dragging = false;
      range.addEventListener("pointerdown", (e) => {
        pauseBaForManual();
        if (e.pointerType === "mouse") {
          dragging = true;
          stage.classList.add("dragging");
          updateFromClientX(e.clientX);
        }
      });
      window.addEventListener("pointermove", (e) => {
        if (dragging) updateFromClientX(e.clientX);
      });
      window.addEventListener("pointerup", () => {
        if (dragging) {
          dragging = false;
          stage.classList.remove("dragging");
        }
      });

      document.getElementById("baPrevBtn").addEventListener("click", () => {
        state.baIndex = (state.baIndex - 1 + BEFORE_AFTER_PAGES.length) % BEFORE_AFTER_PAGES.length;
        updateBaPage(false);
        setBaSplit(100);
        if (state.baPlaying) startBaLoop(true);
      });
      document.getElementById("baNextBtn").addEventListener("click", () => {
        state.baIndex = (state.baIndex + 1) % BEFORE_AFTER_PAGES.length;
        updateBaPage(false);
        setBaSplit(100);
        if (state.baPlaying) startBaLoop(true);
      });

      // Play / Pause toggle button
      document.getElementById("baPlayBtn").addEventListener("click", () => {
        state.baPlaying = !state.baPlaying;
        if (state.baPlaying) {
          startBaLoop(true);
        } else {
          stopBaLoop();
          syncBaControlsUI();
        }
      });

      // Speed selector buttons (0.5x / 1x / 2x)
      document.querySelectorAll(".ba-speed-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const prevDur = getBaPhaseDuration(baPhase);
          const progress = prevDur > 0 ? Math.min(1, Math.max(0, (performance.now() - baPhaseStart) / prevDur)) : 0;
          state.baSpeed = Number(btn.dataset.baSpeed) || 1;
          syncBaControlsUI();
          if (state.baPlaying && baInView) startBaLoop(false, progress);
        });
      });

      // Run auto-play automatically whenever the section enters viewport
      if ("IntersectionObserver" in window) {
        const baIo = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            baInView = entry.isIntersecting;
            if (baInView && state.baPlaying) {
              startBaLoop(false);
            } else {
              stopBaLoop();
              syncBaControlsUI();
            }
          });
        }, { threshold: 0.25 });
        baIo.observe(stage);
      } else {
        baInView = true;
        if (state.baPlaying) startBaLoop(true);
      }

      // Pause auto-play when tab is hidden to save CPU/battery
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") {
          stopBaLoop();
        } else if (state.baPlaying && baInView) {
          startBaLoop(false);
        }
      });
    }

    /* =====================================================================
       BACK TO TOP CIRCULAR BUTTON WITH LIVE SCROLL PROGRESS RING
       ===================================================================== */
    function initBackToTop() {
      const btn = document.getElementById("backToTop");
      const ring = document.getElementById("bttProgress");
      if (!btn || !ring) return;
      const circumference = 2 * Math.PI * 22; // r=22 => ~138.23
      ring.style.strokeDasharray = String(circumference);

      const sync = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        ring.style.strokeDashoffset = String(circumference * (1 - pct));
        btn.classList.toggle("visible", window.scrollY > 360);
      };

      window.addEventListener("scroll", throttle(sync, 16), { passive: true });
      window.addEventListener("resize", throttle(sync, 16), { passive: true });
      btn.addEventListener("click", () => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      });
      sync();
    }

    function applyLanguage(lang) {
      state.lang = lang === "en" ? "en" : "ar";
      try { localStorage.setItem("medmax-lang", state.lang); } catch { }
      initBrand();
      updateThemeButtons();
      if (document.getElementById("productGrid")) {
        initCatalogFilters();
        renderCatalog();
        initPreviewGallery();
        initBeforeAfter();
        initUpcoming();
        initFaq();
      }
      syncShortlistUI();
      const btt = document.getElementById("backToTop");
      if (btt) {
        btt.setAttribute("aria-label", t().backToTopLabel);
        btt.setAttribute("title", t().backToTopLabel);
      }
      if (state.activeProductId) openProductModal(state.activeProductId);
    }

    /* Boot application */
    document.addEventListener("DOMContentLoaded", () => {
      window.scrollTo(0, 0);
      document.documentElement.setAttribute("data-theme", state.theme);
      initBrand();
      updateThemeButtons();

      // Only initialize catalog-dependent UI when the catalog shell exists
      if (document.getElementById("productGrid")) {
        initCatalogFilters();
        renderCatalog();
        initPreviewGallery();
        initBeforeAfter();

        // Defer non-critical below-fold initialization to idle time
        if ("requestIdleCallback" in window) {
          requestIdleCallback(() => {
            initComparisons();
            initUpcoming();
            initFaq();
            syncShortlistUI();
          }, { timeout: 2000 });
        } else {
          initComparisons();
          initUpcoming();
          initFaq();
          syncShortlistUI();
        }

        initInteractions();
        initBackToTop();

        // Bind shortlist FAB & modal controls
        const sf = document.getElementById("shortlistFab");
        if (sf) sf.addEventListener("click", openShortlistModal);
        const sc = document.getElementById("shortlistClose");
        if (sc) sc.addEventListener("click", closeShortlistModal);
        const sm = document.getElementById("shortlistModal");
        if (sm) sm.addEventListener("click", (e) => {
          if (e.target.id === "shortlistModal") closeShortlistModal();
        });
      }

      // Bind deep link hash listener
      window.addEventListener("hashchange", checkDeepLink);

      // Bind theme toggle buttons (header + mobile drawer)
      document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          applyTheme(state.theme === "dark" ? "light" : "dark");
        });
      });

      // Bind all language toggle buttons (header + mobile drawer)
      document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          applyLanguage(state.lang === "ar" ? "en" : "ar");
        });
      });

      initPageLoader();
      // Open book modal automatically if URL contains #book=<id>
      setTimeout(checkDeepLink, 80);

      // Final safety: always scroll to top once all resources are loaded
      window.addEventListener("load", () => {
        window.scrollTo(0, 0);
      }, { once: true });
    });
