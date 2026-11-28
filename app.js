/* LifeAdmin — app.js (split from lifeadmin.html) */
/* Source order 1 of 2: first inline <script> — templates (real steps, documents, official links) + UI layer 1. */


    "use strict";
    /* ============ Templates: real steps, real documents, real official links ============ */
    var VERIFY = "Verify on the official site — rules change.";
    var TEMPLATES = [
      {
        id: "address-five",
        title: "Change my address on five documents",
        blurb: "Moved house? Update Aadhaar, PAN, voter ID, passport and your bank — in the right order, with one proof of address.",
        keywords: ["address", "five", "5 documents", "moved", "shift", "change address", "update address"],
        steps: [
          { text: "Get one strong proof of your NEW address first — a recent electricity/water bill, rent agreement with landlord's ID, bank passbook with the new address, or a gas connection book. Every update below asks for this.", },
          { text: "Update Aadhaar first — most other offices accept the updated Aadhaar as address proof. Do it online on myAadhaar or at an Aadhaar Seva Kendra.", link: "https://myaadhaar.uidai.gov.in", linkLabel: "myaadhaar.uidai.gov.in" },
          { text: "Download the updated Aadhaar (e-Aadhaar PDF) once the change shows — you will upload this as proof for the steps below.", link: "https://myaadhaar.uidai.gov.in", linkLabel: "Download e-Aadhaar" },
          { text: "Update your PAN card address — apply for 'Change/Correction in PAN Data' on the Protean (NSDL) portal and upload the updated Aadhaar as proof.", link: "https://www.onlineservices.protean.com", linkLabel: "onlineservices.protean.com" },
          { text: "Update your Voter ID address — fill Form 8 (shifting of residence / correction) on the Election Commission's voter portal.", link: "https://voters.eci.gov.in", linkLabel: "voters.eci.gov.in" },
          { text: "Update your Passport address — apply for 'Re-issue of Passport' with change in address on Passport Seva, then attend the Passport Seva Kendra appointment with originals.", link: "https://www.passportindia.gov.in", linkLabel: "passportindia.gov.in" },
          { text: "Update your Bank account address — visit your home branch with the updated Aadhaar/PAN, or use your bank's app/net-banking KYC update option if it offers one. Ask for written confirmation.", },
          { text: "Keep every acknowledgement number and the updated documents together in one folder — you will need them the next time any office asks for address proof." }
        ],
        documents: ["Proof of new address (utility bill / rent agreement / bank passbook)", "Aadhaar card", "PAN card", "Voter ID card", "Passport", "Passport-size photos"]
      },
      {
        id: "aadhaar-address",
        title: "Change address on Aadhaar",
        blurb: "Update the address on your Aadhaar online via myAadhaar, or at a centre if online does not work.",
        keywords: ["aadhaar address", "aadhar", "uidai", "aadhaar update"],
        steps: [
          { text: "Keep a valid proof of address ready in your name (or a family member's, with their consent letter) — utility bill not older than the limit shown on the portal, rent agreement, bank statement, or passport.", },
          { text: "Log in on myAadhaar with your Aadhaar number and the OTP sent to your registered mobile number.", link: "https://myaadhaar.uidai.gov.in", linkLabel: "myaadhaar.uidai.gov.in" },
          { text: "Choose 'Address Update', enter the new address exactly as written on your proof, and upload a clear scan of the proof document.", },
          { text: "Pay the fee shown on the portal (if any) and save the Update Request Number (URN) — screenshot it and note it down.", },
          { text: "Track the status on myAadhaar using the URN. Address updates usually take some days; the portal shows the current expected time.", link: "https://myaadhaar.uidai.gov.in", linkLabel: "Check update status" },
          { text: "Once approved, download the updated e-Aadhaar PDF from myAadhaar and keep it — offices accept it as address proof.", }
        ],
        documents: ["Aadhaar card", "Proof of new address", "Mobile number registered with Aadhaar"]
      },
      {
        id: "aadhaar-name",
        title: "Correct name on Aadhaar",
        blurb: "Fix a spelling mistake or name change on Aadhaar with a supporting document.",
        keywords: ["name correction aadhaar", "aadhaar name", "correct name", "name change aadhaar", "spelling aadhaar"],
        steps: [
          { text: "Keep a document that shows your CORRECT name — PAN card, passport, voter ID, or a gazette notification if the name itself has legally changed.", },
          { text: "Log in on myAadhaar with Aadhaar number + OTP. Name correction may be offered online; if your case is not eligible online, the portal will direct you to a centre.", link: "https://myaadhaar.uidai.gov.in", linkLabel: "myaadhaar.uidai.gov.in" },
          { text: "If going in person: book or walk into an Aadhaar Seva Kendra / enrolment centre with the original supporting document and your Aadhaar.", },
          { text: "Fill the correction form carefully — the name must match the supporting document letter for letter, including spaces.", },
          { text: "Save the acknowledgement slip / Update Request Number (URN) and track status on myAadhaar.", link: "https://myaadhaar.uidai.gov.in", linkLabel: "Track status" },
          { text: "After approval, download the updated e-Aadhaar and check every letter of the name before using it anywhere." }
        ],
        documents: ["Aadhaar card", "Document with correct name (PAN / passport / voter ID)", "Gazette notification (only for legal name change)", "Mobile number registered with Aadhaar"]
      },
      {
        id: "income-certificate",
        title: "Get an income certificate",
        blurb: "Issued by your state government (Tehsil / e-District) — needed for scholarships, fee concessions and schemes.",
        keywords: ["income certificate", "income proof", "aay praman", "salary certificate"],
        steps: [
          { text: "Find your state's e-District / citizen services portal — income certificates are issued by your state, not the central government. The National Government Services Portal lists the service for every state.", link: "https://services.india.gov.in", linkLabel: "services.india.gov.in — find your state's service" },
          { text: "Register on your state portal and open the 'Income Certificate' service. Read its own document list — it differs slightly by state.", },
          { text: "Fill the form with the family's annual income from all sources, exactly as it appears in your salary slips / bank records.", },
          { text: "Upload the documents (see checklist) and submit. Save the application / acknowledgement number immediately.", },
          { text: "The application is verified by the local revenue office (Tehsil). You may get an SMS, or a visit/enquiry — respond with the same documents.", },
          { text: "Track status on the same portal with your acknowledgement number.", },
          { text: "Download the digitally signed certificate PDF when approved. Check the income figure and name spelling before using it — corrections mean re-applying." }
        ],
        documents: ["Aadhaar card", "Ration card", "Salary slips / employer income proof (or self-declaration for non-salaried)", "Bank statement or passbook", "Passport-size photo", "Previous income certificate (if renewing)"]
      },
      {
        id: "domicile-certificate",
        title: "Get a domicile / residence certificate",
        blurb: "Proves you are a resident of your state — needed for state quotas, scholarships and government jobs.",
        keywords: ["domicile", "residence certificate", "residential certificate", "niwas praman", "permanent resident"],
        steps: [
          { text: "Open your state's e-District / citizen services portal — domicile certificates are state-issued. Find your state's service from the national portal.", link: "https://services.india.gov.in", linkLabel: "services.india.gov.in — find your state's service" },
          { text: "Open the 'Domicile / Residence Certificate' service and read the eligibility rule — most states ask for a minimum number of years of residence.", },
          { text: "Fill the application with your permanent address and the period of residence. Keep details identical to your Aadhaar and voter ID.", },
          { text: "Upload residence proofs covering the required period (see checklist) and submit. Save the acknowledgement number.", },
          { text: "Local verification happens at the Tehsil / block office. Keep originals ready in case you are called.", },
          { text: "Track the application on the portal and download the signed certificate when it is issued.", }
        ],
        documents: ["Aadhaar card", "Voter ID card", "Ration card", "Proof of residence for the required years (utility bills / rent agreement / land or house papers)", "School certificate or birth certificate", "Passport-size photo"]
      },
      {
        id: "scholarship-nsp",
        title: "Apply for a scholarship (NSP)",
        blurb: "Central and many state scholarships run through the National Scholarship Portal — one application, institute + government verification.",
        keywords: ["scholarship", "nsp", "national scholarship", "scholarships.gov.in", "scholarship apply"],
        steps: [
          { text: "Before the deadline: check which schemes you are eligible for (class, income limit, category, state) on the National Scholarship Portal. Note the exact closing date — NSP deadlines are strict.", link: "https://scholarships.gov.in", linkLabel: "scholarships.gov.in" },
          { text: "Collect your documents first (see checklist). Most rejections happen because of a missing income certificate or a wrong bank account.", },
          { text: "Register as a fresh applicant on NSP with your Aadhaar-linked mobile number, and note your Application ID and password.", link: "https://scholarships.gov.in", linkLabel: "Register on NSP" },
          { text: "Fill the application: personal details, previous exam marks, course details, and bank account (the account must be in the student's own name for most schemes).", },
          { text: "Upload clear scans of every document in the size/format the portal asks for, then submit and download the final application PDF.", },
          { text: "Take the printed application + original documents to your institute (school/college) for verification — your application does not move forward until the institute verifies it.", },
          { text: "Track status on NSP (Application Status) and keep checking — if it is sent back for correction, fix and resubmit before the correction deadline.", link: "https://scholarships.gov.in", linkLabel: "Track application status" }
        ],
        documents: ["Aadhaar card", "Previous class marksheet", "Income certificate", "Caste / category certificate (if applicable)", "Bonafide certificate from institute", "Fee receipt", "Bank passbook (student's own account)", "Domicile certificate (for state schemes)"]
      },
      {
        id: "driving-licence-renewal",
        title: "Renew my driving licence",
        blurb: "Renew online through Sarathi Parivahan in most states — medical certificate needed above certain ages.",
        keywords: ["driving licence", "driving license", "licence renewal", "license renewal", "renew dl", "parivahan", "sarathi", "dl renew"],
        steps: [
          { text: "Check your licence expiry date. You can usually renew within the window shown on Sarathi (starting before expiry, with a grace period after — late renewal can attract a fee).", },
          { text: "Open Sarathi Parivahan, select your state, and choose 'Apply for DL Renewal' under Driving Licence services.", link: "https://sarathi.parivahan.gov.in", linkLabel: "sarathi.parivahan.gov.in" },
          { text: "Enter your DL number and date of birth, confirm your details, and note the application number generated.", },
          { text: "If you are above the age asked on the portal (commonly 40+), get a medical certificate in Form 1A from a registered medical practitioner before or during the application.", },
          { text: "Upload the required documents and photo/signature in the format asked, and pay the renewal fee online. Save the payment receipt.", },
          { text: "If the portal asks you to visit the RTO, book the slot it offers and carry originals. Many renewals complete fully online with the DL delivered by post.", },
          { text: "Track the application status on Sarathi and download/print the renewed DL details once approved.", link: "https://parivahan.gov.in", linkLabel: "parivahan.gov.in" }
        ],
        documents: ["Current driving licence", "Aadhaar card", "Passport-size photo & signature scan", "Medical certificate Form 1A (if age asked on portal)", "Address proof (if address also changing)"]
      },
      {
        id: "bank-account",
        title: "Open a bank account",
        blurb: "Savings account opening with Aadhaar + PAN — in a branch, or online with video KYC where the bank offers it.",
        keywords: ["bank account", "open account", "savings account", "jan dhan", "zero balance account"],
        steps: [
          { text: "Decide the bank and account type (regular savings, or zero-balance / Jan Dhan if you need no minimum balance). Compare charges on the bank's official site — especially minimum balance and debit card fees.", link: "https://pmjdy.gov.in", linkLabel: "pmjdy.gov.in" },
          { text: "Keep your KYC documents ready (see checklist). Your name should match across Aadhaar and PAN — fix mismatches first, they are the most common reason for rejection.", },
          { text: "Option A — Branch: visit with originals + photocopies, fill the account opening form, and complete in-person KYC.", },
          { text: "Option B — Online: apply on the bank's official website/app and complete video KYC with your Aadhaar and PAN handy, in a quiet, well-lit place.", },
          { text: "Deposit the initial amount if your account type needs one, and ask for the account number, IFSC and welcome kit details in writing.", },
          { text: "Collect/activate the debit card and set the PIN, register for net/mobile banking, and confirm your mobile number is linked for OTPs.", },
          { text: "Save the account details safely (never the PIN or OTP). Download the first statement to confirm everything is correct." }
        ],
        documents: ["Aadhaar card", "PAN card (or Form 60 if no PAN)", "Passport-size photos", "Address proof (Aadhaar usually covers this)", "Initial deposit amount (if required by account type)"]
      },
      {
        id: "birth-certificate",
        title: "Get a birth certificate",
        blurb: "Issued by the local Municipal Corporation / Panchayat where the birth was registered — late registration needs extra proof.",
        keywords: ["birth certificate", "janm praman", "birth registration"],
        steps: [
          { text: "Birth certificates are issued where the birth took place/was registered — the Municipal Corporation, Nagar Palika or Gram Panchayat of that place, not where you live now.", },
          { text: "If the birth was registered: apply for a copy on your state's civil registration / e-District portal, or at the local body office, with the registration details.", link: "https://services.india.gov.in", linkLabel: "services.india.gov.in — find your state's service" },
          { text: "If the birth was never registered (late registration): ask the local registrar what extra proof and order/permission your state requires — this route takes longer and may need an affidavit.", },
          { text: "Fill the application with names and dates exactly as they should appear — spelling here follows the child through school and passport records.", },
          { text: "Pay the small fee shown, save the receipt / acknowledgement number, and note the collection date given.", },
          { text: "Collect or download the certificate and check every field (name, date, place, parents' names) on the spot — corrections are easiest immediately." }
        ],
        documents: ["Hospital birth record / discharge slip (if available)", "Parents' Aadhaar cards", "Parents' marriage certificate (asked in some states)", "Affidavit (for late registration, where required)", "Address proof"]
      },
      {
        id: "pan-apply",
        title: "Apply for a PAN card",
        blurb: "Apply online via Protean (NSDL) or UTIITSL — e-PAN is fast if your Aadhaar details are correct.",
        keywords: ["pan card", "apply pan", "new pan", "pan apply", "permanent account number"],
        steps: [
          { text: "Make sure your Aadhaar shows your correct name and date of birth — the PAN application pulls these, and a mismatch stops it.", },
          { text: "Open the Protean (formerly NSDL e-Gov) PAN application and choose 'New PAN - Indian Citizen (Form 49A)'.", link: "https://www.onlineservices.protean.com", linkLabel: "onlineservices.protean.com" },
          { text: "Choose e-KYC / e-PAN using Aadhaar OTP if offered — no physical documents need to be sent for this route.", },
          { text: "Fill name, date of birth and details exactly as on Aadhaar. Pay the fee shown on the portal and save the acknowledgement number.", },
          { text: "Complete the Aadhaar OTP authentication when asked — the application is not submitted until this step finishes.", },
          { text: "Track status with the acknowledgement number on the same portal. e-PAN usually arrives by email; the physical card follows by post if you chose it.", link: "https://www.onlineservices.protean.com", linkLabel: "Track PAN status" }
        ],
        documents: ["Aadhaar card", "Mobile number linked to Aadhaar (for OTP)", "Date of birth proof (Aadhaar usually covers this)", "Passport-size photo (for physical submission route)"]
      },
      {
        id: "voter-register",
        title: "Register to vote / get a voter ID",
        blurb: "New voter registration (Form 6) on the Election Commission's portal — you must be 18+ and an Indian citizen.",
        keywords: ["voter", "vote", "voter id", "epic", "election card", "register to vote", "voter registration", "form 6"],
        steps: [
          { text: "Check eligibility: Indian citizen, 18 years or above on the qualifying date, and ordinarily resident at the address you register from.", },
          { text: "Open the Election Commission's voter portal and sign up with your mobile number.", link: "https://voters.eci.gov.in", linkLabel: "voters.eci.gov.in" },
          { text: "Choose 'New Voter Registration' (Form 6) and fill your details — name in English and your regional language, date of birth, and current address.", },
          { text: "Upload a passport-size photo, age proof and address proof in the sizes the portal asks for (see checklist).", },
          { text: "Submit and save the reference ID. A Booth Level Officer (BLO) may visit your address for verification — keep originals ready.", },
          { text: "Track your application status on the portal with the reference ID.", link: "https://voters.eci.gov.in", linkLabel: "Track application status" },
          { text: "Once approved, download your e-EPIC (digital voter ID) from the portal — the physical card is delivered separately.", }
        ],
        documents: ["Passport-size photo", "Age proof (birth certificate / Aadhaar / PAN / school certificate)", "Address proof (Aadhaar / utility bill / bank passbook)", "Aadhaar card"]
      },
      {
        id: "college-admission-docs",
        title: "Prepare documents for college admission",
        blurb: "The standard document set colleges ask for at admission — collect and scan everything before the counselling date.",
        keywords: ["college admission", "admission documents", "college documents", "university admission", "prepare documents admission"],
        steps: [
          { text: "Get the exact document list from YOUR college's admission notice — lists differ by university and course. This workflow covers the standard set most Indian colleges ask for.", },
          { text: "Collect your academic records: Class 10 marksheet + certificate, Class 12 marksheet + certificate, and the transfer / migration certificate from your last school or board.", },
          { text: "Get category/income documents ready if you will claim any quota or concession: caste certificate, income certificate, domicile certificate — these take days to issue, so start early (LifeAdmin has separate workflows for each).", },
          { text: "Keep identity documents ready: Aadhaar card, and ABC ID (Academic Bank of Credits) if your university asks for it — many now do at admission.", link: "https://www.abc.gov.in", linkLabel: "abc.gov.in" },
          { text: "Scan every document as a clean PDF and also keep clear photos on your phone. Name files clearly, e.g. 'Class12-Marksheet.pdf' — admission portals reject wrong-size or blurry uploads.", },
          { text: "Make 3–4 photocopy sets of everything and keep the originals in one folder. Never hand over originals without a receipt.", },
          { text: "On admission day: carry originals + photocopies + passport-size photos + the fee payment method your college specifies. Tick off each document in this checklist as the office verifies it." }
        ],
        documents: ["Class 10 marksheet & certificate", "Class 12 marksheet & certificate", "Transfer / migration certificate", "Aadhaar card", "Caste certificate (if applicable)", "Income certificate (if claiming concession)", "Domicile certificate (if applicable)", "Passport-size photos (keep 8–10)", "ABC ID (if your university asks)"]
      },
      {
        id: "passport-fresh",
        title: "Apply for a fresh passport",
        blurb: "Apply on Passport Seva, book the PSK appointment, and carry originals — police verification follows.",
        keywords: ["passport", "apply passport", "fresh passport", "new passport", "passport seva"],
        steps: [
          { text: "Register on Passport Seva and fill the fresh passport application form carefully — name and date of birth must match your documents exactly.", link: "https://www.passportindia.gov.in", linkLabel: "passportindia.gov.in" },
          { text: "Pay the fee shown for your application type (normal/tatkaal, 36/60 pages) and book an appointment at a Passport Seva Kendra (PSK) or Post Office PSK.", },
          { text: "Carry originals + self-attested photocopies of the documents in the checklist to the appointment. Reach on time with the application reference (ARN) printout/SMS.", },
          { text: "At the PSK your photo, fingerprints and documents are captured. Keep the file number / acknowledgement given to you.", },
          { text: "Police verification happens at your present (and sometimes permanent) address — keep ID and address proof ready and be reachable on your phone.", },
          { text: "Track application status on Passport Seva with your file number and date of birth.", link: "https://www.passportindia.gov.in", linkLabel: "Track application status" },
          { text: "The passport is dispatched by speed post — someone should be available at the address to receive it with ID." }
        ],
        documents: ["Aadhaar card", "Birth certificate or Class 10 certificate (date of birth proof)", "Address proof — present address (Aadhaar / utility bill / bank passbook)", "PAN card (helpful)", "Previous passport (only for re-issue)"]
      }
    ];

    var GENERIC_STEPS = [
      "Check what is needed — find the official website or office for this task and read its own requirements list.",
      "Collect the documents it asks for. If you are missing one, finish that document's process first.",
      "Apply on the official portal or at the office — fill the form slowly and double-check names and dates.",
      "Save the acknowledgement / application number the moment you get it — screenshot it and write it down.",
      "Track the status using that number on the official portal, and respond quickly if anything is asked from you.",
      "Download or collect the final result, and check every detail on it before you file it away."
    ];

    var MESSAGE_TEMPLATES = [
      {
        title: "Polite follow-up on a pending application",
        body: "Respected Sir/Madam,\n\nI am writing to request the status of my application for [service, e.g. Income Certificate], submitted on [date] at [office / portal name]. My acknowledgement number is [number].\n\nKindly let me know if any further document or step is required from my side. I would be grateful for an update at your convenience.\n\nThank you.\n[Your full name]\n[Phone number]\n[Address]"
      },
      {
        title: "Requesting a correction in an issued document",
        body: "Respected Sir/Madam,\n\nMy [document name, e.g. Aadhaar card / certificate] (number ending [last 4 digits]) shows my name as \"[wrong spelling]\", whereas the correct spelling is \"[correct spelling]\", as per the attached [supporting document].\n\nI request you to kindly correct the same. I have attached copies of both documents for verification and am ready to visit your office with the originals.\n\nThank you.\n[Your full name]\n[Phone number]"
      },
      {
        title: "Asking what documents are required (before visiting)",
        body: "Respected Sir/Madam,\n\nI wish to apply for [service] at your office. To avoid a repeat visit, could you please confirm:\n1. The full list of documents required\n2. Whether photocopies need to be self-attested\n3. The fee and accepted payment modes\n4. Office working hours for this service\n\nThank you for your guidance.\n[Your full name]\n[Phone number]"
      },
      {
        title: "Appointment / visit confirmation message",
        body: "Respected Sir/Madam,\n\nI have an appointment regarding [service] on [date] at [time], reference number [number]. I am carrying the following documents: [list documents].\n\nPlease confirm if anything additional is required from my side.\n\nThank you.\n[Your full name]\n[Phone number]"
      }
    ];

    var TRY_EXAMPLES = ["change my address on five documents", "apply for a scholarship", "renew my driving licence", "open a bank account", "get an income certificate", "prepare documents for college admission"];

    /* ============ Storage ============ */
    var LS_KEY = "lifeadmin.v1";
    var state = { tasks: [], vault: [], filter: "all", search: "", openTaskId: null };
    function load() {
      try {
        var raw = localStorage.getItem(LS_KEY);
        if (raw) { var p = JSON.parse(raw); if (p && Array.isArray(p.tasks)) state.tasks = p.tasks; if (p && Array.isArray(p.vault)) state.vault = p.vault; }
      } catch (e) { /* start fresh if storage is unreadable */ }
    }
    function save() {
      try { localStorage.setItem(LS_KEY, JSON.stringify({ tasks: state.tasks, vault: state.vault })); }
      catch (e) { toast("Storage is full — remove a large vault file attachment."); if (window.__laShowError) window.__laShowError("Could not save — this browser\u2019s storage is full. Remove a large vault file attachment, then try again."); }
    }
    function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

    /* ============ Date helpers (real dates) ============ */
    function todayStart() { var d = new Date(); d.setHours(0,0,0,0); return d; }
    function parseDate(s) { if (!s) return null; var p = s.split("-"); if (p.length !== 3) return null; return new Date(+p[0], +p[1]-1, +p[2]); }
    function daysLeft(s) { var d = parseDate(s); if (!d) return null; return Math.round((d - todayStart()) / 86400000); }
    function fmtDate(s) { var d = parseDate(s); if (!d) return ""; return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }
    function daysLabel(n) {
      if (n === null) return "";
      if (n < 0) return Math.abs(n) + (Math.abs(n) === 1 ? " day" : " days") + " overdue";
      if (n === 0) return "Due today";
      if (n === 1) return "Due tomorrow";
      return "Due in " + n + " days";
    }
    function addDays(iso, n) { var d = parseDate(iso) || new Date(); d.setDate(d.getDate() + n); return toISO(d); }
    function addMonths(iso, n) { var d = parseDate(iso) || new Date(); d.setMonth(d.getMonth() + n); return toISO(d); }
    function toISO(d) { var m = String(d.getMonth()+1).padStart(2,"0"), day = String(d.getDate()).padStart(2,"0"); return d.getFullYear() + "-" + m + "-" + day; }

    /* ============ Matching ============ */
    function scoreTemplate(tpl, text) {
      var t = text.toLowerCase(); var score = 0;
      tpl.keywords.forEach(function (kw) { if (t.indexOf(kw) !== -1) score += kw.split(" ").length * 2 + 1; });
      return score;
    }
    function matchTemplate(text) {
      var best = null, bestScore = 0;
      TEMPLATES.forEach(function (tpl) { var s = scoreTemplate(tpl, text); if (s > bestScore) { bestScore = s; best = tpl; } });
      return bestScore >= 2 ? best : null;
    }

    /* ============ Task creation ============ */
    function createTaskFromTemplate(tpl, customTitle) {
      return {
        id: uid(), title: customTitle || tpl.title, templateId: tpl.id, custom: false,
        steps: tpl.steps.map(function (s) { return { id: uid(), text: s.text, link: s.link || "", linkLabel: s.linkLabel || "", done: false, followUp: "" }; }),
        documents: tpl.documents.map(function (d) { return { id: uid(), name: d, have: false }; }),
        deadline: "", repeat: "none", person: "", notes: "", done: false, createdAt: Date.now()
      };
    }
    function createBlankTask(title) {
      return {
        id: uid(), title: title, templateId: "", custom: true,
        steps: GENERIC_STEPS.map(function (s) { return { id: uid(), text: s, link: "", linkLabel: "", done: false, followUp: "" }; }),
        documents: [], deadline: "", repeat: "none", person: "", notes: "", done: false, createdAt: Date.now()
      };
    }
    function progress(task) {
      if (!task.steps.length) return 0;
      var d = task.steps.filter(function (s) { return s.done; }).length;
      return Math.round(d / task.steps.length * 100);
    }

    /* ============ DOM refs ============ */
    var $ = function (id) { return document.getElementById(id); };
    var taskListEl = $("taskList"), taskEmptyEl = $("taskEmpty"), taskCountEl = $("taskCount");
    var upListEl = $("upList"), upEmptyEl = $("upEmpty");
    var vaultListEl = $("vaultList"), vaultEmptyEl = $("vaultEmpty");
    var sheetEl = $("sheet"), sheetInEl = $("sheetIn"), backdropEl = $("sheetBackdrop");
    var toastEl = $("toast"), toastTimer = null;
    function toast(msg) {
      toastEl.textContent = msg; toastEl.classList.add("show");
      clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2600);
    }
    function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

    /* ============ Render: templates ============ */
    function renderTemplates() {
      $("tplGrid").innerHTML = TEMPLATES.map(function (tpl) {
        return '<button class="tpl-card" type="button" data-tpl="' + tpl.id + '">' +
          "<h3>" + esc(tpl.title) + "</h3><p>" + esc(tpl.blurb) + "</p>" +
          '<div class="meta"><span><b>' + tpl.steps.length + "</b> steps</span><span><b>" + tpl.documents.length + "</b> documents</span><span>Official links included</span></div></button>";
      }).join("");
    }

    /* ============ Render: tasks ============ */
    function deadlinePill(task) {
      if (task.done) return '<span class="pill done">Completed</span>';
      if (!task.deadline) return "";
      var n = daysLeft(task.deadline);
      if (n < 0) return '<span class="pill overdue">' + daysLabel(n) + "</span>";
      if (n <= 7) return '<span class="pill soon">' + daysLabel(n) + "</span>";
      return '<span class="pill ok">' + daysLabel(n) + "</span>";
    }
    function taskVisible(task) {
      if (state.search) {
        var q = state.search.toLowerCase();
        var hay = (task.title + " " + (task.person || "") + " " + (task.notes || "")).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      if (state.filter === "done") return task.done;
      if (state.filter === "due") { if (task.done || !task.deadline) return false; var n = daysLeft(task.deadline); return n >= 0 && n <= 7; }
      if (state.filter === "overdue") { if (task.done || !task.deadline) return false; return daysLeft(task.deadline) < 0; }
      return true;
    }
    function renderTasks() {
      var visible = state.tasks.filter(taskVisible);
      var active = state.tasks.filter(function (t) { return !t.done; }).length;
      taskCountEl.textContent = state.tasks.length ? active + " in progress · " + (state.tasks.length - active) + " done" : "";
      taskEmptyEl.style.display = state.tasks.length ? "none" : "block";
      taskListEl.innerHTML = visible.map(function (task) {
        var pct = progress(task);
        var meta = [];
        if (task.deadline) meta.push("Deadline: " + fmtDate(task.deadline));
        if (task.person) meta.push("For: " + esc(task.person));
        if (task.repeat && task.repeat !== "none") meta.push("Repeats " + task.repeat);
        if (task.custom) meta.push("Your own workflow");
        return '<article class="task-card' + (task.done ? " done" : "") + '">' +
          '<div class="task-top"><h3><span class="' + (task.done ? "strikethrough" : "") + '">' + esc(task.title) + "</span></h3>" + deadlinePill(task) + "</div>" +
          (meta.length ? '<div class="task-meta">' + meta.map(function (m) { return "<span>" + m + "</span>"; }).join("") + "</div>" : "") +
          '<div class="progress"><div style="width:' + pct + '%"></div></div>' +
          '<div class="progress-row"><span>' + task.steps.filter(function (s) { return s.done; }).length + " of " + task.steps.length + ' steps done</span><span><b>' + pct + "%</b></span></div>" +
          '<div class="task-actions">' +
            '<button class="btn small primary" type="button" data-open="' + task.id + '">' + (task.done ? "View plan" : "Open plan") + "</button>" +
            (task.done ? "" : '<button class="btn small" type="button" data-complete="' + task.id + '">Mark complete</button>') +
            '<button class="btn small" type="button" data-copy="' + task.id + '">Copy plan</button>' +
            '<button class="btn small danger" type="button" data-del="' + task.id + '">Delete</button>' +
          "</div></article>";
      }).join("");
      if (state.tasks.length && !visible.length) {
        taskListEl.innerHTML = '<div class="empty"><b>Nothing matches</b>Try a different search or filter.</div>';
      }
    }

    /* ============ Render: upcoming ============ */
    function renderUpcoming() {
      var items = [];
      state.tasks.forEach(function (task) {
        if (!task.done && task.deadline) {
          var n = daysLeft(task.deadline);
          items.push({ days: n, when: daysLabel(n), what: task.title, sub: "Task deadline · " + fmtDate(task.deadline), taskId: task.id, kind: n < 0 ? "red" : (n <= 7 ? "amber" : "green") });
        }
        task.steps.forEach(function (s) {
          if (!s.done && s.followUp) {
            var fn = daysLeft(s.followUp);
            items.push({ days: fn, when: daysLabel(fn).replace("Due", "Follow up"), what: s.text.length > 90 ? s.text.slice(0, 90) + "…" : s.text, sub: "Follow-up · " + task.title + " · " + fmtDate(s.followUp), taskId: task.id, kind: fn < 0 ? "red" : (fn <= 3 ? "amber" : "green") });
          }
        });
      });
      state.vault.forEach(function (doc) {
        if (doc.expiry) {
          var n = daysLeft(doc.expiry);
          if (n <= 60) items.push({ days: n, when: n < 0 ? "Expired " + Math.abs(n) + "d ago" : daysLabel(n).replace("Due", "Expires"), what: doc.name, sub: "Document expiry · " + fmtDate(doc.expiry), taskId: "", kind: n < 0 ? "red" : (n <= 30 ? "amber" : "green") });
        }
      });
      items.sort(function (a, b) { return a.days - b.days; });
      upEmptyEl.style.display = items.length ? "none" : "block";
      upListEl.innerHTML = items.map(function (it) {
        return '<button class="up-item" type="button" ' + (it.taskId ? 'data-open="' + it.taskId + '"' : 'data-godocs="1"') + '><span class="dot ' + it.kind + '"></span><span class="what">' + esc(it.what) + "<small>" + esc(it.sub) + '</small></span><span class="when">' + esc(it.when) + "</span></button>";
      }).join("");
    }

    /* ============ Render: vault ============ */
    function renderVault() {
      vaultEmptyEl.style.display = state.vault.length ? "none" : "block";
      vaultListEl.innerHTML = state.vault.map(function (doc) {
        var alert = "";
        if (doc.expiry) {
          var n = daysLeft(doc.expiry);
          if (n < 0) alert = '<span class="pill overdue">Expired ' + fmtDate(doc.expiry) + "</span>";
          else if (n <= 30) alert = '<span class="pill soon">' + (n === 0 ? "Expires today" : n === 1 ? "Expires tomorrow" : "Expires in " + n + " days") + " · " + fmtDate(doc.expiry) + "</span>";
          else alert = '<span class="pill ok">Expires ' + fmtDate(doc.expiry) + "</span>";
        }
        return '<div class="vault-card"><div class="task-top"><h3>' + esc(doc.name) + "</h3>" + alert + "</div>" +
          (doc.note ? "<p>" + esc(doc.note) + "</p>" : "") +
          '<div class="task-actions">' +
            (doc.fileData ? '<button class="btn small" type="button" data-viewfile="' + doc.id + '">View attached copy</button>' : "") +
            '<button class="btn small danger" type="button" data-vaultdel="' + doc.id + '">Remove</button>' +
          "</div></div>";
      }).join("");
    }

    /* ============ Render: messages ============ */
    function renderMessages() {
      $("msgList").innerHTML = MESSAGE_TEMPLATES.map(function (m, i) {
        return '<div class="msg-card"><h3>' + esc(m.title) + "</h3><pre>" + esc(m.body) + '</pre>' +
          '<button class="btn small" type="button" data-msg="' + i + '">Copy message</button></div>';
      }).join("");
    }

    function renderAll() { renderTasks(); renderUpcoming(); renderVault(); if (window.__laRenderExtra) window.__laRenderExtra(); }

    /* ============ Plan as text (copy / download / print) ============ */
    function planText(task) {
      var lines = [];
      lines.push("LifeAdmin plan — " + task.title);
      if (task.deadline) lines.push("Deadline: " + fmtDate(task.deadline) + " (" + daysLabel(daysLeft(task.deadline)) + ")");
      if (task.person) lines.push("For: " + task.person);
      lines.push("Progress: " + progress(task) + "% (" + task.steps.filter(function (s) { return s.done; }).length + "/" + task.steps.length + " steps)");
      lines.push(""); lines.push("STEPS:");
      task.steps.forEach(function (s, i) {
        lines.push((s.done ? "[x] " : "[ ] ") + (i + 1) + ". " + s.text);
        if (s.link) lines.push("    Link: " + s.link);
        if (s.followUp) lines.push("    Follow up on: " + fmtDate(s.followUp));
      });
      if (task.documents.length) {
        lines.push(""); lines.push("DOCUMENTS:");
        task.documents.forEach(function (d) { lines.push((d.have ? "[x] " : "[ ] ") + d.name); });
      }
      if (task.notes) { lines.push(""); lines.push("NOTES:"); lines.push(task.notes); }
      lines.push(""); lines.push("Verify on the official site — rules change.");
      return lines.join("\n");
    }
    function copyText(text, okMsg) {
      function done() { toast(okMsg); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
      } else { fallbackCopy(text); done(); }
    }
    function fallbackCopy(text) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
    }
    function downloadPlan(task) {
      var html = "<!doctype html><html><head><meta charset='utf-8'><title>" + esc(task.title) + " — LifeAdmin plan</title>" +
        "<style>body{font-family:Georgia,serif;max-width:640px;margin:40px auto;padding:0 20px;line-height:1.6;color:#111}h1{font-size:24px}li{margin:6px 0}.done{text-decoration:line-through;color:#666}small{color:#555}</style></head><body>" +
        "<h1>" + esc(task.title) + "</h1>" +
        (task.deadline ? "<p><small>Deadline: " + fmtDate(task.deadline) + "</small></p>" : "") +
        "<h2>Steps</h2><ol>" + task.steps.map(function (s) { return '<li class="' + (s.done ? "done" : "") + '">' + esc(s.text) + (s.link ? ' — <a href="' + esc(s.link) + '">' + esc(s.link) + "</a>" : "") + "</li>"; }).join("") + "</ol>" +
        (task.documents.length ? "<h2>Documents</h2><ul>" + task.documents.map(function (d) { return "<li>" + (d.have ? "☑ " : "☐ ") + esc(d.name) + "</li>"; }).join("") + "</ul>" : "") +
        (task.notes ? "<h2>Notes</h2><p>" + esc(task.notes) + "</p>" : "") +
        "<p><small>Verify on the official site — rules change. · Made with LifeAdmin</small></p></body></html>";
      var blob = new Blob([html], { type: "text/html" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = task.title.replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-").toLowerCase() + "-plan.html";
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
      toast("Plan downloaded — open it and print / Save as PDF from your browser.");
    }

    /* ============ Task detail sheet ============ */
    function findTask(id) { return state.tasks.filter(function (t) { return t.id === id; })[0]; }
    function openTask(id) {
      var task = findTask(id); if (!task) return;
      state.openTaskId = id;
      var pct = progress(task);
      var stepsHtml = task.steps.map(function (s, idx) {
        var fLabel = "";
        if (s.followUp) { var n = daysLeft(s.followUp); fLabel = '<span class="follow-pill ' + (n < 0 ? "overdue" : n <= 3 ? "soon" : "ok") + '">' + daysLabel(n).replace("Due", "Follow up") + " · " + fmtDate(s.followUp) + "</span>"; }
        return '<div class="step' + (s.done ? " done-step" : "") + '">' +
          '<div class="step-main"><label><input type="checkbox" data-step="' + s.id + '" aria-label="Step ' + (idx + 1) + ' done"' + (s.done ? " checked" : "") + ' /><span class="step-text">' + esc(s.text) +
          (s.link ? '<br /><a class="step-link" href="' + esc(s.link) + '" target="_blank" rel="noopener noreferrer">' + esc(s.linkLabel || s.link) + " ↗</a>" : "") +
          "</span></label>" +
          '<button class="mini-btn" type="button" data-delstep="' + s.id + '" aria-label="Delete step">✕</button></div>' +
          '<div class="step-tools"><label for="fu-' + s.id + '">Follow up on</label><input type="date" id="fu-' + s.id + '" data-followup="' + s.id + '" aria-label="Follow-up date for step ' + (idx + 1) + '" value="' + esc(s.followUp || "") + '" />' + fLabel + "</div>" +
        "</div>";
      }).join("");
      var docsHtml = task.documents.length ? task.documents.map(function (d) {
        return '<div class="doc-row"><label><input type="checkbox" data-doc="' + d.id + '" aria-label="I have: ' + esc(d.name) + '"' + (d.have ? " checked" : "") + " /><span>" + esc(d.name) + '</span></label><button class="mini-btn" type="button" data-deldoc="' + d.id + '" aria-label="Remove document">✕</button></div>';
      }).join("") : '<p style="color:var(--ink-2); font-size:14.5px; margin:4px 0;">No documents listed yet — add what this task needs below.</p>';

      sheetInEl.innerHTML =
        '<div class="sheet-head"><button class="btn small" type="button" id="sheetClose">← Back</button><h2 id="sheetTitle">' + esc(task.title) + "</h2></div>" +
        (task.custom
          ? '<div class="verify-note"><b>This is your own workflow.</b> LifeAdmin did not find a ready-made verified workflow for this exact task, so it has not invented one. The steps below are a general structure that fits most official tasks — edit them, delete what does not apply, and add your own steps.</div>'
          : '<div class="verify-note">Steps follow the official process. <b>' + VERIFY + '</b> Fees and timelines shown on the official portal are the final word.</div>') +
        '<div class="progress"><div style="width:' + pct + '%"></div></div>' +
        '<div class="progress-row"><span>' + task.steps.filter(function (s) { return s.done; }).length + " of " + task.steps.length + ' steps done</span><span><b>' + pct + "%</b></span></div>" +

        '<h3 class="sub">Steps</h3><div id="sheetSteps">' + stepsHtml + "</div>" +
        '<form class="add-row" id="addStepForm"><input type="text" id="newStepText" placeholder="Add your own step…" aria-label="Add your own step" /><button class="btn" type="submit">Add step</button></form>' +

        '<h3 class="sub">Document checklist</h3><div id="sheetDocs">' + docsHtml + "</div>" +
        '<form class="add-row" id="addDocForm"><input type="text" id="newDocText" placeholder="Add a document you need…" aria-label="Add a document" /><button class="btn" type="submit">Add</button></form>' +

        '<h3 class="sub">Plan details</h3>' +
        '<div class="grid-2">' +
          '<div class="field"><label for="fDeadline">Deadline</label><input type="date" id="fDeadline" value="' + esc(task.deadline || "") + '" /></div>' +
          '<div class="field"><label for="fRepeat">Repeats</label><select id="fRepeat">' +
            '<option value="none"' + (task.repeat === "none" ? " selected" : "") + '>Does not repeat</option>' +
            '<option value="weekly"' + (task.repeat === "weekly" ? " selected" : "") + '>Weekly</option>' +
            '<option value="monthly"' + (task.repeat === "monthly" ? " selected" : "") + '>Monthly</option></select></div>' +
        "</div>" +
        '<div class="field"><label for="fPerson">Who is this for? (family member name — stays on this device)</label><input type="text" id="fPerson" placeholder="e.g. Self, Mother, Father…" value="' + esc(task.person || "") + '" /></div>' +
        '<div class="field"><label for="fNotes">Notes</label><textarea id="fNotes" placeholder="Acknowledgement numbers, office visited, officer name, anything to remember…">' + esc(task.notes || "") + "</textarea></div>" +

        '<h3 class="sub">Share this plan</h3>' +
        '<div class="task-actions">' +
          '<button class="btn" type="button" id="sheetCopy">Copy plan as text</button>' +
          '<button class="btn" type="button" id="sheetDownload">Download printable plan (open it to print / save as PDF)</button>' +
        "</div>" +
        '<h3 class="sub">Finish</h3>' +
        '<div class="task-actions">' +
          (task.done ? '<button class="btn" type="button" id="sheetReopen">Reopen task</button>' : '<button class="btn primary" type="button" id="sheetComplete">Mark task complete</button>') +
          '<button class="btn danger" type="button" id="sheetDelete">Delete task</button>' +
        "</div>";

      sheetEl.classList.add("open"); backdropEl.classList.add("open");
      sheetEl.scrollTop = 0;
      wireSheet(task);
    }
    function closeSheet() { sheetEl.classList.remove("open"); backdropEl.classList.remove("open"); state.openTaskId = null; }
    function refreshSheet() { if (state.openTaskId) openTask(state.openTaskId); }

    function completeTask(task, silent) {
      task.done = true;
      if (task.repeat === "weekly" || task.repeat === "monthly") {
        var next = JSON.parse(JSON.stringify(task));
        next.id = uid(); next.done = false; next.createdAt = Date.now();
        next.steps.forEach(function (s) { s.id = uid(); s.done = false; s.followUp = ""; });
        next.documents.forEach(function (d) { d.id = uid(); });
        if (next.deadline) next.deadline = task.repeat === "weekly" ? addDays(next.deadline, 7) : addMonths(next.deadline, 1);
        state.tasks.unshift(next);
        if (!silent) toast("Done — next " + task.repeat + " occurrence added to My Tasks.");
      } else if (!silent) { toast("Task marked complete. Well done."); }
      if (window.__laAddHistory) window.__laAddHistory("task_completed", task.title, "Marked complete · " + progress(task) + "% of steps done", task.id);
      save(); renderAll();
    }

    function wireSheet(task) {
      $("sheetClose").addEventListener("click", closeSheet);
      sheetInEl.querySelectorAll("[data-step]").forEach(function (cb) {
        cb.addEventListener("change", function () {
          var s = task.steps.filter(function (x) { return x.id === cb.getAttribute("data-step"); })[0];
          if (s) { s.done = cb.checked; save(); renderAll(); refreshSheetSoft(task); }
        });
      });
      sheetInEl.querySelectorAll("[data-followup]").forEach(function (inp) {
        inp.addEventListener("change", function () {
          var s = task.steps.filter(function (x) { return x.id === inp.getAttribute("data-followup"); })[0];
          if (s) { s.followUp = inp.value; save(); renderAll(); refreshSheet(); }
        });
      });
      sheetInEl.querySelectorAll("[data-delstep]").forEach(function (b) {
        b.addEventListener("click", function () {
          task.steps = task.steps.filter(function (x) { return x.id !== b.getAttribute("data-delstep"); });
          save(); renderAll(); refreshSheet();
        });
      });
      sheetInEl.querySelectorAll("[data-doc]").forEach(function (cb) {
        cb.addEventListener("change", function () {
          var d = task.documents.filter(function (x) { return x.id === cb.getAttribute("data-doc"); })[0];
          if (d) { d.have = cb.checked; save(); }
        });
      });
      sheetInEl.querySelectorAll("[data-deldoc]").forEach(function (b) {
        b.addEventListener("click", function () {
          task.documents = task.documents.filter(function (x) { return x.id !== b.getAttribute("data-deldoc"); });
          save(); refreshSheet();
        });
      });
      $("addStepForm").addEventListener("submit", function (e) {
        e.preventDefault();
        var v = $("newStepText").value.trim(); if (!v) return;
        task.steps.push({ id: uid(), text: v, link: "", linkLabel: "", done: false, followUp: "" });
        save(); renderAll(); refreshSheet();
      });
      $("addDocForm").addEventListener("submit", function (e) {
        e.preventDefault();
        var v = $("newDocText").value.trim(); if (!v) return;
        task.documents.push({ id: uid(), name: v, have: false });
        save(); refreshSheet();
      });
      $("fDeadline").addEventListener("change", function () { task.deadline = this.value; save(); renderAll(); toast(this.value ? "Deadline set — " + daysLabel(daysLeft(this.value)) : "Deadline cleared"); });
      $("fRepeat").addEventListener("change", function () { task.repeat = this.value; save(); renderAll(); });
      $("fPerson").addEventListener("change", function () { task.person = this.value.trim(); save(); renderAll(); });
      $("fNotes").addEventListener("change", function () { task.notes = this.value; save(); });
      $("sheetCopy").addEventListener("click", function () { copyText(planText(task), "Plan copied — paste it anywhere."); });
      $("sheetDownload").addEventListener("click", function () { downloadPlan(task); });
      var comp = $("sheetComplete"), reop = $("sheetReopen");
      if (comp) comp.addEventListener("click", function () { completeTask(task); closeSheet(); });
      if (reop) reop.addEventListener("click", function () { task.done = false; save(); renderAll(); refreshSheet(); });
      $("sheetDelete").addEventListener("click", function () {
        state.tasks = state.tasks.filter(function (t) { return t.id !== task.id; });
        if (window.__laAddHistory) window.__laAddHistory("task_deleted", task.title, "Plan deleted", "");
        save(); renderAll(); closeSheet(); toast("Task deleted.");
      });
    }
    /* Update progress bar inside sheet without full re-render (keeps checkbox focus smooth) */
    function refreshSheetSoft(task) {
      var pct = progress(task);
      var bar = sheetInEl.querySelector(".progress > div");
      if (bar) bar.style.width = pct + "%";
      var row = sheetInEl.querySelector(".progress-row");
      if (row) row.innerHTML = "<span>" + task.steps.filter(function (s) { return s.done; }).length + " of " + task.steps.length + " steps done</span><span><b>" + pct + "%</b></span>";
      sheetInEl.querySelectorAll("[data-step]").forEach(function (cb) {
        var s = task.steps.filter(function (x) { return x.id === cb.getAttribute("data-step"); })[0];
        var wrap = cb.closest(".step");
        if (wrap && s) wrap.classList.toggle("done-step", s.done);
      });
    }

    /* ============ Events ============ */
    var __laBusy = false, __laGo = false;
    $("composerForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var text = $("taskInput").value.trim();
      if (!text) { if (window.__laShowError) window.__laShowError("Type your task first — in your own words, e.g. \u201crenew my driving licence\u201d."); else toast("Type your task first — in your own words."); return; }
      if (!__laGo) {
        if (__laBusy) return;
        __laBusy = true;
        if (window.__laShowProcessing) window.__laShowProcessing(true);
        setTimeout(function () { __laGo = true; if (window.__laShowProcessing) window.__laShowProcessing(false); $("composerForm").dispatchEvent(new Event("submit", { cancelable: true })); }, 450);
        return;
      }
      __laGo = false; __laBusy = false;
      var tpl = matchTemplate(text);
      var note = $("matchNote");
      var task;
      if (tpl) {
        task = createTaskFromTemplate(tpl, text.length <= 70 && scoreTemplate(tpl, text) >= 4 ? text : tpl.title);
        if (task.title === tpl.title && text.toLowerCase() !== tpl.title.toLowerCase()) task.title = tpl.title;
        note.className = "match-note show good";
        note.textContent = "Matched a verified workflow: “" + tpl.title + "” — with official links and the document list. Your plan is open below.";
      } else {
        task = createBlankTask(text);
        note.className = "match-note show plain";
        note.textContent = "No ready-made verified workflow exists for this exact task, so LifeAdmin has not invented one. Your plan starts with the general structure that fits most official tasks — edit the steps to make them yours.";
      }
      state.tasks.unshift(task); save(); renderAll();
      if (window.__laAddHistory) window.__laAddHistory("task_created", task.title, tpl ? "Plan created from a verified workflow" : "Plan created with a general structure", task.id);
      $("taskInput").value = "";
      openTask(task.id);
    });

    $("tryChips").innerHTML = TRY_EXAMPLES.map(function (x) { return '<button type="button" data-try="' + esc(x) + '">' + esc(x) + "</button>"; }).join("");
    $("tryChips").addEventListener("click", function (e) {
      var b = e.target.closest("[data-try]"); if (!b) return;
      $("taskInput").value = b.getAttribute("data-try");
      $("composerForm").dispatchEvent(new Event("submit", { cancelable: true }));
    });

    $("tplGrid").addEventListener("click", function (e) {
      var b = e.target.closest("[data-tpl]"); if (!b) return;
      var tpl = TEMPLATES.filter(function (t) { return t.id === b.getAttribute("data-tpl"); })[0];
      if (!tpl) return;
      var task = createTaskFromTemplate(tpl);
      state.tasks.unshift(task); save(); renderAll();
      if (window.__laAddHistory) window.__laAddHistory("task_created", task.title, "Plan created from a verified workflow", task.id);
      openTask(task.id);
      toast("Workflow added to My Tasks.");
    });

    document.addEventListener("click", function (e) {
      var open = e.target.closest("[data-open]");
      if (open) { openTask(open.getAttribute("data-open")); return; }
      var comp = e.target.closest("[data-complete]");
      if (comp) { var t = findTask(comp.getAttribute("data-complete")); if (t) completeTask(t); return; }
      var cp = e.target.closest("[data-copy]");
      if (cp) { var t2 = findTask(cp.getAttribute("data-copy")); if (t2) { copyText(planText(t2), "Plan copied — paste it anywhere."); if (window.__laAddHistory) window.__laAddHistory("plan_copied", t2.title, "Plan copied as text", t2.id); } return; }
      var del = e.target.closest("[data-del]");
      if (del) {
        var t3 = findTask(del.getAttribute("data-del"));
        state.tasks = state.tasks.filter(function (t) { return t.id !== del.getAttribute("data-del"); });
        save(); renderAll(); toast(t3 ? "Deleted “" + t3.title + "”." : "Task deleted.");
        return;
      }
      var vd = e.target.closest("[data-vaultdel]");
      if (vd) { state.vault = state.vault.filter(function (d) { return d.id !== vd.getAttribute("data-vaultdel"); }); save(); renderAll(); toast("Removed from vault."); return; }
      var vf = e.target.closest("[data-viewfile]");
      if (vf) {
        var doc = state.vault.filter(function (d) { return d.id === vf.getAttribute("data-viewfile"); })[0];
        if (doc && doc.fileData) { var w = window.open(""); if (w) { var isPdf = doc.fileData.indexOf("data:application/pdf") === 0; var media = isPdf ? '<embed src="' + doc.fileData + '" type="application/pdf" style="width:100%;height:100vh;border:0" />' : '<img src="' + doc.fileData + '" style="max-width:100%" alt="' + esc(doc.name) + '" />'; w.document.write('<title>' + esc(doc.name) + "</title>" + media); w.document.close(); } else { toast("Popup blocked — allow popups to view the file."); } }
        return;
      }
      var msg = e.target.closest("[data-msg]");
      if (msg) { copyText(MESSAGE_TEMPLATES[+msg.getAttribute("data-msg")].body, "Message copied — fill the [brackets] and send."); return; }
    });

    document.querySelectorAll("[data-filter]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.filter = chip.getAttribute("data-filter");
        document.querySelectorAll("[data-filter]").forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
        renderTasks();
      });
    });
    $("searchInput").addEventListener("input", function () { state.search = this.value; renderTasks(); });

    $("vaultForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("vaultName").value.trim(); if (!name) return;
      var doc = { id: uid(), name: name, expiry: $("vaultExpiry").value || "", note: $("vaultNote").value.trim(), fileData: "" };
      var file = $("vaultFile").files[0];
      function finish() { state.vault.unshift(doc); save(); renderAll(); if (window.__laAddHistory) window.__laAddHistory("doc_added", name, "Added to your Document Vault", ""); $("vaultForm").reset(); toast("“" + name + "” added to your vault."); }
      if (file) {
        if (file.size > 1500000) { toast("That file is over ~1.5 MB — add the document without the file, or use a smaller scan."); if (window.__laShowError) window.__laShowError("That file is over ~1.5 MB. Add the document without the file, or use a smaller scan."); return; }
        var reader = new FileReader();
        reader.onload = function () { doc.fileData = String(reader.result); finish(); };
        reader.onerror = function () { toast("Could not read that file — the document was added without it."); finish(); };
        reader.readAsDataURL(file);
      } else finish();
    });

    backdropEl.addEventListener("click", closeSheet);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });

    /* Theme toggle — mode is light / dark / system, stored in lifeadmin.prefs.v1 */
    var themeBtn = $("themeBtn");
    function currentTheme() {
      var attr = document.documentElement.getAttribute("data-theme");
      if (attr) return attr;
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    function readPrefsRaw() { try { return JSON.parse(localStorage.getItem("lifeadmin.prefs.v1") || "null") || {}; } catch (e) { return {}; } }
    function writePrefsRaw(p) { try { localStorage.setItem("lifeadmin.prefs.v1", JSON.stringify(p)); } catch (e) {} }
    window.__laSetThemeMode = function (mode) {
      var p = readPrefsRaw(); p.themeMode = mode; writePrefsRaw(p);
      if (mode === "system") document.documentElement.removeAttribute("data-theme");
      else document.documentElement.setAttribute("data-theme", mode);
      try { localStorage.setItem("lifeadmin.theme", mode === "system" ? currentTheme() : mode); } catch (e) {}
      if (window.__laSetThemeUI) window.__laSetThemeUI(currentTheme());
    };
    (function initTheme() {
      var p = readPrefsRaw();
      if (p.themeMode === "system") { document.documentElement.removeAttribute("data-theme"); }
      else if (p.themeMode === "light" || p.themeMode === "dark") { document.documentElement.setAttribute("data-theme", p.themeMode); }
      else { try { var savedTheme = localStorage.getItem("lifeadmin.theme"); if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme); } catch (e) {} }
    })();
    if (window.__laSetThemeUI) window.__laSetThemeUI(currentTheme()); else themeBtn.textContent = currentTheme() === "dark" ? "Light" : "Dark";
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      if (window.__laSetThemeMode) window.__laSetThemeMode(next);
      else { document.documentElement.setAttribute("data-theme", next); try { localStorage.setItem("lifeadmin.theme", next); } catch (e) {} }
      if (window.__laSetThemeUI) window.__laSetThemeUI(next); else themeBtn.textContent = next === "dark" ? "Light" : "Dark";
    });

    /* ============ Init ============ */
    load();
    renderTemplates();
    renderMessages();
    renderAll();
    

