/**
 * RTI Format Generator — Live Letter Builder, Templates & Export
 */
(function () {
  'use strict';

  const TEMPLATES = {
    civic: {
      en: {
        pioDept: 'Municipal Corporation / Gram Panchayat Office',
        subject: 'Information regarding road repair and drainage construction work in Ward/Area',
        questions: [
          'Please provide the certified copy of the sanctioned work order, tender details, and name of the contractor assigned for road/drainage work in our locality during the last 12 months.',
          'Please state the total budget sanctioned and the total amount released/paid to the contractor till date.',
          'Please provide the expected date of completion and details of the supervising junior/assistant engineer.'
        ]
      },
      hi: {
        pioDept: 'नगर निगम / ग्राम पंचायत कार्यालय',
        subject: 'वार्ड/क्षेत्र में सड़क मरम्मत एवं नाली निर्माण कार्य के संबंध में सूचना',
        questions: [
          'कृपया पिछले 12 महीनों में हमारे क्षेत्र में सड़क/नाली निर्माण कार्य हेतु स्वीकृत कार्य आदेश, निविदा विवरण और ठेकेदार के नाम की प्रमाणित प्रति प्रदान करें।',
          'कृपया इस कार्य के लिए स्वीकृत कुल बजट और अब तक ठेकेदार को किए गए भुगतान का विवरण दें।',
          'कृपया कार्य पूर्ण होने की संभावित तिथि तथा निरीक्षण करने वाले अभियंता (Engineer) का पदनाम बताएं।'
        ]
      }
    },
    delay: {
      en: {
        pioDept: 'Regional Passport Office / Concerned Public Authority',
        subject: 'Status and reasons for delay in pending application',
        questions: [
          'Please inform the current status and file movement history (date-wise) of my application submitted on [Application Date] with Reference No. [Reference Number].',
          'Please state the name and designation of the officer currently handling my file and the specific reason for the delay beyond the prescribed citizen charter timeline.',
          'Please state the expected date by which the final decision/service will be completed.'
        ]
      },
      hi: {
        pioDept: 'क्षेत्रीय पासपोर्ट कार्यालय / संबंधित लोक प्राधिकरण',
        subject: 'लंबित आवेदन की वर्तमान स्थिति एवं देरी के कारणों के संबंध में',
        questions: [
          'कृपया दिनांक [आवेदन तिथि] को जमा किए गए मेरे आवेदन (संदर्भ संख्या: [संदर्भ संख्या]) की वर्तमान स्थिति और फाइल की तिथि-वार प्रगति का विवरण दें।',
          'कृपया बताएं कि वर्तमान में मेरी फाइल किस अधिकारी के पास लंबित है और निर्धारित समय-सीमा से अधिक देरी का क्या कारण है।',
          'कृपया मेरे आवेदन के अंतिम निस्तारण की संभावित तिथि की जानकारी दें।'
        ]
      }
    },
    exam: {
      en: {
        pioDept: 'Examination Controller / Public Service Commission / University',
        subject: 'Certified copy of evaluated answer sheet and marks breakup under Section 2(j)',
        questions: [
          'Please provide a certified copy of my evaluated answer sheet(s) for Roll Number [Roll Number] in [Exam Name].',
          'Please provide the category-wise cut-off marks and section-wise marks obtained by me.',
          'Please confirm whether any marks moderation or scaling formula was applied in this examination.'
        ]
      },
      hi: {
        pioDept: 'परीक्षा नियंत्रक / लोक सेवा आयोग / विश्वविद्यालय',
        subject: 'धारा 2(j) के अंतर्गत मूल्यांकित उत्तर पुस्तिका की प्रमाणित प्रति एवं अंक विवरण',
        questions: [
          'कृपया [परीक्षा का नाम] में रोल नंबर [रोल नंबर] की मेरी मूल्यांकित उत्तर पुस्तिका की प्रमाणित प्रति उपलब्ध कराएं।',
          'कृपया श्रेणी-वार कट-ऑफ अंक तथा मेरे द्वारा प्राप्त विषय-वार अंकों का विवरण दें।',
          'कृपया स्पष्ट करें कि क्या इस परीक्षा में कोई स्केलिंग या मॉडरेशन प्रक्रिया लागू की गई थी।'
        ]
      }
    }
  };

  // DOM Elements
  const form = document.getElementById('rtiForm');
  const letterLangSelect = document.getElementById('letterLang');
  const applicantName = document.getElementById('applicantName');
  const applicantAddress = document.getElementById('applicantAddress');
  const applicantPhone = document.getElementById('applicantPhone');
  const applicantEmail = document.getElementById('applicantEmail');
  const pioDept = document.getElementById('pioDept');
  const pioAddress = document.getElementById('pioAddress');
  const rtiSubject = document.getElementById('rtiSubject');
  const questionsContainer = document.getElementById('questionsContainer');
  const addQuestionBtn = document.getElementById('addQuestionBtn');
  const feeRefGroup = document.getElementById('feeRefGroup');
  const feeRefInput = document.getElementById('feeRefInput');
  const feeRefLabel = document.getElementById('feeRefLabel');
  const letterPreview = document.getElementById('letterPreview');
  const copyBtn = document.getElementById('copyLetterBtn');
  const downloadBtn = document.getElementById('downloadLetterBtn');
  const printBtn = document.getElementById('printLetterBtn');
  const resetBtn = document.getElementById('resetFormBtn');

  let questions = [''];

  function getSelectedFeeType() {
    const checked = document.querySelector('input[name="feeType"]:checked');
    return checked ? checked.value : 'ipo';
  }

  function renderQuestions() {
    questionsContainer.innerHTML = '';
    const lang = letterLangSelect.value;

    questions.forEach((qText, idx) => {
      const row = document.createElement('div');
      row.className = 'question-row';

      const num = document.createElement('div');
      num.className = 'question-num';
      num.textContent = `${idx + 1}.`;

      const textarea = document.createElement('textarea');
      textarea.className = 'form-control';
      textarea.rows = 2;
      textarea.value = qText;
      textarea.placeholder =
        lang === 'hi'
          ? `प्रश्न ${idx + 1} यहाँ लिखें...`
          : `Enter question ${idx + 1} clearly and specifically...`;
      textarea.setAttribute('aria-label', `RTI Question ${idx + 1}`);
      textarea.addEventListener('input', (e) => {
        questions[idx] = e.target.value;
        updatePreview();
      });

      row.appendChild(num);
      row.appendChild(textarea);

      if (questions.length > 1) {
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'remove-q-btn';
        removeBtn.textContent = '×';
        removeBtn.title = 'Remove question';
        removeBtn.setAttribute('aria-label', `Remove question ${idx + 1}`);
        removeBtn.addEventListener('click', () => {
          questions.splice(idx, 1);
          renderQuestions();
          updatePreview();
        });
        row.appendChild(removeBtn);
      }

      questionsContainer.appendChild(row);
    });
  }

  function formatDate(lang) {
    const now = new Date();
    return now.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  }

  function generateLetterText() {
    const lang = letterLangSelect.value;
    const name = applicantName.value.trim() || (lang === 'hi' ? '[आवेदक का नाम]' : '[Applicant Name]');
    const address = applicantAddress.value.trim() || (lang === 'hi' ? '[पूरा पता]' : '[Full Postal Address]');
    const phone = applicantPhone.value.trim();
    const email = applicantEmail.value.trim();
    const dept = pioDept.value.trim() || (lang === 'hi' ? '[विभाग / कार्यालय का नाम]' : '[Department / Public Authority Name]');
    const officeAddr = pioAddress.value.trim() || (lang === 'hi' ? '[कार्यालय का पता]' : '[Office Address, City, PIN]');
    const subject = rtiSubject.value.trim() || (lang === 'hi' ? '[सूचना का विषय]' : '[Subject of Information Requested]');
    const feeType = getSelectedFeeType();
    const feeRef = feeRefInput.value.trim();
    const today = formatDate(lang);

    const validQuestions = questions
      .map((q) => q.trim())
      .filter(Boolean);

    const qBlock = validQuestions.length
      ? validQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n\n')
      : lang === 'hi'
        ? '1. [कृपया अपना प्रश्न यहाँ दर्ज करें]'
        : '1. [Please enter your specific question(s) here]';

    if (lang === 'hi') {
      let feeLine = '';
      if (feeType === 'bpl') {
        feeLine = `मैं गरीबी रेखा से नीचे (BPL) श्रेणी से संबंधित हूँ (कार्ड संख्या: ${feeRef || '[BPL कार्ड संख्या]'})। अतः सूचना का अधिकार अधिनियम, 2005 की धारा 7(5) के अंतर्गत आवेदन शुल्क से छूट हेतु BPL प्रमाण-पत्र की प्रति संलग्न है।`;
      } else if (feeType === 'online') {
        feeLine = `मैंने निर्धारित आवेदन शुल्क ₹10/- का भुगतान ऑनलाइन पोर्टल के माध्यम से कर दिया है (संदर्भ संख्या: ${feeRef || 'ऑनलाइन रसीद संलग्न'})।`;
      } else {
        feeLine = `आवेदन शुल्क के रूप में ₹10/- का इंडियन पोस्टल ऑर्डर / कोर्ट फीस स्टाम्प (संख्या: ${feeRef || '[IPO / रसीद संख्या]'}) इस आवेदन के साथ संलग्न है।`;
      }

      return `सेवा में,
जन सूचना अधिकारी (PIO),
${dept},
${officeAddr}

दिनांक: ${today}

विषय: सूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के अंतर्गत सूचना प्रदान करने हेतु आवेदन।

महोदय/महोदया,

सविनय निवेदन है कि मैं भारत का नागरिक हूँ और सूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के अंतर्गत निम्नलिखित बिंदुओं पर सूचना प्राप्त करना चाहता/चाहती हूँ:

विषय संदर्भ: ${subject}

वांछित सूचना का विवरण:
${qBlock}

शुल्क विवरण:
${feeLine}

कृपया उपरोक्त सूचना अधिनियम में निर्धारित 30 दिनों की समय-सीमा के भीतर मेरे निम्नलिखित पते पर उपलब्ध कराने की कृपा करें। यदि मांगी गई सूचना आपके कार्यालय से संबंधित नहीं है, तो कृपया धारा 6(3) के अंतर्गत इसे संबंधित लोक प्राधिकरण को 5 दिनों के भीतर अंतरित (Transfer) करें।

धन्यवाद।

भवदीय,

हस्ताक्षर: ___________________
नाम: ${name}
पता: ${address}${phone ? `\nमोबाइल: ${phone}` : ''}${email ? `\nईमेल: ${email}` : ''}`;
    }

    // English Format
    let feeLineEn = '';
    if (feeType === 'bpl') {
      feeLineEn = `I belong to the Below Poverty Line (BPL) category (Card No.: ${feeRef || '[BPL Card Number]'}). A copy of my BPL certificate is attached herewith for fee exemption under Section 7(5) of the RTI Act, 2005.`;
    } else if (feeType === 'online') {
      feeLineEn = `I have paid the prescribed application fee of ₹10/- through the official online portal (Reference No.: ${feeRef || 'Online Receipt Attached'}).`;
    } else {
      feeLineEn = `I am enclosing herewith an Indian Postal Order (IPO) / Demand Draft / Court Fee Stamp of ₹10/- (No.: ${feeRef || '[IPO / DD Number]'}) towards the prescribed RTI application fee.`;
    }

    return `To,
The Public Information Officer (PIO),
${dept},
${officeAddr}

Date: ${today}

Subject: Application under Section 6(1) of the Right to Information Act, 2005.

Sir / Madam,

I am a citizen of India and request you to kindly provide the following information under Section 6(1) of the Right to Information Act, 2005:

Matter / Subject: ${subject}

Particulars of Information Required:
${qBlock}

Application Fee Details:
${feeLineEn}

Kindly provide the above information within the statutory period of 30 days at my address mentioned below. If any part of the requested information pertains to another public authority, kindly transfer the application under Section 6(3) of the RTI Act, 2005 within 5 days under intimation to me.

Yours faithfully,

Signature: ___________________
Name: ${name}
Address: ${address}${phone ? `\nMobile: ${phone}` : ''}${email ? `\nEmail: ${email}` : ''}`;
  }

  function updatePreview() {
    letterPreview.textContent = generateLetterText();
  }

  function updateFeeLabel() {
    const feeType = getSelectedFeeType();
    const uiLang = window.getPortalLang ? window.getPortalLang() : 'en';

    if (feeType === 'bpl') {
      feeRefLabel.textContent = uiLang === 'hi' ? 'BPL कार्ड संख्या' : 'BPL Card Number';
      feeRefInput.placeholder = 'e.g., BPL-2024-88412';
    } else if (feeType === 'online') {
      feeRefLabel.textContent = uiLang === 'hi' ? 'ऑनलाइन भुगतान संदर्भ संख्या (वैकल्पिक)' : 'Online Payment Reference (Optional)';
      feeRefInput.placeholder = 'e.g., RTI/2026/99102';
    } else {
      feeRefLabel.textContent = uiLang === 'hi' ? 'IPO / स्टाम्प संख्या (वैकल्पिक)' : 'IPO / Stamp Number (Optional)';
      feeRefInput.placeholder = 'e.g., 45F 123456';
    }
    feeRefGroup.style.display = 'flex';
  }

  function applyTemplate(key) {
    const tplGroup = TEMPLATES[key];
    if (!tplGroup) return;

    const lang = letterLangSelect.value;
    const tpl = tplGroup[lang] || tplGroup.en;

    pioDept.value = tpl.pioDept;
    rtiSubject.value = tpl.subject;
    questions = [...tpl.questions];

    document.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.template === key);
    });

    renderQuestions();
    updatePreview();
  }

  // Event Listeners
  addQuestionBtn.addEventListener('click', () => {
    questions.push('');
    renderQuestions();
    updatePreview();
  });

  letterLangSelect.addEventListener('change', () => {
    renderQuestions();
    updatePreview();
  });

  form.addEventListener('input', updatePreview);

  document.querySelectorAll('input[name="feeType"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      updateFeeLabel();
      updatePreview();
    });
  });

  document.querySelectorAll('.chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.template;
      if (key === 'blank') {
        pioDept.value = '';
        rtiSubject.value = '';
        questions = [''];
        document.querySelectorAll('.chip-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderQuestions();
        updatePreview();
      } else {
        applyTemplate(key);
      }
    });
  });

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(letterPreview.textContent);
      window.showToast(
        window.getPortalLang() === 'hi'
          ? 'RTI आवेदन क्लिपबोर्ड पर कॉपी हो गया!'
          : 'RTI application copied to clipboard!'
      );
    } catch {
      window.showToast('Copy failed — please select and copy manually.');
    }
  });

  downloadBtn.addEventListener('click', () => {
    const blob = new Blob([letterPreview.textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'RTI-Application.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    window.showToast(
      window.getPortalLang() === 'hi'
        ? 'RTI-Application.txt डाउनलोड हो गई!'
        : 'Downloaded RTI-Application.txt!'
    );
  });

  printBtn.addEventListener('click', () => {
    window.print();
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    questions = [''];
    document.querySelectorAll('.chip-btn').forEach((b) => b.classList.remove('active'));
    document.querySelector('.chip-btn[data-template="blank"]')?.classList.add('active');
    renderQuestions();
    updateFeeLabel();
    updatePreview();
    window.showToast(
      window.getPortalLang() === 'hi' ? 'फॉर्म रीसेट हो गया।' : 'Form cleared.'
    );
  });

  window.addEventListener('portalLangChange', () => {
    updateFeeLabel();
  });

  // Init
  document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const tplParam = params.get('template');
    if (tplParam && TEMPLATES[tplParam]) {
      applyTemplate(tplParam);
    } else {
      renderQuestions();
      updatePreview();
    }
    updateFeeLabel();
  });
})();
