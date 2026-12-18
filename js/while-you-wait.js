/* While You Wait & School Help — Zero-PHI Client-Side Script (v2.0) */
(function () {
  "use strict";

  var COPY = {
    en: {
      docTitle: "While You Wait & School Help | Where to Start Finder",
      backLink: "\u2190 Back to Where to Start Finder",
      langToggle: "Español",
      langToggleAria: "Switch language to Spanish",
      pageTitle: "While You Wait & School Help",
      pageSubtitle: "Practical everyday communication ideas, appointment prep, and public school resources for families.",
      bannerStrong: "General Information Only:",
      bannerText: "Everything on this page is general, publicly available educational information to help families feel prepared. It is not medical advice, speech therapy, legal advice, or a substitute for an evaluation by a licensed professional.",
      tabWait: "1. While You Wait",
      tabPrep: "2. Evaluation Prep",
      tabSchool: "3. School & Age-3 Help",

      waitHeading: "Everyday Communication Habits",
      waitIntro: "Waiting for an appointment can feel frustrating. Choose your child's age group below for simple, everyday ways to encourage communication during routines you already do.",
      ageLabels: {
        "0-3": "Ages 0–3 (Early Communicators)",
        "3-5": "Ages 3–5 (Preschoolers)",
        "school": "School-Age Children"
      },
      habits: {
        "0-3": [
          { title: "Pause for five seconds", desc: "After asking a question or making a comment, silently count to five before jumping in. Giving extra time invites a child to respond with a sound, gesture, or word." },
          { title: "Offer two visible choices", desc: 'Instead of yes/no questions ("Do you want milk?"), hold up two items and name them ("Milk or water?").' },
          { title: "Narrate everyday routines", desc: 'Talk simply about what your child is doing during bath time, meals, or getting dressed ("Wash hands," "Big splash") instead of quizzing them with questions like "What color is that?"' },
          { title: "Model and expand", desc: 'If your child says one word ("ball"), repeat it back and add one word ("big ball" or "roll ball") without asking them to repeat you.' }
        ],
        "3-5": [
          { title: "Follow their lead during play", desc: "Sit at eye level and join what they are already interested in, commenting on what they build or pretend." },
          { title: "Read together interactively", desc: 'Point to pictures, wonder aloud ("I wonder where the dog is going?"), and let your child turn pages or finish familiar rhymes.' },
          { title: "Keep listening environments clear", desc: "Turn down background TV or music during conversations, face your child with light on your face, and get their attention before giving directions." },
          { title: "Repeat clearly instead of correcting", desc: 'If a word comes out unclear, respond naturally using the clear version ("Yes, that is a big truck!") so they hear the model without feeling pressured.' }
        ],
        "school": [
          { title: "Break directions into small steps", desc: "Give one or two steps at a time and check in gently rather than stacking long instructions." },
          { title: "Use open-ended check-ins", desc: 'Swap "How was school?" for specific prompts like "What was the funniest thing that happened today?"' },
          { title: "Protect quiet conversation time", desc: "Build in a few minutes of distraction-free talking during car rides, walks, or dinner." },
          { title: "Note listening fatigue", desc: 'If your child seems extra tired after school or frequently asks "what?", jot down when and where it happens to share at your evaluation.' }
        ]
      },
      waitSourcesTitle: "Learn more from accredited public sources:",
      srcAshaMilestones: "ASHA Developmental Milestones (Birth to 5 Years) — American Speech-Language-Hearing Association",
      srcAshaDev: "ASHA Typical Speech & Language Development — Tips for early childhood through elementary school",
      srcCdcEarly: 'CDC "Learn the Signs. Act Early." — Free developmental milestone checklists and parent guides',

      hearingCardHeading: "Hearing Checks & Early 1-3-6 Benchmarks",
      hearingSpeechTitle: "Speech services and full hearing evaluations go hand in hand",
      hearingSpeechDesc: "Even if your child passed a newborn or school hearing screening, families receiving or waiting for speech services may want to consider a comprehensive audiological evaluation. It is common for children to pass an early screening and still have hearing changes or mild hearing loss that affects speech and language.",
      ehdiHeading: "Newborn & Early Hearing Benchmarks (1-3-6)",
      ehdiIntro: "National Early Hearing Detection and Intervention (EHDI) benchmarks help families act promptly if a baby does not pass a hearing screening or is not meeting hearing and communication milestones:",
      thEhdiAge: "Benchmark",
      thEhdiGoal: "What It Means",
      ehdi1Age: "By 1 Month of Age",
      ehdi1Desc: "Complete a newborn hearing screening (usually before leaving the hospital, or shortly after birth).",
      ehdi3Age: "By 3 Months of Age",
      ehdi3Desc: "If a baby does not pass screening, complete a comprehensive diagnostic hearing evaluation with a pediatric audiologist.",
      ehdi6Age: "By 6 Months of Age",
      ehdi6Desc: "If hearing loss is identified, begin early intervention services promptly so communication support starts early.",
      hearingSourcesTitle: "Find pediatric audiology services & hearing resources:",
      srcEhdiPals: "EHDI-PALS — National directory to find pediatric audiology clinics and hearing services",
      srcAshaHearing: "ASHA Hearing & Balance Public Resources — American Speech-Language-Hearing Association",

      prepHeading: "Optional Ideas to Help You Prepare",
      prepIntro: "You do not need to do all of these—use whichever ideas feel helpful for your family. Checkboxes work only on your screen right now and are never saved.",
      prepItems: [
        { title: "Capture a quick home video:", desc: "Consider recording one or two short phone videos (30–60 seconds) of your child playing, talking, or interacting at home, since many children are quieter in a new clinic setting." },
        { title: "Jot down a few examples:", desc: "Note 5 to 10 words, sounds, or gestures your child uses regularly—plus any skills they seem to have stopped using." },
        { title: "Gather ear, hearing, and family history if handy:", desc: "Bring notes on newborn hearing screenings, previous hearing evaluations, middle ear history (ear infections, fluid, or ear tubes), and any family history of hearing loss or developmental delays." },
        { title: "Bring existing plans or caregiver notes:", desc: "If your child has an existing educational plan (IFSP, IEP, or 504 Plan) or notes from daycare or teachers, having a copy can help the clinician see the full picture." },
        { title: "Pack a comfort item:", desc: "A favorite small toy or snack can help your child settle in during the visit." }
      ],
      questionsHeading: "Questions You Might Consider Asking",
      questionsIntro: "Feel free to pick one or two that fit your child's visit:",
      questions: [
        "What is the next step, who should I contact, and when should that happen?",
        "What are one or two simple things we can focus on at home between visits?",
        "Based on what you see today, would you recommend checking in with our local school district as well?",
        "Should we also consider a comprehensive hearing evaluation with a pediatric audiologist?"
      ],
      prepSourcesTitle: "Accredited public resources on speech & hearing evaluations:",
      srcPrepEhdiPals: "EHDI-PALS — Find pediatric audiology clinics and hearing services near you",
      srcPrepAsha: "ASHA Public Speech, Language & Hearing Resources",
      srcPrepCdc: "CDC Learn the Signs. Act Early. — Concerned About Your Child's Development?",

      letterHeading: "Written School Evaluation Request Starter",
      letterIntro: "Public school districts offer free speech, language, and hearing evaluations for eligible children starting at age 3—even if your child is not yet enrolled in kindergarten. You can use this optional message starter to reach out to your local school or district special education office.",
      privacyStrong: "Zero-PHI Privacy Guarantee:",
      privacyText: "Nothing you type below is saved, tracked, or sent anywhere. It stays strictly on your screen and disappears when you close this tab or click Clear Form. This is a general communication template, not legal advice.",
      lblParentName: "Your Name (Parent / Guardian)",
      phParentName: "e.g., Jordan Smith",
      lblChildName: "Child's Name",
      phChildName: "e.g., Alex Smith",
      lblChildDob: "Child's Date of Birth",
      lblSchoolDistrict: "School District or School Name",
      phSchoolDistrict: "e.g., Local Public School District",
      lblContactInfo: "Best Phone Number or Email",
      phContactInfo: "e.g., (555) 123-4567 or email",
      lblConcerns: "Areas you would like the school team to look at (optional):",
      cbLabels: {
        speech: "Speech sounds / clarity",
        words: "Understanding or using words",
        fluency: "Stuttering / fluency",
        hearing: "Hearing / listening"
      },
      letterPreviewLabelEn: "Message Preview (English)",
      letterPreviewLabelEs: "Message Preview (Spanish)",
      switchLetterToEs: "Switch letter to Spanish",
      switchLetterToEn: "Switch letter to English",
      btnCopy: "Copy Message",
      btnPrint: "Print / Save as PDF",
      btnClear: "Clear Form",
      statusCopied: "Message copied to clipboard.",
      statusCopyFallback: "Select the message text above to copy.",
      statusCleared: "Form cleared.",
      schoolSourcesTitle: "Official public education resources:",
      srcDeseParent: "Missouri DESE Office of Special Education — Information for Parents & Families",
      srcOutOfState: 'Outside Missouri? Visit your state Department of Education website and search for "Special Education" or "Child Find."',

      acronymHeading: "Plain-English Acronym Guide",
      acronymIntro: "Tap any term you hear in clinic or school meetings for a plain-English overview.",
      acronyms: {
        firststeps: "Missouri's early intervention program for children from birth to age 3 with developmental delays or disabilities.",
        ifsp: "The written plan used in First Steps that outlines goals and supports for children under age 3 and their families.",
        ecse: "Public school district services available for eligible children ages 3 to 5.",
        iep: "A written education plan created by a public school team and parents for an eligible student.",
        plan504: "A school plan that provides classroom accommodations (such as preferential seating or extra time) for a child with a health or learning need.",
        slp: "A licensed specialist who evaluates and treats speech, language, social communication, and swallowing needs.",
        audio: "A specialist who evaluates hearing, and the chart used to show hearing test results.",
        ehdi: "Early Hearing Detection and Intervention — the national 1-3-6 goal to screen hearing by 1 month, diagnose by 3 months, and start early intervention by 6 months."
      },

      transitionHeading: "Age-3 Transition Overview (Missouri First Steps to School)",
      transitionIntro: "If your child receives early intervention before age 3, here is how the transition to public school services generally unfolds in Missouri. Program names and timelines may vary in other states.",
      thTimeframe: "General Timeframe",
      thHappens: "What Typically Happens",
      tr1Time: "6 to 9 Months Before Age 3",
      tr1Desc: "Talk with your First Steps Service Coordinator about upcoming transition planning and what options exist after age 3.",
      tr2Time: "At Least 90 Days Before Age 3",
      tr2Desc: "A transition conference with your local school district is typically planned so your family can learn about Early Childhood Special Education (ECSE) and community options.",
      tr3Time: "Before the 3rd Birthday",
      tr3Desc: "If you choose to pursue a school evaluation, signing consent promptly helps the school team review eligibility and plan next steps smoothly.",
      transitionSourcesTitle: "Official Missouri early childhood transition resources:",
      srcDeseFs: "Missouri DESE First Steps Program (includes Transition from First Steps to ECSE guidance)",
      srcDeseEcse: "Missouri DESE Early Childhood Special Education (ECSE)",
      footerText: "Zero-PHI Informational Resource \u2022 No personal information is collected or stored on this site."
    },

    es: {
      docTitle: "Mientras espera y ayuda escolar | Guía de Inicio",
      backLink: "\u2190 Volver a la Guía de Inicio",
      langToggle: "English",
      langToggleAria: "Cambiar el idioma a inglés",
      pageTitle: "Mientras espera y ayuda escolar",
      pageSubtitle: "Ideas prácticas de comunicación diaria, preparación para citas y recursos de escuelas públicas para familias.",
      bannerStrong: "Solo información general:",
      bannerText: "Todo en esta página es información educativa general y pública para ayudar a las familias a sentirse preparadas. No es consejo médico, terapia del habla, asesoría legal ni sustituye una evaluación por un profesional con licencia.",
      tabWait: "1. Mientras espera",
      tabPrep: "2. Preparación",
      tabSchool: "3. Escuela y transición (3 años)",

      waitHeading: "Hábitos diarios de comunicación",
      waitIntro: "Esperar una cita puede ser frustrante. Elija el grupo de edad de su hijo(a) para ver ideas sencillas y cotidianas que fomentan la comunicación durante sus rutinas diarias.",
      ageLabels: {
        "0-3": "0 a 3 años (Primeras palabras)",
        "3-5": "3 a 5 años (Preescolar)",
        "school": "Edad escolar"
      },
      habits: {
        "0-3": [
          { title: "Haga una pausa de cinco segundos", desc: "Después de hacer una pregunta o un comentario, cuente mentalmente hasta cinco antes de hablar de nuevo. Dar tiempo extra invita a su hijo(a) a responder con un sonido, gesto o palabra." },
          { title: "Ofrezca dos opciones visibles", desc: 'En lugar de preguntas de sí o no ("¿Quieres leche?"), muestre dos objetos y nómbrelos ("¿Leche o agua?").' },
          { title: "Narre las rutinas diarias", desc: 'Hable de forma sencilla sobre lo que su hijo(a) está haciendo durante el baño, las comidas o al vestirse ("Lavar manos", "Gran chapoteo") en lugar de hacer preguntas tipo examen como "¿Qué color es ese?".' },
          { title: "Modele y amplíe", desc: 'Si su hijo(a) dice una palabra ("pelota"), repítala agregando una palabra más ("pelota grande" o "rodar pelota") sin pedirle que lo repita.' }
        ],
        "3-5": [
          { title: "Siga su iniciativa al jugar", desc: "Siéntese a la altura de sus ojos y únase a lo que ya le interesa, comentando sobre lo que construye o imagina." },
          { title: "Lean juntos de forma interactiva", desc: 'Señale las imágenes, haga preguntas abiertas ("¿A dónde irá el perrito?") y deje que su hijo(a) pase las páginas o complete rimas conocidas.' },
          { title: "Mantenga un ambiente claro para escuchar", desc: "Baje el volumen de la televisión o la música al conversar, mire a su hijo(a) de frente con buena luz en su rostro y llame su atención antes de darle indicaciones." },
          { title: "Repita con claridad en lugar de corregir", desc: 'Si una palabra no se entiende bien, responda de forma natural usando la palabra clara ("¡Sí, ese es un camión grande!") para que escuche el modelo sin sentirse presionado(a).' }
        ],
        "school": [
          { title: "Divida las indicaciones en pasos pequeños", desc: "Dé uno o dos pasos a la vez y verifique con calma en lugar de dar instrucciones muy largas." },
          { title: "Use preguntas abiertas para conversar", desc: 'Cambie "¿Cómo te fue en la escuela?" por preguntas específicas como "¿Qué fue lo más divertido que pasó hoy?".' },
          { title: "Proteja momentos tranquilos para hablar", desc: "Reserve unos minutos de conversación sin distracciones durante los viajes en auto, caminatas o la cena." },
          { title: "Observe el cansancio al escuchar", desc: 'Si su hijo(a) parece muy cansado(a) después de la escuela o pregunta "¿qué?" con frecuencia, anote cuándo y dónde ocurre para compartirlo en su evaluación.' }
        ]
      },
      waitSourcesTitle: "Aprenda más en fuentes públicas acreditadas (sitios oficiales):",
      srcAshaMilestones: "ASHA — Hitos del desarrollo (nacimiento a 5 años) (en inglés)",
      srcAshaDev: "ASHA — Desarrollo típico del habla y el lenguaje (en inglés)",
      srcCdcEarly: 'CDC "Aprenda los signos. Reaccione pronto." — Listas gratuitas de indicadores del desarrollo',

      hearingCardHeading: "Evaluaciones de audición y metas tempranas 1-3-6",
      hearingSpeechTitle: "Los servicios del habla y la evaluación auditiva completa van de la mano",
      hearingSpeechDesc: "Incluso si su hijo(a) pasó la prueba auditiva de recién nacido o una revisión escolar, las familias que reciben o esperan servicios del habla pueden considerar una evaluación audiológica completa. Es muy común que un niño pase una prueba temprana y aun así presente cambios o pérdida auditiva que afecte el habla y el lenguaje.",
      ehdiHeading: "Metas de detección auditiva temprana (1-3-6)",
      ehdiIntro: "Las metas nacionales de Detección e Intervención Auditiva Temprana (EHDI) ayudan a las familias a actuar a tiempo si un bebé no pasa la prueba auditiva o no alcanza los hitos esperados:",
      thEhdiAge: "Meta",
      thEhdiGoal: "Qué significa",
      ehdi1Age: "Antes de 1 mes de edad",
      ehdi1Desc: "Completar la prueba de audición del recién nacido (por lo general antes de salir del hospital o poco después de nacer).",
      ehdi3Age: "Antes de los 3 meses",
      ehdi3Desc: "Si el bebé no pasa la prueba, realizar una evaluación audiológica diagnóstica completa con un audiólogo pediátrico.",
      ehdi6Age: "Antes de los 6 meses",
      ehdi6Desc: "Si se identifica pérdida auditiva, iniciar servicios de intervención temprana para apoyar la comunicación desde el principio.",
      hearingSourcesTitle: "Encuentre servicios de audiología pediátrica y recursos de audición:",
      srcEhdiPals: "EHDI-PALS — Directorio nacional para encontrar clínicas de audiología pediátrica (en inglés)",
      srcAshaHearing: "ASHA — Recursos públicos de audición y equilibrio (en inglés)",

      prepHeading: "Ideas opcionales para ayudarle a prepararse",
      prepIntro: "No necesita hacer todo esto: use solo las ideas que sean útiles para su familia. Las casillas funcionan solo en su pantalla ahora mismo y nunca se guardan.",
      prepItems: [
        { title: "Grabe un video corto en casa:", desc: "Considere grabar uno o dos videos cortos en su teléfono (30 a 60 segundos) de su hijo(a) jugando, hablando o interactuando en casa, ya que muchos niños hablan menos en una clínica nueva." },
        { title: "Anote algunos ejemplos:", desc: "Escriba de 5 a 10 palabras, sonidos o gestos que su hijo(a) usa con regularidad, además de cualquier habilidad que parezca haber dejado de usar." },
        { title: "Reúna el historial auditivo y familiar si lo tiene a la mano:", desc: "Lleve notas de la prueba auditiva de recién nacido, evaluaciones de audición previas, historial del oído medio (infecciones de oído, líquido o tubitos) y cualquier antecedente familiar de pérdida auditiva o retrasos en el desarrollo." },
        { title: "Lleve planes escolares o notas de cuidadores:", desc: "Si su hijo(a) ya tiene un plan educativo (IFSP, IEP o Plan 504) o comentarios de la guardería o maestros, llevar una copia ayuda al especialista a ver el panorama completo." },
        { title: "Empaque algo que le dé tranquilidad:", desc: "Un juguete pequeño favorito o un bocadillo puede ayudar a su hijo(a) a sentirse cómodo(a) durante la visita." }
      ],
      questionsHeading: "Preguntas que podría considerar hacer",
      questionsIntro: "Puede elegir una o dos que se ajusten a la cita de su hijo(a):",
      questions: [
        "¿Cuál es el siguiente paso, con quién debo comunicarme y cuándo debería suceder?",
        "¿Cuáles son una o dos cosas sencillas en las que podemos enfocarnos en casa entre visitas?",
        "Según lo que ve hoy, ¿nos recomendaría comunicarnos también con nuestro distrito escolar local?",
        "¿Deberíamos considerar también una evaluación auditiva completa con un audiólogo pediátrico?"
      ],
      prepSourcesTitle: "Recursos públicos acreditados sobre evaluaciones del habla y la audición:",
      srcPrepEhdiPals: "EHDI-PALS — Encuentre clínicas de audiología pediátrica y servicios de audición (en inglés)",
      srcPrepAsha: "ASHA — Recursos públicos de habla, lenguaje y audición (en inglés)",
      srcPrepCdc: 'CDC "Aprenda los signos. Reaccione pronto." — ¿Le preocupa el desarrollo de su hijo(a)?',

      letterHeading: "Borrador de solicitud escrita de evaluación escolar",
      letterIntro: "Los distritos escolares públicos ofrecen evaluaciones gratuitas de habla, lenguaje y audición para niños elegibles a partir de los 3 años, incluso si su hijo(a) aún no asiste al kínder. Puede usar este borrador opcional para comunicarse con su escuela local o la oficina de educación especial del distrito.",
      privacyStrong: "Garantía de privacidad (Cero PHI):",
      privacyText: "Nada de lo que escriba abajo se guarda, rastrea ni envía a ningún lugar. Permanece únicamente en su pantalla y desaparece al cerrar esta pestaña o hacer clic en Borrar formulario. Esta es una plantilla general de comunicación, no asesoría legal.",
      lblParentName: "Su nombre (Padre / Madre / Tutor)",
      phParentName: "ej., María López",
      lblChildName: "Nombre del niño(a)",
      phChildName: "ej., Mateo López",
      lblChildDob: "Fecha de nacimiento del niño(a)",
      lblSchoolDistrict: "Distrito escolar o nombre de la escuela",
      phSchoolDistrict: "ej., Distrito Escolar Público Local",
      lblContactInfo: "Mejor número de teléfono o correo electrónico",
      phContactInfo: "ej., (555) 123-4567 o correo electrónico",
      lblConcerns: "Áreas que le gustaría que el equipo escolar revise (opcional):",
      cbLabels: {
        speech: "Sonidos del habla / claridad",
        words: "Comprensión o uso de palabras",
        fluency: "Tartamudez / fluidez",
        hearing: "Audición / escucha"
      },
      letterPreviewLabelEn: "Vista previa del mensaje (Inglés — lista para enviar a la escuela)",
      letterPreviewLabelEs: "Vista previa del mensaje (Español)",
      switchLetterToEs: "Cambiar carta a español",
      switchLetterToEn: "Cambiar carta a inglés",
      btnCopy: "Copiar mensaje",
      btnPrint: "Imprimir / Guardar PDF",
      btnClear: "Borrar formulario",
      statusCopied: "Mensaje copiado al portapapeles.",
      statusCopyFallback: "Seleccione el texto arriba para copiarlo.",
      statusCleared: "Formulario borrado.",
      schoolSourcesTitle: "Recursos oficiales de educación pública:",
      srcDeseParent: "Oficina de Educación Especial de Missouri DESE — Información para padres y familias (en inglés)",
      srcOutOfState: '¿Vive fuera de Missouri? Visite el sitio web del Departamento de Educación de su estado y busque "Special Education" o "Child Find".',

      acronymHeading: "Guía de siglas en lenguaje sencillo",
      acronymIntro: "Toque cualquier término que escuche en la clínica o en reuniones escolares para ver una explicación sencilla.",
      acronyms: {
        firststeps: "Programa de intervención temprana de Missouri para niños desde el nacimiento hasta los 3 años con retrasos en el desarrollo o discapacidades.",
        ifsp: "Plan escrito utilizado en First Steps que describe metas y apoyos para niños menores de 3 años y sus familias.",
        ecse: "Servicios del distrito escolar público disponibles para niños elegibles de 3 a 5 años.",
        iep: "Plan educativo escrito creado por un equipo de la escuela pública y los padres para un estudiante elegible.",
        plan504: "Plan escolar que brinda adaptaciones en el salón de clases (como asientos preferenciales o tiempo adicional) para un niño con una necesidad médica o de aprendizaje.",
        slp: "Patólogo(a) del habla y el lenguaje: especialista con licencia que evalúa y trata necesidades del habla, lenguaje, comunicación social y deglución.",
        audio: "Audiólogo(a) / Audiograma: especialista que evalúa la audición, y la gráfica que muestra los resultados de la prueba auditiva.",
        ehdi: "Detección e Intervención Auditiva Temprana: la meta nacional 1-3-6 de evaluar la audición antes de 1 mes, diagnosticar antes de los 3 meses e iniciar intervención temprana antes de los 6 meses."
      },

      transitionHeading: "Resumen de la transición a los 3 años (de First Steps a la escuela en Missouri)",
      transitionIntro: "Si su hijo(a) recibe intervención temprana antes de los 3 años, así es como generalmente ocurre la transición a los servicios escolares públicos en Missouri. Los nombres de los programas y los plazos pueden variar en otros estados.",
      thTimeframe: "Plazo general",
      thHappens: "Qué suele ocurrir",
      tr1Time: "6 a 9 meses antes de cumplir 3 años",
      tr1Desc: "Hable con su Coordinador(a) de Servicios de First Steps sobre la planificación de la transición y las opciones disponibles después de los 3 años.",
      tr2Time: "Al menos 90 días antes de cumplir 3 años",
      tr2Desc: "Por lo general se programa una reunión de transición con su distrito escolar local para que su familia conozca Educación Especial para la Primera Infancia (ECSE) y otras opciones comunitarias.",
      tr3Time: "Antes del 3.er cumpleaños",
      tr3Desc: "Si decide solicitar una evaluación escolar, firmar el consentimiento a tiempo ayuda al equipo escolar a revisar la elegibilidad y planear los siguientes pasos sin interrupciones.",
      transitionSourcesTitle: "Recursos oficiales de transición temprana en Missouri:",
      srcDeseFs: "Programa First Steps de Missouri DESE (incluye guía de transición a ECSE) (en inglés)",
      srcDeseEcse: "Educación Especial para la Primera Infancia (ECSE) de Missouri DESE (en inglés)",
      footerText: "Recurso informativo Cero PHI \u2022 No se recopila ni guarda información personal en este sitio."
    }
  };

  var CONCERN_TEXT = {
    en: {
      speech: "speech sounds and clarity",
      words: "understanding or using words",
      fluency: "stuttering or speech fluency",
      hearing: "hearing or listening"
    },
    es: {
      speech: "sonidos del habla y claridad",
      words: "comprensión o uso de palabras",
      fluency: "tartamudez o fluidez del habla",
      hearing: "audición o escucha"
    }
  };

  var currentLang = "en";
  var letterLang = "en";
  var currentAge = "0-3";

  function el(id) {
    return document.getElementById(id);
  }

  function initLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var urlLang = params.get("lang");
      if (urlLang === "es" || urlLang === "en") {
        currentLang = urlLang;
      } else if (navigator.language && navigator.language.toLowerCase().indexOf("es") === 0) {
        currentLang = "es";
      }
      letterLang = currentLang;
    } catch (e) {
      currentLang = "en";
      letterLang = "en";
    }
  }

  function renderHabits() {
    var listEl = el("habit-list");
    listEl.textContent = "";
    var items = COPY[currentLang].habits[currentAge] || [];
    items.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "habit-item";
      var strong = document.createElement("strong");
      strong.textContent = item.title;
      var span = document.createElement("span");
      span.textContent = item.desc;
      li.appendChild(strong);
      li.appendChild(span);
      listEl.appendChild(li);
    });
  }

  function formatDateInput(isoStr, lang) {
    if (!isoStr) return lang === "es" ? "[Fecha de nacimiento]" : "[Child's Date of Birth]";
    var parts = isoStr.split("-");
    if (parts.length !== 3) return isoStr;
    return parts[1] + "/" + parts[2] + "/" + parts[0];
  }

  function formatToday(lang) {
    return new Date().toLocaleDateString(lang === "es" ? "es-US" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  function formatList(items, lang) {
    if (items.length <= 1) return items[0] || "";
    var conj = lang === "es" ? " y " : " and ";
    if (items.length === 2) return items[0] + conj + items[1];
    var sep = lang === "es" ? " y " : ", and ";
    return items.slice(0, -1).join(", ") + sep + items[items.length - 1];
  }

  function updateLetterPreview() {
    var t = COPY[currentLang];
    el("letter-preview-label").textContent =
      letterLang === "en" ? t.letterPreviewLabelEn : t.letterPreviewLabelEs;
    el("letter-lang-toggle").textContent =
      letterLang === "en" ? t.switchLetterToEs : t.switchLetterToEn;

    var parentName = el("parentName").value.trim() || (letterLang === "es" ? "[Su nombre]" : "[Your Name]");
    var childName = el("childName").value.trim() || (letterLang === "es" ? "[Nombre del niño(a)]" : "[Child's Name]");
    var childDob = formatDateInput(el("childDob").value, letterLang);
    var district = el("schoolDistrict").value.trim() || (letterLang === "es" ? "[Distrito escolar o escuela]" : "[School District or School Name]");
    var contact = el("contactInfo").value.trim() || (letterLang === "es" ? "[Su teléfono o correo electrónico]" : "[Your Phone Number or Email]");

    var concernBoxes = document.querySelectorAll(".concern-cb");
    var selectedConcerns = [];
    concernBoxes.forEach(function (cb) {
      if (cb.checked) selectedConcerns.push(CONCERN_TEXT[letterLang][cb.dataset.key]);
    });

    var lines;
    if (letterLang === "es") {
      var concernLineEs = selectedConcerns.length > 0
        ? "En particular, tenemos preguntas o inquietudes relacionadas con: " + formatList(selectedConcerns, "es") + "."
        : "Agradeceríamos la oportunidad de conversar sobre nuestras preguntas acerca del desarrollo del habla, el lenguaje o la audición.";
      lines = [
        formatToday("es"),
        "",
        "A la Dirección de Educación Especial / Dirección Escolar,",
        district,
        "",
        "Asunto: Solicitud de información sobre una evaluación de habla, lenguaje o audición",
        "",
        "Estimado equipo escolar,",
        "",
        "Le escribo como padre/madre o tutor(a) de " + childName + " (Fecha de nacimiento: " + childDob + "). " + concernLineEs,
        "",
        "Quisiera solicitar una evaluación escolar para determinar si " + childName + " puede ser elegible para recibir servicios de habla, lenguaje o audición a través del distrito. Por favor indíqueme los próximos pasos y cualquier formulario de consentimiento que deba firmar para iniciar el proceso.",
        "",
        "Puede comunicarse conmigo al: " + contact,
        "",
        "Muchas gracias por su tiempo y ayuda.",
        "",
        "Atentamente,",
        parentName
      ];
    } else {
      var concernLineEn = selectedConcerns.length > 0
        ? "In particular, we have noticed questions or concerns related to " + formatList(selectedConcerns, "en") + "."
        : "We would appreciate the opportunity to discuss our questions regarding speech, language, or hearing development.";
      lines = [
        formatToday("en"),
        "",
        "To the Director of Special Education / School Principal,",
        district,
        "",
        "Subject: Request for Information About a Speech, Language, or Hearing Evaluation",
        "",
        "Hello,",
        "",
        "I am writing as the parent/guardian of " + childName + " (Date of Birth: " + childDob + "). " + concernLineEn,
        "",
        "I would like to request a school evaluation to determine whether " + childName + " may be eligible for speech, language, or hearing services through the district. Please let me know the next steps and any consent forms I need to sign to get the process started.",
        "",
        "You can reach me at: " + contact,
        "",
        "Thank you for your time and help.",
        "",
        "Sincerely,",
        parentName
      ];
    }

    el("letter-print-area").textContent = lines.join("\n");
  }

  function applyLanguage() {
    var t = COPY[currentLang];
    document.documentElement.lang = currentLang;
    document.title = t.docTitle;

    el("back-link").textContent = t.backLink;
    el("back-link").href = currentLang === "es" ? "./index.html?lang=es" : "./index.html";
    el("lang-toggle").textContent = t.langToggle;
    el("lang-toggle").setAttribute("aria-label", t.langToggleAria);
    el("page-title").textContent = t.pageTitle;
    el("page-subtitle").textContent = t.pageSubtitle;
    el("banner-strong").textContent = t.bannerStrong;
    el("banner-text").textContent = t.bannerText;

    el("tab-wait").textContent = t.tabWait;
    el("tab-prep").textContent = t.tabPrep;
    el("tab-school").textContent = t.tabSchool;

    // Tab 1: Habits
    el("wait-heading").textContent = t.waitHeading;
    el("wait-intro").textContent = t.waitIntro;
    el("age-btn-0-3").textContent = t.ageLabels["0-3"];
    el("age-btn-3-5").textContent = t.ageLabels["3-5"];
    el("age-btn-school").textContent = t.ageLabels["school"];
    renderHabits();
    el("wait-sources-title").textContent = t.waitSourcesTitle;
    el("src-asha-milestones").textContent = t.srcAshaMilestones;
    el("src-asha-dev").textContent = t.srcAshaDev;
    el("src-cdc-early").textContent = t.srcCdcEarly;

    // Tab 1: Hearing & 1-3-6 Card
    el("hearing-card-heading").textContent = t.hearingCardHeading;
    el("hearing-speech-title").textContent = t.hearingSpeechTitle;
    el("hearing-speech-desc").textContent = t.hearingSpeechDesc;
    el("ehdi-heading").textContent = t.ehdiHeading;
    el("ehdi-intro").textContent = t.ehdiIntro;
    el("th-ehdi-age").textContent = t.thEhdiAge;
    el("th-ehdi-goal").textContent = t.thEhdiGoal;
    el("ehdi-1-age").textContent = t.ehdi1Age;
    el("ehdi-1-desc").textContent = t.ehdi1Desc;
    el("ehdi-3-age").textContent = t.ehdi3Age;
    el("ehdi-3-desc").textContent = t.ehdi3Desc;
    el("ehdi-6-age").textContent = t.ehdi6Age;
    el("ehdi-6-desc").textContent = t.ehdi6Desc;
    el("hearing-sources-title").textContent = t.hearingSourcesTitle;
    el("src-ehdi-pals").textContent = t.srcEhdiPals;
    el("src-asha-hearing").textContent = t.srcAshaHearing;

    // Tab 2: Evaluation Prep
    el("prep-heading").textContent = t.prepHeading;
    el("prep-intro").textContent = t.prepIntro;
    t.prepItems.forEach(function (item, idx) {
      el("prep-item-" + (idx + 1) + "-title").textContent = item.title;
      el("prep-item-" + (idx + 1) + "-desc").textContent = item.desc;
    });
    el("questions-heading").textContent = t.questionsHeading;
    el("questions-intro").textContent = t.questionsIntro;
    var qList = el("question-list");
    qList.textContent = "";
    t.questions.forEach(function (q) {
      var li = document.createElement("li");
      li.textContent = q;
      qList.appendChild(li);
    });
    el("prep-sources-title").textContent = t.prepSourcesTitle;
    el("src-prep-ehdi-pals").textContent = t.srcPrepEhdiPals;
    el("src-prep-asha").textContent = t.srcPrepAsha;
    el("src-prep-cdc").textContent = t.srcPrepCdc;

    // Tab 3: School & Age-3
    el("letter-heading").textContent = t.letterHeading;
    el("letter-intro").textContent = t.letterIntro;
    el("privacy-strong").textContent = t.privacyStrong;
    el("privacy-text").textContent = t.privacyText;

    el("lbl-parentName").textContent = t.lblParentName;
    el("parentName").placeholder = t.phParentName;
    el("lbl-childName").textContent = t.lblChildName;
    el("childName").placeholder = t.phChildName;
    el("lbl-childDob").textContent = t.lblChildDob;
    el("lbl-schoolDistrict").textContent = t.lblSchoolDistrict;
    el("schoolDistrict").placeholder = t.phSchoolDistrict;
    el("lbl-contactInfo").textContent = t.lblContactInfo;
    el("contactInfo").placeholder = t.phContactInfo;
    el("lbl-concerns").textContent = t.lblConcerns;

    el("cb-speech").textContent = t.cbLabels.speech;
    el("cb-words").textContent = t.cbLabels.words;
    el("cb-fluency").textContent = t.cbLabels.fluency;
    el("cb-hearing").textContent = t.cbLabels.hearing;

    el("copy-letter-btn").textContent = t.btnCopy;
    el("print-letter-btn").textContent = t.btnPrint;
    el("clear-form-btn").textContent = t.btnClear;

    el("school-sources-title").textContent = t.schoolSourcesTitle;
    el("src-dese-parent").textContent = t.srcDeseParent;
    el("src-out-of-state").textContent = t.srcOutOfState;

    el("acronym-heading").textContent = t.acronymHeading;
    el("acronym-intro").textContent = t.acronymIntro;
    el("acr-firststeps").textContent = t.acronyms.firststeps;
    el("acr-ifsp").textContent = t.acronyms.ifsp;
    el("acr-ecse").textContent = t.acronyms.ecse;
    el("acr-iep").textContent = t.acronyms.iep;
    el("acr-504").textContent = t.acronyms.plan504;
    el("acr-slp").textContent = t.acronyms.slp;
    el("acr-audio").textContent = t.acronyms.audio;
    el("acr-ehdi").textContent = t.acronyms.ehdi;

    el("transition-heading").textContent = t.transitionHeading;
    el("transition-intro").textContent = t.transitionIntro;
    el("th-timeframe").textContent = t.thTimeframe;
    el("th-happens").textContent = t.thHappens;
    el("tr-1-time").textContent = t.tr1Time;
    el("tr-1-desc").textContent = t.tr1Desc;
    el("tr-2-time").textContent = t.tr2Time;
    el("tr-2-desc").textContent = t.tr2Desc;
    el("tr-3-time").textContent = t.tr3Time;
    el("tr-3-desc").textContent = t.tr3Desc;
    el("transition-sources-title").textContent = t.transitionSourcesTitle;
    el("src-dese-fs").textContent = t.srcDeseFs;
    el("src-dese-ecse").textContent = t.srcDeseEcse;

    el("footer-text").textContent = t.footerText;

    updateLetterPreview();
  }

  function showStatus(msg) {
    var statusEl = el("form-status");
    statusEl.textContent = msg;
    setTimeout(function () {
      if (statusEl.textContent === msg) statusEl.textContent = "";
    }, 3000);
  }

  function init() {
    initLang();

    var tabButtons = document.querySelectorAll(".tab-btn");
    var tabPanels = document.querySelectorAll(".tab-panel");
    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        tabButtons.forEach(function (b) { b.setAttribute("aria-selected", "false"); });
        tabPanels.forEach(function (p) { p.classList.remove("active"); });
        btn.setAttribute("aria-selected", "true");
        var target = el(btn.getAttribute("aria-controls"));
        if (target) target.classList.add("active");
      });
    });

    var ageButtons = document.querySelectorAll(".age-btn");
    ageButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        ageButtons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        currentAge = btn.dataset.age;
        renderHabits();
      });
    });

    el("lang-toggle").addEventListener("click", function () {
      currentLang = currentLang === "en" ? "es" : "en";
      letterLang = currentLang;
      applyLanguage();
    });

    el("letter-lang-toggle").addEventListener("click", function () {
      letterLang = letterLang === "en" ? "es" : "en";
      updateLetterPreview();
    });

    ["parentName", "childName", "childDob", "schoolDistrict", "contactInfo"].forEach(function (id) {
      el(id).addEventListener("input", updateLetterPreview);
    });

    document.querySelectorAll(".concern-cb").forEach(function (cb) {
      cb.addEventListener("change", updateLetterPreview);
    });

    el("copy-letter-btn").addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(el("letter-print-area").textContent)
          .then(function () { showStatus(COPY[currentLang].statusCopied); })
          .catch(function () { showStatus(COPY[currentLang].statusCopyFallback); });
      } else {
        showStatus(COPY[currentLang].statusCopyFallback);
      }
    });

    el("print-letter-btn").addEventListener("click", function () {
      window.print();
    });

    el("clear-form-btn").addEventListener("click", function () {
      el("letter-form").reset();
      updateLetterPreview();
      showStatus(COPY[currentLang].statusCleared);
    });

    applyLanguage();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