/* Source order 2 of 2: second inline <script> — UI layer 2 (views, calendar, saved, help, banners). */

/* ============ LifeAdmin UI layer 2: views, calendar, saved, help, banners ============ */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var ICON_ALERT = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>';
  var ICON_CHECK = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var ICON_SUN = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  var ICON_MOON = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- Banners: error / warning / success ---------- */
  var bannerTimer = null;
  function showBanner(kind, title, body, actionLabel, actionFn) {
    var host = $("pageBanner"); if (!host) return;
    var icon = kind === "error" ? ICON_ALERT : kind === "success" ? ICON_CHECK : ICON_ALERT;
    host.innerHTML = '<div class="banner ' + kind + ' show" role="' + (kind === "error" ? "alert" : "status") + '">' + icon +
      '<div class="banner-body"><b>' + esc(title) + "</b>" + (body ? "<span>" + esc(body) + "</span>" : "") + "</div>" +
      '<div class="banner-actions">' +
      (actionLabel ? '<button class="btn small" type="button" id="bannerAction">' + esc(actionLabel) + "</button>" : "") +
      '<button class="mini-btn" type="button" id="bannerClose" aria-label="Dismiss">Dismiss</button></div></div>';
    var close = $("bannerClose"); if (close) close.addEventListener("click", function () { host.innerHTML = ""; });
    var act = $("bannerAction");
    if (act && actionFn) act.addEventListener("click", function () { host.innerHTML = ""; actionFn(); });
    clearTimeout(bannerTimer);
    if (kind === "success") bannerTimer = setTimeout(function () { host.innerHTML = ""; }, 5000);
  }
  window.__laShowError = function (msg) { showBanner("error", "Something needs your attention", msg); };
  window.__laShowSuccess = function (msg) { showBanner("success", "Done", msg); };

  /* ---------- Processing / skeleton ---------- */
  window.__laShowProcessing = function (on) {
    var note = $("processingNote"); if (note) note.classList.toggle("show", !!on);
    var btn = $("composerBtn"); if (btn) btn.disabled = !!on;
    var list = $("taskList");
    if (on && list) {
      list.innerHTML = '<div class="skel skel-card" aria-hidden="true"></div><div class="skel skel-card" aria-hidden="true"></div>';
      var empty = $("taskEmpty"); if (empty) empty.style.display = "none";
    }
  };

  /* ---------- Theme button (Lucide sun / moon, no emoji) ---------- */
  window.__laSetThemeUI = function (theme) {
    var btn = $("themeBtn"); if (!btn) return;
    btn.innerHTML = (theme === "dark" ? ICON_SUN + "<span>Light</span>" : ICON_MOON + "<span>Dark</span>");
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  };

  /* ---------- Views ---------- */
  var VIEWS = ["overview", "tasks", "documents", "calendar", "saved", "history", "settings"];
  var currentView = "overview";
  function setView(v, pushHash) {
    if (VIEWS.indexOf(v) === -1) v = "overview";
    currentView = v;
    document.body.setAttribute("data-view", v);
    document.querySelectorAll("[data-view-panel]").forEach(function (el) {
      el.classList.toggle("active", el.getAttribute("data-view-panel") === v);
    });
    document.querySelectorAll("button[data-view]").forEach(function (b) {
      if (b.getAttribute("data-view") === v) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    var rail = $("rail");
    if (rail) rail.style.display = v === "overview" ? "" : "none";
    if (pushHash !== false) { try { history.replaceState(null, "", "#/" + v); } catch (e) {} }
    if (v === "calendar") renderCalendar();
    if (v === "saved") renderSaved();
    if (v === "history" && window.__laRenderHistory) window.__laRenderHistory();
    if (v === "settings" && window.__laRenderSettings) window.__laRenderSettings();
    if (document.documentElement) document.documentElement.scrollTop = 0; if (document.body) document.body.scrollTop = 0;
  }
  window.__laSetView = setView;
  document.addEventListener("click", function (e) {
    var nav = e.target.closest("button[data-view]");
    if (nav) { setView(nav.getAttribute("data-view")); return; }
    var go = e.target.closest("[data-goto-view]");
    if (go) { setView(go.getAttribute("data-goto-view")); return; }
    var gd = e.target.closest("[data-godocs]");
    if (gd) { setView("documents"); return; }
    var rs = e.target.closest("[data-restore]");
    if (rs) {
      var t = (window.findTask || null) ? findTask(rs.getAttribute("data-restore")) : null;
      if (t) { t.done = false; save(); renderAll(); renderSaved(); if (window.__laAddHistory) window.__laAddHistory("task_reopened", t.title, "Plan reopened — back in My Tasks", t.id); toast("Task reopened — it is back in My Tasks."); }
      return;
    }
    var ds = e.target.closest("[data-delsaved]");
    if (ds) {
      state.tasks = state.tasks.filter(function (t) { return t.id !== ds.getAttribute("data-delsaved"); });
      save(); renderAll(); renderSaved(); toast("Deleted from history.");
      return;
    }
  });
  var savedTopBtn = $("savedTopBtn");
  if (savedTopBtn) savedTopBtn.addEventListener("click", function () { setView("saved"); });

  /* ---------- Hero + today ---------- */
  function heroAndToday() {
    var dateEl = $("heroDate");
    if (dateEl) dateEl.textContent = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    var active = state.tasks.filter(function (t) { return !t.done; });
    var dueToday = active.filter(function (t) { return t.deadline && daysLeft(t.deadline) <= 0; });
    var done = state.tasks.length - active.length;
    var countEl = $("heroCount");
    if (countEl) {
      if (!dueToday.length) countEl.textContent = state.tasks.length ? "No tasks due today — you're clear" : "No tasks yet — add your first one below";
      else countEl.textContent = dueToday.length + (dueToday.length === 1 ? " task due today" : " tasks due today");
    }
    var sumEl = $("heroSummary");
    if (sumEl) sumEl.innerHTML = "<b>" + active.length + " in progress &middot; " + done + " done.</b> Type any real-life task below — LifeAdmin turns it into a step-by-step plan with the documents you need and the real official links.";
    var navCount = $("navTaskCount");
    if (navCount) navCount.textContent = active.length ? String(active.length) : "";
    /* Today's tasks: overdue + due today, then due tomorrow, soonest first */
    var today = active.filter(function (t) { return t.deadline && daysLeft(t.deadline) <= 1; })
      .sort(function (a, b) { return daysLeft(a.deadline) - daysLeft(b.deadline); });
    var list = $("todayList"), empty = $("todayEmpty"), cnt = $("todayCount");
    if (list) {
      list.innerHTML = today.map(function (task) {
        var pct = progress(task);
        return '<article class="task-card">' +
          '<div class="task-top"><h3>' + esc(task.title) + "</h3>" + deadlinePill(task) + "</div>" +
          (task.person ? '<div class="task-meta"><span>For: ' + esc(task.person) + "</span></div>" : "") +
          '<div class="progress"><div style="width:' + pct + '%"></div></div>' +
          '<div class="progress-row"><span>' + task.steps.filter(function (s) { return s.done; }).length + " of " + task.steps.length + ' steps done</span><span><b>' + pct + "%</b></span></div>" +
          '<div class="task-actions"><button class="btn small primary" type="button" data-open="' + task.id + '">Open plan</button>' +
          '<button class="btn small" type="button" data-copy="' + task.id + '">Copy plan</button></div></article>';
      }).join("");
    }
    if (empty) empty.style.display = today.length ? "none" : "block";
    if (cnt) cnt.textContent = today.length ? today.length + (today.length === 1 ? " task" : " tasks") : "";
  }

  /* ---------- Vault warning ---------- */
  function vaultWarning() {
    var host = $("vaultWarning"); if (!host) return;
    var soon = state.vault.filter(function (d) { return d.expiry && daysLeft(d.expiry) <= 30; });
    if (!soon.length) { host.classList.remove("show"); host.innerHTML = ""; return; }
    var expired = soon.filter(function (d) { return daysLeft(d.expiry) < 0; }).length;
    host.innerHTML = ICON_ALERT + '<div class="banner-body"><b>' +
      (expired ? expired + " document" + (expired === 1 ? " has" : "s have") + " expired" + (soon.length > expired ? " and " + (soon.length - expired) + " expire" + ((soon.length - expired) === 1 ? "s" : "") + " within 30 days" : "") + "." : soon.length + " document" + (soon.length === 1 ? "" : "s") + " expire" + (soon.length === 1 ? "s" : "") + " within 30 days.") +
      "</b><span>Check the expiry dates below and renew in time.</span></div>";
    host.classList.add("show");
  }

  /* ---------- Calendar ---------- */
  var calCursor = (function () { var d = new Date(); return { y: d.getFullYear(), m: d.getMonth() }; })();
  function collectEvents() {
    var evs = [];
    state.tasks.forEach(function (task) {
      if (!task.done && task.deadline) evs.push({ date: task.deadline, label: task.title, sub: "Task deadline", taskId: task.id, kind: daysLeft(task.deadline) < 0 ? "red" : daysLeft(task.deadline) <= 7 ? "amber" : "green" });
      task.steps.forEach(function (s) {
        if (!s.done && s.followUp) evs.push({ date: s.followUp, label: s.text.length > 80 ? s.text.slice(0, 80) + "…" : s.text, sub: "Follow-up · " + task.title, taskId: task.id, kind: daysLeft(s.followUp) < 0 ? "red" : daysLeft(s.followUp) <= 3 ? "amber" : "green" });
      });
    });
    state.vault.forEach(function (doc) {
      if (doc.expiry) evs.push({ date: doc.expiry, label: doc.name, sub: "Document expiry", taskId: "", kind: daysLeft(doc.expiry) < 0 ? "red" : daysLeft(doc.expiry) <= 30 ? "amber" : "green" });
    });
    evs.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    return evs;
  }
  function renderCalendar() {
    var grid = $("calGrid"), title = $("calTitle"); if (!grid) return;
    var y = calCursor.y, m = calCursor.m;
    var first = new Date(y, m, 1);
    var startDow = first.getDay();
    var daysInMonth = new Date(y, m + 1, 0).getDate();
    var daysPrev = new Date(y, m, 0).getDate();
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var evs = collectEvents();
    var byDate = {};
    evs.forEach(function (ev) { (byDate[ev.date] = byDate[ev.date] || []).push(ev); });
    if (title) title.textContent = first.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    var dows = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var html = dows.map(function (d) { return '<div class="cal-dow">' + d + "</div>"; }).join("");
    var cells = 42, dayNum = 1, nextNum = 1;
    for (var i = 0; i < cells; i++) {
      var num, iso, other = false;
      if (i < startDow) { num = daysPrev - startDow + 1 + i; var pm = m === 0 ? 11 : m - 1, py = m === 0 ? y - 1 : y; iso = py + "-" + String(pm + 1).padStart(2, "0") + "-" + String(num).padStart(2, "0"); other = true; }
      else if (dayNum <= daysInMonth) { num = dayNum++; iso = y + "-" + String(m + 1).padStart(2, "0") + "-" + String(num).padStart(2, "0"); }
      else { num = nextNum++; var nm = m === 11 ? 0 : m + 1, ny = m === 11 ? y + 1 : y; iso = ny + "-" + String(nm + 1).padStart(2, "0") + "-" + String(num).padStart(2, "0"); other = true; }
      var isToday = iso === today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
      var dayEvs = byDate[iso] || [];
      var dots = dayEvs.slice(0, 3).map(function (ev) { return '<i class="' + ev.kind + '"></i>'; }).join("");
      var label = dayEvs.length ? dayEvs.map(function (ev) { return ev.label; }).join("; ") : "";
      html += '<button type="button" class="cal-day' + (other ? " other" : "") + (isToday ? " today" : "") + '" data-caldate="' + iso + '" aria-label="' + esc(iso + (label ? " — " + label : "")) + '">' + num + '<span class="dots">' + dots + "</span></button>";
    }
    grid.innerHTML = html;
    /* Agenda: next 60 days + overdue, soonest first */
    var agenda = $("calAgenda"), agEmpty = $("calAgendaEmpty"), agCount = $("calAgendaCount");
    var upcoming = evs.filter(function (ev) { var n = daysLeft(ev.date); return n >= -365 && n <= 60; });
    if (agenda) {
      agenda.innerHTML = upcoming.map(function (it) {
        return '<button class="up-item" type="button" ' + (it.taskId ? 'data-open="' + it.taskId + '"' : 'data-godocs="1"') + '><span class="dot ' + it.kind + '"></span><span class="what">' + esc(it.label) + "<small>" + esc(it.sub) + " · " + fmtDate(it.date) + '</small></span><span class="when">' + esc(daysLabel(daysLeft(it.date))) + "</span></button>";
      }).join("");
    }
    if (agEmpty) agEmpty.style.display = upcoming.length ? "none" : "block";
    if (agCount) agCount.textContent = upcoming.length ? upcoming.length + " upcoming" : "";
  }
  var calPrev = $("calPrev"), calNext = $("calNext");
  if (calPrev) calPrev.addEventListener("click", function () { calCursor.m--; if (calCursor.m < 0) { calCursor.m = 11; calCursor.y--; } renderCalendar(); });
  if (calNext) calNext.addEventListener("click", function () { calCursor.m++; if (calCursor.m > 11) { calCursor.m = 0; calCursor.y++; } renderCalendar(); });
  var calGrid = $("calGrid");
  if (calGrid) calGrid.addEventListener("click", function (e) {
    var d = e.target.closest("[data-caldate]"); if (!d) return;
    var iso = d.getAttribute("data-caldate");
    var evs = collectEvents().filter(function (ev) { return ev.date === iso; });
    if (evs.length && evs[0].taskId) openTask(evs[0].taskId);
    else if (evs.length) { setView("documents"); toast(evs[0].label + " — " + fmtDate(iso)); }
    else toast("Nothing scheduled on " + fmtDate(iso) + ".");
  });

  /* ---------- Saved / history ---------- */
  function renderSaved() {
    var list = $("savedList"), empty = $("savedEmpty"), cnt = $("savedCount"); if (!list) return;
    var done = state.tasks.filter(function (t) { return t.done; })
      .sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    list.innerHTML = done.map(function (task) {
      var pct = progress(task);
      return '<article class="task-card done">' +
        '<div class="task-top"><h3><span class="strikethrough">' + esc(task.title) + '</span></h3><span class="pill done">Completed</span></div>' +
        '<div class="task-meta"><span>Added ' + new Date(task.createdAt || Date.now()).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) + "</span><span>" + pct + "% steps done</span></div>" +
        '<div class="task-actions"><button class="btn small" type="button" data-open="' + task.id + '">View plan</button>' +
        '<button class="btn small" type="button" data-restore="' + task.id + '">Reopen</button>' +
        '<button class="btn small" type="button" data-copy="' + task.id + '">Copy plan</button>' +
        '<button class="btn small danger" type="button" data-delsaved="' + task.id + '">Delete</button></div></article>';
    }).join("");
    if (empty) empty.style.display = done.length ? "none" : "block";
    if (cnt) cnt.textContent = done.length ? done.length + (done.length === 1 ? " completed plan" : " completed plans") : "";
  }

  /* ---------- Quick add (right rail) ---------- */
  var quickForm = $("quickAddForm");
  if (quickForm) quickForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var title = $("quickTitle").value.trim();
    if (!title) { window.__laShowError("Type the task first — e.g. “Renew passport”."); $("quickTitle").focus(); return; }
    var tpl = matchTemplate(title);
    var task = tpl ? createTaskFromTemplate(tpl, title.length <= 70 && scoreTemplate(tpl, title) >= 4 ? title : tpl.title) : createBlankTask(title);
    var dl = $("quickDate").value;
    if (dl) task.deadline = dl;
    state.tasks.unshift(task); save(); renderAll();
    if (window.__laAddHistory) window.__laAddHistory("task_created", task.title, tpl ? "Plan created from a verified workflow" : "Plan created with a general structure", task.id);
    quickForm.reset();
    showBanner("success", "Task added", "“" + task.title + "” is in My Tasks. Open its plan to work through the steps.");
    openTask(task.id);
  });

  /* ---------- FAB ---------- */
  var fab = $("fabBtn");
  if (fab) fab.addEventListener("click", function () {
    setView("overview");
    var input = $("taskInput");
    setTimeout(function () { if (input) { input.scrollIntoView({ block: "center" }); input.focus(); } }, 60);
  });

  /* ---------- Help drawer ---------- */
  var drawer = $("helpDrawer"), backdrop = $("helpBackdrop");
  function openHelp() { if (!drawer) return; drawer.classList.add("open"); backdrop.classList.add("open"); var c = $("helpClose"); if (c) c.focus(); }
  function closeHelp() { if (!drawer) return; drawer.classList.remove("open"); backdrop.classList.remove("open"); }
  window.__laOpenHelp = openHelp;
  var helpBtn = $("helpBtn"); if (helpBtn) helpBtn.addEventListener("click", openHelp);
  var helpClose = $("helpClose"); if (helpClose) helpClose.addEventListener("click", closeHelp);
  if (backdrop) backdrop.addEventListener("click", closeHelp);

  /* ---------- Keyboard shortcuts ---------- */
  document.addEventListener("keydown", function (e) {
    var tag = (e.target && e.target.tagName) || "";
    var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    if (e.key === "Escape") { closeHelp(); return; }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "/") { e.preventDefault(); setView("tasks"); var s = $("searchInput"); if (s) s.focus(); }
    else if (e.key === "n" || e.key === "N") { e.preventDefault(); setView("overview"); var inp = $("taskInput"); if (inp) { inp.scrollIntoView({ block: "center" }); inp.focus(); } }
    else if (e.key === "t" || e.key === "T") { var tb = $("themeBtn"); if (tb) tb.click(); }
    else if (e.key === "?") { e.preventDefault(); openHelp(); }
  });

  /* ---------- Friendly error surface for unexpected failures ---------- */
  var errorShown = false;
  window.addEventListener("error", function () {
    if (errorShown) return; errorShown = true;
    showBanner("error", "Something went wrong loading part of the page",
      "Your saved tasks are still on this device. Reload the page to try again — if it keeps happening, copy a plan as text first so nothing is lost.",
      "Reload", function () { location.reload(); });
  });

  /* ---------- PWA: service worker (graceful if host cannot serve sw.js) ---------- */
  if ("serviceWorker" in navigator) {
    try {
      navigator.serviceWorker.register("sw.js").catch(function () { /* static host may not serve sw.js; the service-worker cache is what serves the app shell offline */ });
    } catch (e) { /* registration unsupported here */ }
  }

  /* ---------- History (separate, grouped by day) ---------- */
  var HIST_KEY = "lifeadmin.history.v1";
  var HIST_ICONS = {
    task_created: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    task_completed: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    task_reopened: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    task_deleted: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    doc_added: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
    plan_copied: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>'
  };
  var HIST_META = {
    task_created: { label: "Plan created", cls: "" },
    task_completed: { label: "Plan completed", cls: "" },
    task_reopened: { label: "Plan reopened", cls: "blue" },
    task_deleted: { label: "Plan deleted", cls: "sand" },
    doc_added: { label: "Document added", cls: "blue" },
    plan_copied: { label: "Plan copied", cls: "sand" }
  };
  function isCodeLikeText(s) {
    var t = String(s == null ? "" : s);
    if (!t) return false;
    if (t.indexOf("```") !== -1) return true;
    if (/\b(create\s+table|insert\s+into|drop\s+table|alter\s+table|delete\s+from|create\s+policy|enable\s+row\s+level|grant\s+all|revoke\s+all)\b/i.test(t)) return true;
    if (/\bselect\b[\s\S]*\bfrom\b/i.test(t) && /[;{}]/.test(t)) return true;
    if (/^\s*(function|const|let|var|import|export|return)\b/.test(t)) return true;
    if ((t.match(/[{};]/g) || []).length >= 6 && t.length > 120) return true;
    return false;
  }
  var historyEntries = [];
  function saveHistory() { try { localStorage.setItem(HIST_KEY, JSON.stringify(historyEntries)); } catch (e) {} }
  function loadHistory() {
    var raw = null;
    try { raw = localStorage.getItem(HIST_KEY); } catch (e) {}
    if (raw === null) {
      /* First run of the History section: build it from the plans already on this device. */
      var seeded = [];
      state.tasks.slice().sort(function (a, b) { return (a.createdAt || 0) - (b.createdAt || 0); }).forEach(function (t) {
        seeded.push({ id: uid(), type: "task_created", title: t.title, result: "Plan created", refId: t.id, ts: t.createdAt || Date.now() });
        if (t.done) seeded.push({ id: uid(), type: "task_completed", title: t.title, result: "Marked complete · " + progress(t) + "% of steps done", refId: t.id, ts: t.createdAt || Date.now() });
      });
      historyEntries = seeded;
      saveHistory();
    } else {
      try { var p = JSON.parse(raw); if (Array.isArray(p)) historyEntries = p; } catch (e) { historyEntries = []; }
    }
    /* Clean out any SQL / code-like entries saved by older versions. */
    var before = historyEntries.length;
    historyEntries = historyEntries.filter(function (en) {
      return en && typeof en.title === "string" && en.title.trim() && !isCodeLikeText(en.title) && !isCodeLikeText(en.result || "");
    });
    historyEntries.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    if (historyEntries.length !== before) saveHistory();
  }
  window.__laAddHistory = function (type, title, result, refId) {
    if (!title || isCodeLikeText(title) || isCodeLikeText(result || "")) return;
    historyEntries.unshift({ id: uid(), type: HIST_META[type] ? type : "task_created", title: String(title), result: String(result || ""), refId: refId || "", ts: Date.now() });
    if (historyEntries.length > 300) historyEntries = historyEntries.slice(0, 300);
    saveHistory();
    if (window.__laPostHistoryToBackend) { try { window.__laPostHistoryToBackend(type, title, result); } catch (e) {} }
    renderHomeHistory();
    if (currentView === "history") renderHistory();
    var navCount = $("navHistCount"); if (navCount) navCount.textContent = historyEntries.length ? String(historyEntries.length) : "";
  };
  function histWhen(ts) {
    var d = new Date(ts || Date.now());
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) + " · " + d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  }
  function histGroupName(ts) {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var d = new Date(ts || Date.now()); d.setHours(0, 0, 0, 0);
    var diff = Math.round((now - d) / 86400000);
    if (diff <= 0) return "Today";
    if (diff === 1) return "Yesterday";
    if (diff <= 7) return "This week";
    return "Earlier";
  }
  function histCard(en, compact) {
    var meta = HIST_META[en.type] || HIST_META.task_created;
    return '<article class="hist-card">' +
      '<span class="hist-ic ' + meta.cls + '">' + (HIST_ICONS[en.type] || HIST_ICONS.task_created) + "</span>" +
      '<button class="hist-main" type="button" data-hist-open="' + en.id + '" aria-label="Open: ' + esc(en.title) + '">' +
        '<span class="hist-type">' + meta.label + "</span>" +
        "<h4>" + esc(en.title) + "</h4>" +
        (en.result ? "<p>" + esc(en.result) + "</p>" : "") +
        '<span class="hist-when">' + histWhen(en.ts) + "</span>" +
      "</button>" +
      (compact ? "" : '<button class="hist-del" type="button" data-hist-del="' + en.id + '" aria-label="Delete this history entry"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>') +
    "</article>";
  }
  function renderHistory() {
    var host = $("histGroups"), empty = $("histEmpty"), cnt = $("histCount"), clearBtn = $("histClearBtn");
    if (!host) return;
    var order = ["Today", "Yesterday", "This week", "Earlier"];
    var groups = {};
    historyEntries.forEach(function (en) { var g = histGroupName(en.ts); (groups[g] = groups[g] || []).push(en); });
    host.innerHTML = order.filter(function (g) { return groups[g] && groups[g].length; }).map(function (g) {
      return '<div class="hist-group"><div class="hist-group-head"><h3>' + g + '</h3><span class="count">' + groups[g].length + (groups[g].length === 1 ? " entry" : " entries") + '</span></div><div class="hist-grid">' +
        groups[g].map(function (en) { return histCard(en, false); }).join("") + "</div></div>";
    }).join("");
    if (empty) empty.style.display = historyEntries.length ? "none" : "block";
    if (cnt) cnt.textContent = historyEntries.length ? historyEntries.length + (historyEntries.length === 1 ? " entry" : " entries") : "";
    if (clearBtn) clearBtn.style.display = historyEntries.length ? "" : "none";
    var navCount = $("navHistCount"); if (navCount) navCount.textContent = historyEntries.length ? String(historyEntries.length) : "";
  }
  window.__laRenderHistory = renderHistory;
  function renderHomeHistory() {
    var list = $("homeHistList"), empty = $("homeHistEmpty"), cnt = $("homeHistCount");
    if (!list) return;
    list.innerHTML = historyEntries.slice(0, 4).map(function (en) { return histCard(en, true); }).join("");
    if (empty) empty.style.display = historyEntries.length ? "none" : "block";
    if (cnt) cnt.textContent = historyEntries.length ? "Latest activity" : "";
  }
  document.addEventListener("click", function (e) {
    var open = e.target.closest("[data-hist-open]");
    if (open) {
      var en = historyEntries.filter(function (x) { return x.id === open.getAttribute("data-hist-open"); })[0];
      if (!en) return;
      if (en.type === "doc_added") { setView("documents"); return; }
      var t = en.refId ? findTask(en.refId) : null;
      if (t) { openTask(t.id); }
      else toast("That plan is no longer on this device — this history entry stays as your record.");
      return;
    }
    var del = e.target.closest("[data-hist-del]");
    if (del) {
      historyEntries = historyEntries.filter(function (x) { return x.id !== del.getAttribute("data-hist-del"); });
      saveHistory(); renderHistory(); renderHomeHistory();
      var nc = $("navHistCount"); if (nc) nc.textContent = historyEntries.length ? String(historyEntries.length) : "";
      toast("History entry deleted.");
      return;
    }
  });
  var histClearBtn = $("histClearBtn"), histConfirm = $("histConfirm");
  if (histClearBtn && histConfirm) {
    histClearBtn.addEventListener("click", function () { histConfirm.classList.add("show"); });
    $("histClearNo").addEventListener("click", function () { histConfirm.classList.remove("show"); });
    $("histClearYes").addEventListener("click", function () {
      historyEntries = []; saveHistory(); histConfirm.classList.remove("show");
      renderHistory(); renderHomeHistory();
      var nc = $("navHistCount"); if (nc) nc.textContent = "";
      toast("History cleared. Your tasks and documents were not touched.");
    });
  }

  /* ---------- Preferences (theme mode, language, notifications) ---------- */
  var PREFS_KEY = "lifeadmin.prefs.v1";
  function loadPrefs() {
    var d = { themeMode: "system", lang: "en", displayName: "", notifInApp: true, notifDeadline: true, notifExpiry: true, notifDevice: false, notifSeen: "", notifSent: {} };
    try { var p = JSON.parse(localStorage.getItem(PREFS_KEY) || "null"); if (p) { for (var k in d) { if (p[k] !== undefined) d[k] = p[k]; } } } catch (e) {}
    return d;
  }
  function savePrefs(p) { try { localStorage.setItem(PREFS_KEY, JSON.stringify(p)); } catch (e) {} }
  var prefs = loadPrefs();
  function applyLang() { var l = prefs.lang || "en"; document.documentElement.setAttribute("lang", l === "hinglish" ? "en" : l); }

  /* ---------- Own Backend (Node.js + Express + SQLite) ---------- */
  var BACKEND_KEY = "lifeadmin.backend.v1";
  var AUTH_KEY = "lifeadmin.auth.v1";
  var APP_SLUG = "lifeadmin";
  function loadBackend() { try { var p = JSON.parse(localStorage.getItem(BACKEND_KEY) || "null"); return p && p.url ? p : null; } catch (e) { return null; } }
  function loadAuth() { try { var p = JSON.parse(localStorage.getItem(AUTH_KEY) || "null"); return p && p.token ? p : null; } catch (e) { return null; } }
  function saveAuth(a) { try { localStorage.setItem(AUTH_KEY, JSON.stringify(a)); } catch (e) {} }
  function clearAuth() { try { localStorage.removeItem(AUTH_KEY); } catch (e) {} }
  function backendStatus(html) { var el = $("backendStatus"); if (el) el.innerHTML = html; }
  function authStatus(html) { var el = $("authStatus"); if (el) el.innerHTML = html; }
  function apiFetch(path, opts) {
    var cfg = loadBackend();
    if (!cfg) return Promise.reject(new Error("Backend not configured."));
    if (typeof fetch === "undefined") return Promise.reject(new Error("Network is unavailable in this browser."));
    var a = loadAuth();
    var headers = { "Content-Type": "application/json" };
    if (a && a.token) headers.Authorization = "Bearer " + a.token;
    var o = opts || {};
    return fetch(cfg.url + path, { method: o.method || "GET", headers: headers, body: o.body ? JSON.stringify(o.body) : undefined }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok || data.ok === false) throw new Error((data && data.error) || ("Request failed (HTTP " + res.status + ")."));
        return data;
      });
    });
  }
  function refreshBackendUI() {
    var cfg = loadBackend();
    var urlIn = $("backendUrl");
    if (cfg) {
      if (urlIn && !urlIn.value) urlIn.value = cfg.url;
      backendStatus("<b>Status:</b> Saved on this device for " + esc(cfg.url) + ". Press Save &amp; connect to test the connection again.");
    } else {
      backendStatus("<b>Status:</b> Not configured. The app is running fully on this device.");
    }
  }
  function refreshAuthUI() {
    var cfg = loadBackend();
    var a = loadAuth();
    var need = $("authNeedBackend");
    if (need) need.style.display = cfg ? "none" : "";
    var out = $("authSignedOut"), inn = $("authSignedIn");
    if (a && a.user) {
      if (out) out.hidden = true;
      if (inn) inn.hidden = false;
      var name = (prefs.displayName || (a.user && a.user.name) || (a.user && a.user.email) || "");
      var who = $("authWho"); if (who) who.textContent = name;
      var meta = $("authMeta"); if (meta) meta.textContent = (a.user.email || "") + (a.user.created_at ? " · Joined " + new Date(a.user.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "");
      var pn = $("profileName"); if (pn && !pn.value) pn.value = prefs.displayName || a.user.name || "";
      authStatus("<b>Status:</b> Signed in as " + esc(a.user.email || "") + ".");
    } else {
      if (out) out.hidden = false;
      if (inn) inn.hidden = true;
      authStatus(cfg ? "<b>Status:</b> Not signed in. Sign in or sign up with your email and password." : "<b>Status:</b> Not signed in. Connect your own backend below to sign in.");
    }
  }
  window.__laPostHistoryToBackend = function (type, title, result) {
    if (!loadAuth() || !loadBackend()) return;
    apiFetch("/api/" + APP_SLUG + "/history", { method: "POST", body: { title: title, type: type, result: result || "" } }).catch(function () { /* offline / not signed in — history stays on this device */ });
  };
  function verifyAuthOnLoad() {
    if (!loadBackend() || !loadAuth()) return;
    apiFetch("/api/auth/me").then(function (d) {
      var a = loadAuth(); if (a) { a.user = d.user; saveAuth(a); }
      refreshAuthUI();
    }).catch(function () { clearAuth(); refreshAuthUI(); authStatus("<b>Status:</b> Your sign-in expired — please sign in again."); });
  }
  function doAuth(mode) {
    var cfg = loadBackend();
    if (!cfg) { authStatus("<b>Status:</b> Connect your own backend in Developer Only below first."); return; }
    var email = ($("authEmail").value || "").trim().toLowerCase();
    var pass = $("authPass").value || "";
    var name = ($("authName").value || "").trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { authStatus("<b>Status:</b> Enter a valid email address."); return; }
    if (pass.length < 6) { authStatus("<b>Status:</b> Password must be at least 6 characters."); return; }
    authStatus("<b>Status:</b> " + (mode === "signup" ? "Creating your account…" : "Signing in…"));
    var body = { email: email, password: pass };
    if (mode === "signup" && name) body.name = name;
    apiFetch("/api/auth/" + mode, { method: "POST", body: body }).then(function (d) {
      saveAuth({ token: d.token, user: d.user });
      if (d.user && d.user.name) { prefs.displayName = d.user.name; savePrefs(prefs); }
      refreshAuthUI();
      toast(mode === "signup" ? "Account created — welcome to LifeAdmin." : "Signed in — welcome back.");
      syncNow(true);
    }).catch(function (err) { authStatus("<b>Status:</b> " + esc(err.message || "Sign-in failed. Check your email, password and connection.")); });
  }
  function syncNow(silent) {
    var cfg = loadBackend(), a = loadAuth();
    if (!cfg) { if (!silent) authStatus("<b>Status:</b> Connect your own backend first."); return; }
    if (!a) { if (!silent) authStatus("<b>Status:</b> Sign in first, then sync."); return; }
    if (!silent) authStatus("<b>Status:</b> Syncing…");
    apiFetch("/api/" + APP_SLUG + "/data", { method: "POST", body: { key: "tasks", value: state.tasks } })
      .then(function () { return apiFetch("/api/" + APP_SLUG + "/data", { method: "POST", body: { key: "vault", value: state.vault } }); })
      .then(function () { return apiFetch("/api/" + APP_SLUG + "/data", { method: "POST", body: { key: "history", value: historyEntries.slice(0, 100) } }); })
      .then(function () { return apiFetch("/api/" + APP_SLUG + "/data"); })
      .then(function (d) {
        var pulled = 0;
        if (d.data) {
          if (Array.isArray(d.data.tasks) && !state.tasks.length) { state.tasks = d.data.tasks; pulled++; }
          if (Array.isArray(d.data.vault) && !state.vault.length) { state.vault = d.data.vault; pulled++; }
          if (Array.isArray(d.data.history) && !historyEntries.length) { historyEntries = d.data.history; saveHistory(); pulled++; }
          if (pulled) { save(); renderAll(); renderHistory(); renderHomeHistory(); }
        }
        authStatus("<b>Status:</b> Synced — " + state.tasks.length + " plan(s), " + state.vault.length + " document(s) and " + historyEntries.length + " history entries saved to your backend" + (pulled ? " (pulled your synced data onto this device)." : "."));
        if (!silent) toast("Synced with your backend.");
      })
      .catch(function (err) { authStatus("<b>Status:</b> Sync failed — " + esc(err.message || "could not reach the backend.")); });
  }

  /* ---------- Notification centre (on-device) ---------- */
  function buildAlerts() {
    var alerts = [];
    state.tasks.forEach(function (task) {
      if (task.done || !task.deadline) return;
      var n = daysLeft(task.deadline);
      if (n < 0 && prefs.notifDeadline) alerts.push({ id: "task-overdue-" + task.id, kind: "red", what: task.title, sub: "Task overdue · " + fmtDate(task.deadline), when: daysLabel(n), taskId: task.id });
      else if (n <= 7 && prefs.notifDeadline) alerts.push({ id: "task-due-" + task.id, kind: n <= 1 ? "amber" : "green", what: task.title, sub: "Task deadline · " + fmtDate(task.deadline), when: daysLabel(n), taskId: task.id });
    });
    state.vault.forEach(function (doc) {
      if (!doc.expiry || !prefs.notifExpiry) return;
      var n = daysLeft(doc.expiry);
      if (n < 0) alerts.push({ id: "doc-expired-" + doc.id, kind: "red", what: doc.name, sub: "Document expired · " + fmtDate(doc.expiry), when: "Expired " + Math.abs(n) + "d ago", taskId: "" });
      else if (n <= 30) alerts.push({ id: "doc-exp-" + doc.id, kind: n <= 7 ? "amber" : "green", what: doc.name, sub: "Document expiry · " + fmtDate(doc.expiry), when: daysLabel(n).replace("Due", "Expires"), taskId: "" });
    });
    return alerts;
  }
  function renderNotifs() {
    var badge = $("notifBadge"), list = $("notifList"), empty = $("notifEmpty");
    var alerts = buildAlerts();
    var sig = alerts.map(function (a) { return a.id; }).join("|");
    var unread = sig !== prefs.notifSeen;
    if (badge) {
      badge.hidden = !alerts.length || !unread || !prefs.notifInApp;
      badge.textContent = alerts.length > 9 ? "9+" : String(alerts.length);
    }
    if (list) {
      list.innerHTML = alerts.map(function (a) {
        return '<button class="notif-item" type="button" ' + (a.taskId ? 'data-open="' + a.taskId + '"' : 'data-godocs="1"') + '><span class="dot ' + a.kind + '"></span><span class="what">' + esc(a.what) + "<small>" + esc(a.sub) + '</small></span><span class="when">' + esc(a.when) + "</span></button>";
      }).join("");
    }
    if (empty) empty.style.display = alerts.length ? "none" : "block";
    return sig;
  }
  function refreshNotifUI() {
    function setToggle(id, on, label) { var b = $(id); if (b) { b.setAttribute("aria-pressed", on ? "true" : "false"); b.textContent = label + ": " + (on ? "On" : "Off"); } }
    setToggle("notifInAppBtn", prefs.notifInApp, "In-app notifications (bell)");
    setToggle("notifDeadlineBtn", prefs.notifDeadline, "Deadline alerts");
    setToggle("notifExpiryBtn", prefs.notifExpiry, "Document expiry alerts");
    var pt = $("notifPermText");
    if (pt) {
      if (!("Notification" in window)) pt.textContent = "This browser does not support device notifications. The bell above still shows your in-app notifications.";
      else if (Notification.permission === "granted") pt.textContent = "Device notifications are on. " + (prefs.notifDevice ? "LifeAdmin will pop up due deadlines while it is open on this device." : "Turn them on below to also get pop-ups while LifeAdmin is open.");
      else if (Notification.permission === "denied") pt.textContent = "Device notifications are blocked in this browser. Allow them in your browser settings to turn them on.";
      else pt.textContent = "Notifications are made on this device from your own tasks and documents. Tap “Enable device notifications” to allow pop-ups.";
    }
  }
  function checkDeviceNotifs() {
    try {
      if (!prefs.notifDevice || !("Notification" in window) || Notification.permission !== "granted") return;
      var today = new Date().toISOString().slice(0, 10);
      buildAlerts().forEach(function (a) {
        var key = today + ":" + a.id;
        if (prefs.notifSent[key]) return;
        prefs.notifSent[key] = 1; savePrefs(prefs);
        new Notification("LifeAdmin — " + a.when, { body: a.what + " · " + a.sub });
      });
    } catch (e) { /* notifications are best-effort */ }
  }

  /* ---------- Two-tap confirm helper ---------- */
  function armConfirm(btn, fn) {
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (!btn.getAttribute("data-armed")) {
        btn.setAttribute("data-armed", "1");
        btn.setAttribute("data-label", btn.textContent);
        btn.textContent = "Tap again to confirm";
        btn.classList.add("armed");
        setTimeout(function () {
          if (btn.getAttribute("data-armed")) { btn.removeAttribute("data-armed"); btn.classList.remove("armed"); btn.textContent = btn.getAttribute("data-label") || btn.textContent; }
        }, 5000);
        return;
      }
      btn.removeAttribute("data-armed"); btn.classList.remove("armed");
      btn.textContent = btn.getAttribute("data-label") || btn.textContent;
      fn();
    });
  }
  function exportData() {
    var data = { app: "LifeAdmin", exportedAt: new Date().toISOString(), tasks: state.tasks, vault: state.vault, history: historyEntries, prefs: { themeMode: prefs.themeMode, lang: prefs.lang } };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "lifeadmin-export.json";
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
    toast("Your data was exported as lifeadmin-export.json.");
  }

  /* ---------- Settings ---------- */
  function renderSettings() {
    var act = $("settingsActivityText");
    if (act) {
      var doneN = state.tasks.filter(function (t) { return t.done; }).length;
      act.textContent = historyEntries.length + (historyEntries.length === 1 ? " history entry" : " history entries") + " · " + state.tasks.length + (state.tasks.length === 1 ? " plan" : " plans") + " (" + doneN + " completed). See everything you have created and finished, grouped by day.";
    }
    var dat = $("settingsDataText");
    if (dat) {
      var cfg = loadBackend();
      dat.textContent = state.tasks.length + (state.tasks.length === 1 ? " plan" : " plans") + ", " + state.vault.length + (state.vault.length === 1 ? " document" : " documents") + " and your history are stored in this browser on this device only" + (cfg ? " — they sync to your own backend only when you are signed in." : ". Nothing is uploaded.");
    }
    var lang = $("setLang"); if (lang) lang.value = prefs.lang || "en";
    refreshAuthUI(); refreshBackendUI(); refreshNotifUI(); setThemeModeUI(); renderNotifs();
  }
  window.__laRenderSettings = renderSettings;
  function setThemeModeUI() {
    var mode = prefs.themeMode || "system";
    function set(id, on) { var b = $(id); if (b) b.setAttribute("aria-pressed", on ? "true" : "false"); }
    set("themeLightBtn", mode === "light"); set("themeDarkBtn", mode === "dark"); set("themeSystemBtn", mode === "system");
  }
  function setThemeMode(mode) {
    if (window.__laSetThemeMode) window.__laSetThemeMode(mode);
    prefs = loadPrefs(); setThemeModeUI();
  }
  var settingsTopBtn = $("settingsTopBtn");
  if (settingsTopBtn) settingsTopBtn.addEventListener("click", function () { setView("settings"); });
  var settingsThemeBtn = $("settingsThemeBtn");
  if (settingsThemeBtn) settingsThemeBtn.addEventListener("click", function () { var tb = $("themeBtn"); if (tb) tb.click(); prefs = loadPrefs(); setThemeModeUI(); });
  var settingsHelpBtn = $("settingsHelpBtn");
  if (settingsHelpBtn) settingsHelpBtn.addEventListener("click", function () { openHelp(); });
  [["themeLightBtn", "light"], ["themeDarkBtn", "dark"], ["themeSystemBtn", "system"]].forEach(function (pair) {
    var b = $(pair[0]); if (b) b.addEventListener("click", function () { setThemeMode(pair[1]); });
  });
  var saveLangBtn = $("saveLangBtn");
  if (saveLangBtn) saveLangBtn.addEventListener("click", function () {
    var lang = $("setLang"); prefs.lang = lang ? lang.value : "en"; savePrefs(prefs); applyLang();
    toast("Language preference saved. The app interface is in English for now.");
  });
  var signInBtn = $("authSignInBtn");
  if (signInBtn) signInBtn.addEventListener("click", function () { doAuth("login"); });
  var signUpBtn = $("authSignUpBtn");
  if (signUpBtn) signUpBtn.addEventListener("click", function () { doAuth("signup"); });
  var otpSendBtn = $("authOtpSendBtn");
  if (otpSendBtn) otpSendBtn.addEventListener("click", function () {
    var cfg = loadBackend();
    if (!cfg) { authStatus("<b>Status:</b> Connect your own backend in Developer Only below first."); return; }
    var email = ($("authEmail").value || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { authStatus("<b>Status:</b> Enter a valid email address first."); return; }
    authStatus("<b>Status:</b> Requesting an OTP code…");
    apiFetch("/api/auth/otp/request", { method: "POST", body: { email: email } }).then(function () {
      authStatus("<b>Status:</b> OTP generated — check the server console for the code (dev mode, no SMS is sent). It is valid for 10 minutes.");
    }).catch(function (err) { authStatus("<b>Status:</b> " + esc(err.message || "Could not request an OTP code.")); });
  });
  var otpVerifyBtn = $("authOtpVerifyBtn");
  if (otpVerifyBtn) otpVerifyBtn.addEventListener("click", function () {
    var cfg = loadBackend();
    if (!cfg) { authStatus("<b>Status:</b> Connect your own backend in Developer Only below first."); return; }
    var email = ($("authEmail").value || "").trim().toLowerCase();
    var otp = ($("authOtp").value || "").trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !otp) { authStatus("<b>Status:</b> Enter your email and the 6-digit OTP code."); return; }
    authStatus("<b>Status:</b> Verifying OTP…");
    apiFetch("/api/auth/otp/verify", { method: "POST", body: { email: email, otp: otp } }).then(function (d) {
      saveAuth({ token: d.token, user: d.user });
      refreshAuthUI(); toast("Signed in with OTP.");
      syncNow(true);
    }).catch(function (err) { authStatus("<b>Status:</b> " + esc(err.message || "Wrong or expired OTP.")); });
  });
  var signOutBtn = $("authSignOutBtn");
  if (signOutBtn) signOutBtn.addEventListener("click", function () { clearAuth(); refreshAuthUI(); toast("Signed out — your data stays on this device."); });
  var saveNameBtn = $("saveProfileNameBtn");
  if (saveNameBtn) saveNameBtn.addEventListener("click", function () {
    prefs.displayName = ($("profileName").value || "").trim(); savePrefs(prefs); refreshAuthUI();
    toast("Display name saved on this device.");
  });
  var syncBtn = $("authSyncBtn");
  if (syncBtn) syncBtn.addEventListener("click", function () { syncNow(false); });
  var notifEnableBtn = $("notifEnableBtn");
  if (notifEnableBtn) notifEnableBtn.addEventListener("click", function () {
    if (!("Notification" in window)) { refreshNotifUI(); return; }
    Notification.requestPermission().then(function (perm) {
      prefs.notifDevice = perm === "granted"; savePrefs(prefs); refreshNotifUI();
      if (perm === "granted") { toast("Device notifications are on."); checkDeviceNotifs(); }
      else toast("Device notifications were not allowed.");
    });
  });
  var notifTestBtn = $("notifTestBtn");
  if (notifTestBtn) notifTestBtn.addEventListener("click", function () {
    if (!("Notification" in window)) { toast("This browser does not support device notifications."); return; }
    if (Notification.permission !== "granted") { toast("Allow device notifications first, then try the test."); refreshNotifUI(); return; }
    try { new Notification("LifeAdmin — test notification", { body: "Device notifications are working. Due deadlines will pop up here while LifeAdmin is open." }); } catch (e) { toast("Could not show the test notification."); }
  });
  [["notifInAppBtn", "notifInApp"], ["notifDeadlineBtn", "notifDeadline"], ["notifExpiryBtn", "notifExpiry"]].forEach(function (pair) {
    var b = $(pair[0]); if (b) b.addEventListener("click", function () { prefs[pair[1]] = !prefs[pair[1]]; savePrefs(prefs); refreshNotifUI(); renderNotifs(); });
  });
  var notifBtn = $("notifBtn"), notifPanel = $("notifPanel");
  if (notifBtn && notifPanel) {
    notifBtn.addEventListener("click", function () {
      var open = notifPanel.hidden;
      renderNotifs();
      notifPanel.hidden = !open;
      notifBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  var notifMarkAllBtn = $("notifMarkAllBtn");
  if (notifMarkAllBtn) notifMarkAllBtn.addEventListener("click", function () {
    var sig = renderNotifs(); prefs.notifSeen = sig; savePrefs(prefs); renderNotifs();
    toast("All notifications marked as read.");
  });
  var notifSettingsBtn = $("notifSettingsBtn");
  if (notifSettingsBtn) notifSettingsBtn.addEventListener("click", function () { if (notifPanel) notifPanel.hidden = true; setView("settings"); });
  var notifOpenCentreBtn = $("notifOpenCentreBtn");
  if (notifOpenCentreBtn) notifOpenCentreBtn.addEventListener("click", function () {
    renderNotifs(); if (notifPanel) notifPanel.hidden = false; if (notifBtn) notifBtn.setAttribute("aria-expanded", "true");
    if (notifPanel) notifPanel.scrollIntoView({ block: "start" });
  });
  var exportBtn = $("exportDataBtn");
  if (exportBtn) exportBtn.addEventListener("click", exportData);
  armConfirm($("clearHistoryBtn"), function () {
    historyEntries = []; saveHistory(); renderHistory(); renderHomeHistory(); renderSettings();
    toast("History cleared. Your tasks and documents were not touched.");
  });
  armConfirm($("clearSavedBtn"), function () {
    var n = state.tasks.filter(function (t) { return t.done; }).length;
    state.tasks = state.tasks.filter(function (t) { return !t.done; });
    save(); renderAll(); renderSettings();
    toast(n ? n + " saved plan(s) cleared." : "No saved plans to clear.");
  });
  armConfirm($("deleteAllBtn"), function () {
    state.tasks = []; state.vault = []; historyEntries = [];
    save(); saveHistory(); clearAuth();
    renderAll(); renderHistory(); renderHomeHistory(); renderSettings(); refreshAuthUI();
    toast("All your tasks, documents, history and sign-in were deleted from this device.");
  });

  /* ---------- Developer Only: own-backend connection (bottom of Settings, collapsed) ---------- */
  var devToggle = $("devToggle"), devBody = $("devBody");
  if (devToggle && devBody) {
    devToggle.addEventListener("click", function () {
      var open = devBody.hidden;
      devBody.hidden = !open;
      devToggle.setAttribute("aria-expanded", open ? "true" : "false");
      var st = $("devState"); if (st) st.textContent = open ? "Hide" : "Show";
      if (open) refreshBackendUI();
    });
  }
  var backendSaveBtn = $("backendSave");
  if (backendSaveBtn) backendSaveBtn.addEventListener("click", function () {
    var url = ($("backendUrl").value || "").trim().replace(/\/+$/, "");
    var okUrl = /^https:\/\/[^\s]+\.[^\s]+$/.test(url) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(url);
    if (!okUrl) { backendStatus("<b>Status:</b> That URL does not look right — it should start with https:// (http://localhost is allowed for local testing). Example: https://aryan-own-backend.onrender.com"); return; }
    try { localStorage.setItem(BACKEND_KEY, JSON.stringify({ url: url })); } catch (e) { backendStatus("<b>Status:</b> Could not save — this browser's storage is unavailable."); return; }
    refreshBackendUI(); refreshAuthUI();
    backendStatus("<b>Status:</b> Saved. Checking the connection…");
    var done = false;
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 8000);
    if (typeof fetch === "undefined") { backendStatus("<b>Status:</b> Saved on this device, but this browser cannot reach a server from here."); return; }
    fetch(url + "/api/health", { signal: ctrl ? ctrl.signal : undefined }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (done) return; done = true; clearTimeout(timer);
        if (res.ok && data.ok) backendStatus("<b>Status:</b> Connected — your own backend responded (HTTP " + res.status + "). Sign in above with your email and password to sync.");
        else backendStatus("<b>Status:</b> Saved, but the server did not answer as your own backend (HTTP " + res.status + "). Check the URL and try again.");
        refreshAuthUI();
        if (loadAuth()) verifyAuthOnLoad();
      });
    }).catch(function () {
      if (done) return; done = true; clearTimeout(timer);
      backendStatus("<b>Status:</b> Saved on this device, but the backend could not be reached from this browser. Check the URL and your connection, then try again.");
    });
  });
  var backendRemoveBtn = $("backendRemove");
  if (backendRemoveBtn) backendRemoveBtn.addEventListener("click", function () {
    try { localStorage.removeItem(BACKEND_KEY); } catch (e) {}
    clearAuth();
    var urlIn = $("backendUrl");
    if (urlIn) urlIn.value = "";
    refreshBackendUI(); refreshAuthUI();
    toast("Saved backend removed from this device. You are signed out.");
  });

  /* ---------- Extra render hook (called by renderAll) ---------- */
  window.__laRenderExtra = function () { heroAndToday(); vaultWarning(); renderHomeHistory(); renderNotifs(); if (currentView === "calendar") renderCalendar(); if (currentView === "saved") renderSaved(); if (currentView === "history") renderHistory(); if (currentView === "settings") renderSettings(); };

  /* ---------- Init ---------- */
  loadHistory();
  renderHomeHistory();
  renderHistory();
  applyLang();
  renderNotifs();
  refreshAuthUI(); refreshBackendUI();
  verifyAuthOnLoad();
  checkDeviceNotifs();
  setInterval(function () { checkDeviceNotifs(); }, 60000);
  var hash = (location.hash || "").replace("#/", "");
  if (VIEWS.indexOf(hash) !== -1) setView(hash, false);
  else setView("overview", false);
  if (window.__laSetThemeUI) { try { window.__laSetThemeUI(currentTheme()); } catch (e) {} }
  heroAndToday(); vaultWarning();
})();

