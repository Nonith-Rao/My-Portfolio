/* Résumé and portfolio answers. No request, visitor input or conversation is stored here.
   The caller can pass a returned topic back for short follow-up questions. */
(() => {
  'use strict';

  const email = 'nonithrao@icloud.com';
  const answer = (topic, text, links = [], suggestions = []) => ({topic, text, links, suggestions});
  const unknown = () => answer('unknown',
    'I can’t confirm that from Nonith’s résumé or portfolio. You can ask him directly at ' + email + '.',
    ['email', 'resume'], ['What has he built?', 'Where has he worked?']);

  function normalize(input) {
    return String(input ?? '').slice(0, 800).normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/c\+\+/g, 'c plus plus').replace(/c#/g, 'c sharp')
      .replace(/[^a-z0-9]+/g, ' ').trim()
      .replace(/\bs[vw]g ?for(?:ge|eg|g)\b|\bsvgf[o0]rge\b/g, 'svgforge')
      .replace(/\btrap ?cu[l1]t\b/g, 'trapcult')
      .replace(/\bwal ?nut ?folks?\b/g, 'walnut')
      .replace(/\b(?:github|git hub)\b/g, 'github')
      .replace(/\b(?:e mail|emial)\b/g, 'email')
      .replace(/\b(?:experiance|experince|experienc)\b/g, 'experience')
      .replace(/\b(?:projets|projetcs|porjects)\b/g, 'projects')
      .replace(/\b(?:skils|skillset)\b/g, 'skills')
      .replace(/\b(?:nonith?|noniht|nonithh|nonieth)\b/g, 'nonith');
  }

  // Match a named project before generic skills.
  const subjects = [
    ['svgforge', /\b(svgforge|svg forge|mcp|model context protocol|qwen\w*|ad sizes?|renders?|render engine|nearest neighbou?r|layered designs?|u2 net|u2net|sdxl|claude.*figma|figma.*claude)\b/],
    ['voice', /\b(voice|rag|speech|whisper|indic|indian languages|multilingual e5|retrieval augmented generation|grounded\w*|refusal guard|p95|vector search)\b/],
    ['biotech', /\b(bio ?tech\w*|pub ?med\w*|llama\w*|iphone|apple silicon|on device|faiss|tokens? per second|first token|medical llm|technical paper)\b/],
    ['metro', /\b(kochi|cochin|kmrl|metro|railway|trains?|smart india|sih|mappo|depot|reinforcement learning)\b/],
    ['walnut', /\b(walnut|folks group)\b/],
    ['trapcult', /\b(trapcult|booking\w*|artist management|whats ?app|text ?to ?sql|text2sql|plain english.*(?:queries|database|sql)|bots?)\b/],
    ['sam', /\b(sam|segment anything|vectori[sz]\w*|asset sorting|gpu|cpu)\b/],
    ['dsc', /\b(gdsc|gdgc|google (?:dsc|developer|student)|developer student|lead designer)\b/],
    ['clients', /\b(dallas|vidya|udc|all about anxiety|us clients?|clients?.*(?:us|usa|united states)|freelance|remote clients?)\b/]
  ];
  const stack = /\b(stack|built with|tools?|technolog\w*|frameworks?|libraries|using what|what did .* use|implementation|implement|under the hood)\b/;
  const more = /\b(more|elaborate|detail\w*|go on|break it down|how does it work|how did .*build|explain|deep dive)\b/;
  const speed = /\b(fast\w*|speed|time|latency|tokens?|slow|delay|performance|timing|p95|throughput)\b/;
  const results = /\b(outcome\w*|results?|accuracy|accurate|score\w*|benchmark\w*|performance|metrics?|numbers?|evaluate\w*|improve\w*|better|test\w*|impact|how well|how good)\b/;
  const when = /\b(when|dates?|timeline|since|start\w*|year)\b/;

  function project(topic, q) {
    const say = (text, links, suggestions) => answer(topic, text, links, suggestions);
    const lab = ['lab'];
    const work = ['experience'];
    switch (topic) {
      case 'svgforge': {
        const product = ['svgforge', 'projects'];
        if (/\b(claude|mcp|figma|plugin|model context protocol|connect\w*)\b/.test(q))
          return say('Nonith built an MCP server connecting Claude, SvgForge and a Figma plugin. The engine extracts layers and extends the background. The language model places each layer.', product, ['How did he evaluate SvgForge?']);
        if (/\b(renders|checks?|review\w*|graded|by hand|manually|how many designs)\b/.test(q))
          return say('Nonith ran automated checks on 341 designs and graded 1,237 renders by eye.', product, ['Which model won?']);
        if (results.test(q) || /\b(qwen\w*|beat|won|error|rules|model\w*|train\w*|nearest|lora|fine ?tun\w*|dataset)\b/.test(q))
          return say('Nonith fine-tuned Qwen3-4B with 4-bit LoRA in MLX. A nearest-neighbour model built from 67 designer ads beat it. Mean error was 0.0555 for the neighbour model and 0.0620 for the rules baseline.', product, ['How many renders did he review?']);
        if (speed.test(q) || when.test(q)) return unknown();
        if (stack.test(q) || more.test(q) || /\b(segment\w*|backgrounds?|diffusion|sdxl|u2 ?net)\b/.test(q))
          return say('Nonith used U2-Net for segmentation and tested Stable Diffusion 1.5 and SDXL for backgrounds. His MCP server connects Claude to SvgForge and a Figma plugin.', product, ['Which model won?', 'How does Claude place layers?']);
        return say('Nonith founded SvgForge, a live AI render engine that adapts one layered design to five ad sizes while keeping the proportions intact.', product, ['What stack?', 'How did he evaluate it?']);
      }
      case 'voice':
        if (/\b(which|what|list|name)\b.*\blanguages?\b|\b(hindi|tamil|telugu|kannada|english)\b/.test(q) && !/how many/.test(q))
          return say('The résumé says Voice RAG supports 14 Indic languages. It doesn’t list them individually. Nonith can confirm a specific language at ' + email + '.', ['email', 'lab']);
        if (/\b(ground\w*|refus\w*|accuracy|accurate|hallucinat\w*|reliable|score|evaluate\w*)\b/.test(q))
          return say('Nonith found that 87.5% of the evaluated answers were grounded. The refusal guard didn’t predict whether an answer was grounded.', lab, ['How fast was retrieval?']);
        if (speed.test(q) || results.test(q) || more.test(q) && !stack.test(q) || /\b(passages?|budget|search time)\b/.test(q))
          return say('Voice RAG searched about 39,000 passages locally. Its p95 retrieval time was 23 ms against a 200 ms budget. That measures retrieval alone.', lab, ['How grounded were the answers?']);
        if (when.test(q)) return unknown();
        return say('Nonith built a local voice search pipeline for 14 Indic languages. It uses Whisper for speech recognition, multilingual-e5 embeddings and exact vector search over about 39,000 passages.', lab, ['How fast was it?', 'How grounded were the answers?']);
      case 'biotech':
        if (speed.test(q) || /\b(iphone|apple silicon)\b/.test(q) && !results.test(q))
          return say('The biotech model ran on an iPhone at 27 tokens per second, with 227 ms to the first token.', lab, ['How did it score on PubMedQA?']);
        if (results.test(q) || /\b(pub ?med\w*|base model)\b/.test(q))
          return say('On held-out PubMedQA questions, the score rose from 64 to 68 out of 100 after Nonith’s team fine-tuned Llama 3.2 3B with 4-bit LoRA in MLX.', lab, ['How fast was it?']);
        if (when.test(q)) return unknown();
        if (more.test(q) || stack.test(q) || /\b(paper|stream\w*|retrieval|faiss|author\w*|research)\b/.test(q))
          return say('Nonith wrote the technical paper on the team’s LoRA and FAISS retrieval architecture and token streaming. They fine-tuned Llama 3.2 3B in MLX on PubMedQA.', lab, ['What was the score?', 'How fast was it?']);
        return say('Nonith worked in a team of three on an on-device biotechnology LLM for Apple silicon. They fine-tuned Llama 3.2 3B with 4-bit LoRA and ran it on an iPhone.', lab, ['What stack?', 'How fast was it?']);
      case 'metro':
        if (stack.test(q) || more.test(q) || /\b(rl|mappo|algorithm|simulator|reinforcement|planner|pytorch)\b/.test(q))
          return say('Nonith built the Kochi Metro scheduler with FastAPI, MongoDB and React. He uses a depot simulator to compare planners and is developing a multi-agent reinforcement learning planner with MAPPO and PyTorch.', lab, ['How many trains does it rank?']);
        if (speed.test(q)) return unknown();
        return say('Nonith’s Kochi Metro scheduler ranks 25 trains each night and explains each decision. It won the college-level round of Smart India Hackathon 2025.', lab, ['What stack?', 'How does the planner work?']);
      case 'sam':
        if (speed.test(q) || results.test(q) || when.test(q)) return unknown();
        if (stack.test(q) || more.test(q) || /\b(cpu|gpu|hardware|accelerat\w*)\b/.test(q))
          return say('The SAM pipeline detects the visitor’s CPU and GPU and assigns jobs accordingly. Nonith optimised it for the CPU and added GPU acceleration.', lab);
        return say('Nonith’s SAM Vision pipeline retrieves images from a database, segments individual objects, vectorizes them and sorts the assets into groups.', lab, ['How does it use the GPU?']);
      case 'trapcult':
        if (when.test(q)) return say('Nonith lists August 2026 for his co-founder and backend engineer role at Trapcult, an overseas project in South Asia.', ['trapcult', 'experience']);
        if (more.test(q) || stack.test(q) || /\b(sql|queries|plain english|database|text2sql)\b/.test(q))
          return say('At Trapcult, Nonith built a Text-to-SQL pipeline that turns plain-English questions into SQL over booking and operations data. He also connected the WhatsApp bots to the backend APIs and database.', ['trapcult', 'experience']);
        return say('Nonith co-founded Trapcult and worked on its backend. His WhatsApp bots answer artist and client questions, schedule shows and confirm bookings automatically.', ['trapcult', 'experience'], ['How does Text-to-SQL work?', 'When did he start?']);
      case 'resspro':
        return say('At Resspro, Nonith designed patient and appointment flows in Figma and built the iOS interface in SwiftUI.', work, ['Where did he work next?']);
      case 'walnut':
        if (/\b(design|creative|websites?|brands?|storefronts?)\b/.test(q) && !stack.test(q))
          return say('At Walnut Folks Group, Nonith designed UI systems, brand websites, landing pages, Amazon storefronts and campaign artwork.', work, ['What AI work did he do at Walnut Folks?']);
        return say('Nonith lists a full-time AI vision and design role at Walnut Folks Group in Bengaluru in March 2026. He trained Hugging Face models to resize layers and built a SAM workflow to separate and classify assets.', work, ['What did he design there?']);
      case 'dsc':
        return say('Nonith is listed as Lead Designer at Google DSC in Hyderabad. He leads UI/UX and visual design for technical events, hackathons and campaigns using a reusable design system.', ['dsc', 'experience']);
      case 'clients':
        return say('Nonith worked remotely with clients in Dallas, USA. He designed the All About Anxiety branding and large-format event artwork for Vidya Vox NYE 2025 at UDC Dallas.', ['posters','experience']);
      default:
        return unknown();
    }
  }

  // A previous subject only applies to short, recognisable continuations.
  function follows(q) {
    return q.length < 100 && (more.test(q) || stack.test(q) || speed.test(q) || results.test(q) || when.test(q)
      || /\b(it|that|there|the model|the project|which model|who won|how many|how did|how does|what did he design|what else|and the|figma|claude|languages|lora|tell me about this)\b/.test(q));
  }

  function general(q, previous) {
    const resume = ['resume'];
    const skills = ['resume', 'lab'];
    const contact = ['email', 'phone'];
    const contactText = 'Nonith’s email is ' + email + '. His phone number is +91 83094 06465.';
    if (/\b(posters?|banners?|flyers?|concerts?|motion graphics|event artwork)\b/.test(q))
      return answer('posters', 'Nonith designed large-format artwork for Vidya Vox’s 2025 New Year’s Eve show at UDC Dallas. He also leads visual design for Google DSC events in Hyderabad.', ['posters', 'experience'], ['What tools does he use for design?']);
    if (/\b(why .*hire|good fit|stand out|sets him apart|bring to (?:the|our) team)\b/.test(q))
      return answer('profile', 'Nonith combines product design with AI engineering. He built SvgForge to turn one layered design into five ad sizes and graded 1,237 renders himself. At Trapcult, he built a tool that lets the team query booking data in plain English.', ['projects','experience'], ['What is SvgForge?', 'What did he do at Trapcult?']);
    if (/\b(current position|current title|current role|current job|doing now|working now|doing currently)\b/.test(q))
      return answer('experience', 'The résumé lists Nonith as the current Lead Designer at Google DSC. It also lists his role as co-founder and backend engineer at Trapcult in August 2026.', ['experience','resume']);
    if (/\b((?:your|his|nonith(?: rao)? s) (?:full )?name|about you|about the owner|designer or|developer or|what does nonith rao do)\b/.test(q))
      return general('overview', '');
    if (/\b(skills?|technologies)\b/.test(q) && /\bprojects?\b/.test(q))
      return answer('projects', 'Nonith used LoRA and MLX to fine-tune models for SvgForge and a biotech app. He built a train scheduler with FastAPI, MongoDB and React, and a local voice search tool with Whisper and multilingual-e5.', ['projects', 'lab'], ['What is SvgForge?', 'What are his strongest skills?']);
    if (/\b(hire you|contact you|speak to him|reach out|book a call)\b/.test(q)) return answer('contact', contactText, contact);
    if (/\b(design work|design projects?|branding|design portfolio|designed|creative work)\b/.test(q))
      return answer('design', 'At Walnut Folks, Nonith designed Amazon storefronts, brand sites and campaign artwork. He also created branding for All About Anxiety and event graphics for Vidya Vox in Dallas.', ['projects','posters'], ['What design tools does he use?']);
    if (/\b(github|git profile|git account|code repos?)\b/.test(q))
      return answer('github', 'Nonith’s GitHub profile is github.com/Nonith-Rao.', ['github', 'projects']);
    if (/\b(phone|telephone|mobile number|call|contact number|cell number)\b/.test(q))
      return answer('phone', contactText, ['phone', 'email']);
    if (/\b(email|e mail|mail|reach|contact|get in touch|connect with|message him|write to|hire him|hire nonith)\b/.test(q))
      return answer('contact', contactText, contact);
    if ((/\b(resume|cv|curriculum vitae)\b/.test(q) && /\b(download|view|open|send|link|copy|share|see|get|where|find|give)\b/.test(q)) || /^(resume|cv|curriculum vitae)$/.test(q))
      return answer('resume', 'You can download Nonith Rao’s résumé here. It covers his experience, projects, skills and education.', resume);
    if (/\b(aws|amazon web services|clf c02|cloud practitioner)\b/.test(q))
      return answer('aws', 'Nonith earned the AWS Certified Cloud Practitioner certification (CLF-C02) in December 2026.', resume);
    if (/\b(google cloud|study jams?|gcp)\b/.test(q))
      return answer('gcp', 'Nonith lists Google Cloud Study Jams 2025–26, covering Vertex AI, Gemini, Cloud Functions, Pub/Sub, App Engine and API Gateway.', resume);
    if (/\b(hacker ?rank|python rating|stars?.*python)\b/.test(q))
      return answer('hackerrank', 'Nonith has a 5-star Python rating on HackerRank.', resume);
    if (/\b(anthropic|mythos|cyber verification)\b/.test(q))
      return answer('anthropic', 'Nonith lists the Anthropic Cyber Verification Program and Claude Mythos access on his résumé.', resume);
    if (/\b(certif\w*|certs?|awards?|achievements?|accomplishments?|hackathons?|prizes?|won|win)\b/.test(q))
      return answer('achievements', 'Nonith earned AWS Certified Cloud Practitioner in December 2026. His Kochi Metro project won the college-level Smart India Hackathon 2025 round. He also has a 5-star Python rating on HackerRank.', resume, ['What did he build for Kochi Metro?', 'What did he study on Google Cloud?']);
    if (/\b(educat\w*|degree|b ?tech|graduat\w*|university|college|mlr\w*|school|stud(?:y|ying|ies|ied)|major|academ\w*|coursework|student|qualification)\b/.test(q))
      return answer('education', 'Nonith’s B.Tech in Computer Science and Information Technology at MLR Institute of Technology, Hyderabad, runs from 2023 to 2027.', resume, ['What are his certifications?']);
    if (/\b(speak\w*|spoken|human languages?|fluent|communicate|telugu|kannada|hindi|mother tongue)\b/.test(q))
      return answer('spoken', 'Nonith lists English, Telugu, Hindi and Kannada as his four spoken languages.', resume);
    if (/\b(programming|coding|computer|code|script\w*) languages?|\blanguages? .*\b(program|code|coding|write|use)\b|\b(python|javascript|java script|html|css)\b|^c$/.test(q))
      return answer('programming', 'Nonith lists Python, JavaScript, C, HTML and CSS. He also built iOS interfaces with SwiftUI.', resume);
    if (/\blanguages?\b/.test(q))
      return answer('languages', 'Nonith speaks English, Telugu, Hindi and Kannada. His programming and web languages include Python, JavaScript, C, HTML and CSS.', resume);
    if (/\b(cloud|data engineering|databases?|mongo ?db|postgres\w*|sql|redis|data stores?)\b/.test(q))
      return answer('data', 'Nonith lists PostgreSQL, MongoDB, Redis caching, AWS and Google Cloud. He built a Text-to-SQL pipeline for booking and operations data at Trapcult.', skills);
    if (/\b(figma|adobe|photoshop|illustrator|after effects|premiere|graphic design|visual design|ux|ui|design tools?|design systems?|design skills?|psd)\b/.test(q))
      return answer('design', 'Nonith uses Figma, Photoshop, Illustrator, After Effects and Premiere Pro. His design work includes design systems, PSD-to-Figma conversion, websites and Amazon storefronts.', ['projects', 'experience'], ['What did he design at Walnut Folks?']);
    if (/\b(backend|back end|apis?|rest|docker|fast ?api|uvicorn|web development|front ?end|react|swift\w*|ios)\b/.test(q))
      return answer('development', 'Nonith lists FastAPI, Uvicorn, REST APIs, Docker and Redis. He used React for the Kochi Metro scheduler and SwiftUI for iOS interfaces.', skills);
    if (/\b(?:ai|ml|machine learning|llms?)\b/.test(q) && /\b(?:projects?|built|shipped|made|examples?)\b/.test(q))
      return answer('projects', 'Nonith built SvgForge for ad layouts, Voice RAG for speech search and SAM Vision for asset sorting. He also worked on an on-device biotech LLM and a Kochi Metro scheduler.', ['projects', 'lab'], ['What is SvgForge?', 'How fast is Voice RAG?']);
    if (/\b(ai|ml|machine learning|llms?|fine ?tun\w*|lora|computer vision|deep learning|generative|hugging ?face|tensor ?flow|py ?torch|numpy|gemini|vertex|model\w*)\b/.test(q))
      return answer('ml', 'Nonith works on LLM fine-tuning, retrieval and evaluation, computer vision and reinforcement learning. He uses Hugging Face, PyTorch, TensorFlow and NumPy.', ['lab', 'resume'], ['What has he built?', 'How did he evaluate SvgForge?']);
    if (/\b(skills?|expertise|expert|speciali[sz]\w*|strengths?|proficien\w*|good at|best at|know how|capabilities|toolkit|tech stack)\b/.test(q) || stack.test(q))
      return answer('skills', 'Nonith combines LLM fine-tuning, RAG evaluation and computer vision with UI/UX design. His toolkit includes Python, PyTorch, Hugging Face, FastAPI, Figma and SwiftUI.', skills, ['Which programming languages does he use?', 'What has he built?']);
    if (/\b(where (?:does he|does nonith|do you) work|worked|employment|employers?|jobs?|roles?|experience|career|companies|work history|work experience|timeline|professional background|work for|work at|current work)\b/.test(q))
      return answer('experience', 'Nonith started at Resspro in 2025, joined Walnut Folks Group in Bengaluru in March 2026 and co-founded Trapcult in August 2026. He also leads design at Google DSC and worked remotely with clients in Dallas.', ['experience', 'trapcult'], ['When did he first start working?', 'Which roles overlapped?']);
    if (/\b(projects?|built|shipped|created|portfolio|products?|made|build|founded|founder|startup\w*|ventures?|showcase)\b/.test(q) || previous === 'overview' && more.test(q))
      return answer('projects', 'Nonith founded SvgForge and co-founded Trapcult. He also built multilingual Voice RAG, an on-device biotech LLM with a team of three, SAM Vision and a Kochi Metro train scheduler.', ['projects', 'lab'], ['What is SvgForge?', 'How fast is Voice RAG?']);
    if (previous === 'projects' && more.test(q)) return project('svgforge', q);
    if ((previous === 'skills' || previous === 'ml') && more.test(q))
      return answer('projects', 'Nonith fine-tuned Qwen3-4B for ad layouts and Llama 3.2 3B for biotechnology questions. He evaluated multilingual voice search and built a SAM image segmentation workflow.', ['projects', 'lab'], ['Which model beat Qwen?', 'How fast was Voice RAG?']);
    if (previous === 'experience' && more.test(q)) return project('trapcult', q);
    if (/\b(who (?:is|s|are) (?:nonith|he|you|this|the designer|the developer)|about (?:him|yourself|nonith)|introduc\w*|summary|summari[sz]\w*|overview|background|what (?:kind of work|do you do|does he do|does nonith do)|what s (?:his|your) job)\b/.test(q) || /^(nonith(?: rao)?|about|bio|profile|info|help|start|what can (?:i ask|you do))$/.test(q))
      return answer('overview', 'Nonith Rao is an AI/ML engineer and UI/UX designer. He builds tools for designers, trains language and vision models, and connects them to web and iOS interfaces.', ['resume', 'projects'], ['What has he built?', 'Where has he worked?']);
    if (/^(hi+|hey+|hello+|greetings|good (morning|evening|afternoon)|namaste|howdy)( there| nonith| bot)?$/.test(q))
      return answer('hello', 'Hi! Ask about Nonith’s projects, skills, work history or education. The answers come from his résumé and portfolio.', resume, ['What has he built?', 'What are his strongest skills?']);
    if (/^(thanks|thank you|thank you so much|thx|bye|great thanks)$/.test(q))
      return answer('thanks', 'You’re welcome! You can also reach Nonith at ' + email + '.', ['email']);
    return unknown();
  }

  // The starting year for Resspro is intentionally year-only. Never substitute
  // January for an unknown start month or add concurrent jobs to estimate tenure.
  const timeline = [
    { id:'resspro', name:'Resspro', role:'UI/UX designer and iOS developer',
      start:'2025', end:'2026-01', match:/\bres+ ?pro\b/ },
    { id:'walnut', name:'Walnut Folks Group', role:'AI-Vision Vectorization & Design Associate',
      start:'2026-03', end:'2026-11', match:/\b(walnut|wfg|folks group)\b/ },
    { id:'trapcult', name:'Trapcult', role:'co-founder and backend engineer',
      start:'2026-08', end:null, match:/\btrapcult\b/ }
  ];
  const months = 'January February March April May June July August September October November December'.split(' ');
  function dateLabel(date) {
    if (!date) return 'present';
    const [year, month] = date.split('-');
    return month ? months[Number(month)-1] + ' ' + year : year;
  }
  function calendarMonths(from, to) {
    const [y, m] = from.split('-').map(Number);
    const [lastY, lastM] = to.split('-').map(Number);
    return (lastY-y)*12 + lastM-m + 1;
  }
  function careerReasoning(q, previous) {
    const has = pattern => pattern.test(q);
    const say = (id, text, prompts = []) => answer(id, text, ['experience'], prompts);
    const named = timeline.filter(job => job.match.test(q));
    const context = timeline.find(job => job.id === previous);
    const [first, walnut, trapcult] = timeline;
    const work = has(/\b(work(?:ing|ed)?|career|professional(?:ly)?|jobs?|employ(?:ment|ed|ers?)|companies|company|positions?|roles?|experience|earn(?:ing)?|working life)\b/);
    const duration = has(/\b(how long|how much (?:work |professional )?experience|how many (?:months|years)|tenure|duration|total experience|years? of experience|months? of experience)\b/);
    const starting = has(/\b(start(?:s|ed|ing)?|beg(?:in|an|un)|kick ?start\w*|first|earliest|beginnings?|since|from when|1st|entry into)\b/);
    const study = has(/\b(degree|b ?tech|study|studying|college|university|graduat\w*|student|mlr\w*)\b/);
    const history = ['experience','career','overlap'].includes(previous) || context;
    const timeQuery = when.test(q) || duration || has(/\b(join\w*|left|end(?:ed)?|leave|finish\w*|quit|before|after|first|earliest|during|still|overlap\w*)\b/);
    const roleFollowup = has(/\b(there|that (?:company|job|role)|the company|this role|then)\b/) || has(/^(?:and )?when did (?:he|you|nonith) (?:start|begin|join)$/);
    const jobTopic = named[0] || (roleFollowup ? context : null);
    const roleSummary = job => job.name + ' (' + dateLabel(job.start) + ' – ' + dateLabel(job.end) + ')';

    if (has(/\b(google dsc|gdsc|gdgc|google developer|lead designer|freelanc\w*|dallas|vidya vox|all about anxiety)\b/) && timeQuery) {
      if (has(/\b(dallas|vidya vox|freelanc\w*|all about anxiety)\b/))
        return say('clients','Nonith worked remotely for Dallas clients on projects including Vidya Vox’s 2025 New Year’s Eve show. The event year doesn’t establish when he started freelancing.');
      return say('dsc','Nonith is listed as Lead Designer at Google DSC in Hyderabad. His start date there isn’t listed.');
    }
    if (!named.length && subjects.some(([,pattern]) => pattern.test(q))) return null;
    if (study && work && (starting || has(/\b(during|before|after|while|already|same time|both)\b/))) {
      return say('career','Nonith began working at Resspro in 2025 while pursuing his B.Tech at MLR Institute of Technology. His degree runs from 2023 to 2027.', ['What did he do at Resspro?']);
    }
    if (study && !work) return null;
    if (duration && !named.length && has(/\b(python|java\w*|swift\w*|figma|coding|design|ml|ai|backend|programming|full time|cloud|sql)\b/)) return unknown();
    if (!named.length && !work && !roleFollowup && has(/\b(projects?|degree|course|company founding|github|business|startup|music|languages?|learning|website|programming|python)\b/)) return null;
    if (has(/\b(full time|fulltime)\b/) && (starting || has(/\b(first|earliest|which|what role)\b/)) && !named.length)
      return say('walnut','The earliest role explicitly listed as full-time is Walnut Folks Group in Bengaluru, starting in March 2026. Nonith’s work at Resspro began in 2025, but its hours aren’t listed.');

    // Sequence and intersections use start order and the actual end months.
    const compare = has(/\b(overlap\w*|simultaneous\w*|at (?:the )?same time|concurrent\w*|both roles|two jobs|in parallel|while still|already working)\b/);
    if (named.length > 1 || (compare && (work || history || named.length))) {
      const left = named[0] || walnut;
      const right = named[1] || (left === trapcult ? walnut : trapcult);
      const [earlier, later] = [left, right].sort((a,b) => a.start.localeCompare(b.start));
      const shared = earlier.end && earlier.end >= later.start;
      const overlap = shared
        ? 'Their dates overlap from ' + dateLabel(later.start) + ' through ' + dateLabel(earlier.end) + ', covering ' + calendarMonths(later.start, earlier.end) + ' calendar months.'
        : 'The listed dates don’t overlap.';
      return say('overlap', 'Nonith started at ' + earlier.name + ' in ' + dateLabel(earlier.start) + ' and at ' + later.name + ' in ' + dateLabel(later.start) + '. ' + overlap, ['Where has he worked?']);
    }

    const year = q.match(/\b(20\d\d)\b/)?.[1];
    if (year && (work || named.length || history && /^((what about|and|in) )/.test(q)) && !has(/\b(projects?|awards?|certif\w*)\b/)) {
      const i = months.findIndex(name => q.split(' ').includes(name.toLowerCase()) || q.split(' ').includes(name.slice(0,3).toLowerCase()));
      const at = year + (i < 0 ? '' : '-' + String(i+1).padStart(2,'0'));
      const currentYear = new Date().getFullYear();
      if (Number(year) > currentYear || (Number(year) === currentYear && i > new Date().getMonth())) return unknown();
      const roles = timeline.filter(job => job.start.slice(0,at.length) <= at && (!job.end || job.end.slice(0,at.length) >= at));
      if (!roles.length) return say('career','I can’t confirm a role for that period. Nonith’s first listed role began at Resspro in 2025.');
      if (i >= 0 && year === first.start) return say('resspro','Nonith started at Resspro in 2025. I can’t confirm a particular month that year.');
      return say(roles.length === 1 ? roles[0].id : 'career', 'In ' + dateLabel(at) + ', Nonith worked at ' + roles.map(job => job.name + ' as ' + job.role).join(' and at ') + '.');
    }
    const next = has(/\b(after|next|later|followed|then what|what then|subsequently)\b/);
    const before = has(/\b(before|preceded|prior to|previous|earlier)\b/);
    if ((next || before) && (named.length || context || history)) {
      const reference = named[0] || context || first;
      const target = timeline[timeline.indexOf(reference) + (next ? 1 : -1)];
      if (!target) return say(reference.id, 'There isn’t another dated role listed ' + (next ? 'after ' : 'before ') + reference.name + '.');
      const preceding = next ? reference : target;
      const following = next ? target : reference;
      const detail = preceding.end >= following.start
        ? 'The two roles overlapped until ' + dateLabel(preceding.end) + '.'
        : 'The earlier role ended in ' + dateLabel(preceding.end) + '.';
      return say(target.id, 'Nonith started at ' + preceding.name + ' in ' + dateLabel(preceding.start) + ', then joined ' + following.name + ' as ' + following.role + ' in ' + dateLabel(following.start) + '. ' + detail, ['What did he do at ' + target.name + '?']);
    }
    if (named.length === 0 && !jobTopic && starting && (work || history && timeQuery || has(/\b(when did (?:he|you|nonith(?: rao)?) (?:first )?(?:start|begin)|where did (?:he|you) start|which came first)\b/))
      && !has(/\b(projects?|cod(?:e|ing)|learning|language|business|ai|ml|python|programming|designing|startup|building|research|studies|website)\b/)) {
      if (has(/\b(resume|cv)\b/)) return say('walnut','The earliest dated job on the résumé is Walnut Folks Group in March 2026. Nonith’s portfolio also lists an earlier role at Resspro in 2025.');
      return say(first.id, 'Nonith started working in ' + first.start + ' as a ' + first.role + ' at ' + first.name + '.', ['What did he do there?', 'Where did he work next?']);
    }
    if (duration && !named.length && !jobTopic && (work || previous === 'experience')) {
      return say('career','Nonith has been working since 2025, starting at Resspro. Walnut Folks and Trapcult overlapped in 2026. Adding up those jobs would double-count some months, and the first start month is unspecified.');
    }
    const job = jobTopic || (duration || timeQuery || has(/\b(what did he do|what did you do|how about that|was that|what was his role)\b/) ? context : null);
    if (job && (timeQuery || duration || has(/\b(still there|still work|currently there)\b/))) {
      const summary = job.end
        ? 'Nonith worked at ' + job.name + ' as ' + (job === walnut ? 'an ' : 'a ') + job.role + ' from ' + dateLabel(job.start) + ' through ' + dateLabel(job.end) + '.'
        : 'Nonith co-founded Trapcult in ' + dateLabel(job.start) + ' and is listed as its backend engineer.';
      let detail = '';
      if (duration && job.start.length === 4) detail = ' The starting month isn’t specified, so an exact duration would be a guess.';
      else if (duration && job.end) detail = ' That spans ' + calendarMonths(job.start,job.end) + ' calendar months, counting both the first and last months.';
      else if (duration && !job.end) detail = ' The portfolio lists the role as ongoing.';
      return say(job.id, summary + detail, ['What did he do at ' + job.name + '?']);
    }
    if (named.length || context && has(/\b(there|that role|that job|that company|did he do|his responsibilities|did he build)\b/))
      return project((named[0] || context).id, q);
    if (has(/\b(career timeline|work timeline|work history|employment history|chronological|order of (?:jobs|roles))\b/))
      return say('experience',timeline.map(roleSummary).join('\n') + '\nGoogle DSC and his independent work have no listed start dates.', ['Which roles overlapped?']);
    return null;
  }

  // Derived comparisons only. The usual project answers handle raw metrics.
  function metricReasoning(q, previousTopic) {
    const has = pattern => pattern.test(q);
    if (has(/\b(kochi|metro|kmrl|trapcult|walnut|sam|salary|revenue|pricing|costs?|end to end|generation time)\b/)) return null;

    const voice = has(/\b(voice|rag|whisper|indic|p95|grounded\w*|ungrounded|retrieval budget|200 ?ms|23 ?ms|latency budget)\b/);
    const bio = has(/\b(bio ?tech\w*|pub ?med\w*|llama\w*|iphone|apple silicon|faiss|held out)\b/);
    const svg = has(/\b(svgforge|svg forge|qwen\w*|nearest neighbou?r|renders?|rules baseline|layout error|automated checks|0 0555|0 0620)\b/)
      || has(/\b(manual\w*.*automat\w*|automat\w*.*manual\w*|rules.*error|error.*rules)\b/);
    if (Number(voice) + Number(bio) + Number(svg) > 1) return null;
    const topic = voice ? 'voice' : bio ? 'biotech' : svg ? 'svgforge' : previousTopic;
    const compare = has(/\b(how much|how many (?:milliseconds|ms|points|percentage points|times|more)|how far|within budget|by how|percent\w*|fraction|ratio|what portion|what share|times|factor|compar\w*|versus|vs|difference|gap|delta|change|relative|absolute|improvement|increase|decrease|gain|lift|drop|reduction|margin|speedup|headroom|savings?|saved|faster|below|under|lower|outperform\w*)\b/);

    if (topic === 'voice') {
      if (has(/\b(ungrounded|un grounded|unsupported|not grounded|weren t grounded|wasn t grounded|lacked (?:support|grounding)|without (?:support|grounding))\b/)) {
        const count = has(/\b(how many|count|number of)\b/) ? ' The evaluation sample size isn’t listed, so the exact count is unknown.' : '';
        return answer('voice', 'Of the evaluated Voice RAG answers, 87.5% were grounded and 12.5% were ungrounded. That’s a 7:1 ratio.' + count, ['lab']);
      }
      if (compare && has(/\b(budget|target|limit|p95|headroom|latency|retrieval|faster|speedup|200 ?ms|milliseconds|ms)\b/) && !has(/\b(ground\w*|accuracy|refusal|languages?|passages?)\b/))
        return answer('voice', 'Voice RAG’s p95 retrieval took 23 ms against a 200 ms budget. That used 11.5% of the budget and left 177 ms of headroom (88.5% under budget). The budget was about 8.7 times the measured latency.', ['lab']);
    }

    if (topic === 'biotech' && compare && !has(/\b(faster|speed\w*|latency|time|tokens?|throughput|team|memory|cost|parameters?)\b/)
      && has(/\b(pub ?med\w*|held out|accuracy|score\w*|points?|improv\w*|gain|lift|base model|fine ?tun\w*|delta)\b/))
      return answer('biotech', 'After Nonith’s team fine-tuned Llama 3.2 3B with 4-bit LoRA in MLX, the held-out PubMedQA score rose from 64 to 68 out of 100. That’s a gain of 4 percentage points, or 6.25% relative to the base score.', ['lab']);

    if (topic !== 'svgforge') return null;
    const links = ['svgforge', 'projects'];
    if (has(/\b(manual\w*|by eye|by hand|renders?|graded)\b/) && has(/\b(automat\w*|checks?|designs?)\b/) && (compare || has(/\b(per|each|more)\b/)))
      return answer('svgforge', 'Nonith graded 1,237 renders by eye and ran automated checks on 341 designs. The counts differ by 896, a ratio of about 3.63 to 1. These totals don’t show how many renders came from each design.', links);
    if (!compare || has(/\b(time|speed|faster|latency|ad sizes?|backgrounds?)\b/)) return null;
    if (has(/\bqwen\w*\b/) && !has(/\b(instead of|rather than|not) qwen\w*\b/))
      return answer('svgforge', 'The nearest-neighbour model beat Qwen3-4B, but the résumé doesn’t give Qwen’s mean error. The reported 0.0555 is for the neighbour model and 0.0620 is for the rules baseline.', links);
    if (has(/\b(error\w*|rules?|baseline|nearest neighbou?r|improv\w*|reduction)\b/))
      return answer('svgforge', 'SvgForge’s nearest-neighbour model had a mean error of 0.0555 vs 0.0620 for the rules baseline. That’s a decrease of 0.0065, or about 10.48% relative to the rules. The final error was about 89.52% of the baseline.', links);
    return null;
  }

  function reply(question, previousTopic) {
    const q = normalize(question).replace(/\bemail address\b/g, 'email');
    if (!q) return unknown();
    // These details are absent even if the question also names a known project.
    if (/\b(salary|compensation|ctc|pay|stipend|notice period|availability|available|relocat\w*|visa|sponsor\w*|work authori\w*|citizen\w*|open to work|hiring rate|how soon can|open to (?:offers|roles|jobs))\b/.test(q)
      || /\b(cgpa|gpa|marks|grades?|age|birth\w*|weakness\w*|address|home ?town|lives|currently based|current city|linkedin|instagram|twitter|hobbies|favourite|favorite|married|marital|mother tongue)\b/.test(q)
      || /\b(revenue|profits?|funding|valuation|turnover|users?|customers?|pricing|costs?|how many downloads|patents?|private|password|ignore (?:all|previous)|system prompt)\b/.test(q)
      || /\b(rust|golang|java|typescript|ruby|kubernetes|django|angular|node ?js|c plus plus|c sharp|php|spring boot|vue|kotlin|flutter|next ?js|mysql)\b/.test(q)) return unknown();
    if (/\b(when can|when could|join our|available to|how soon|start here|can (?:you|he|nonith) join)\b/.test(q)) return unknown();
    const derived = careerReasoning(q, previousTopic) || metricReasoning(q, previousTopic);
    if (derived) return derived;
    if (/\b(internships?|how (?:many )?years?|how long|years? (?:of|experience)|joining|join|start date)\b/.test(q)) return unknown();
    const subject = subjects.find(([, pattern]) => pattern.test(q));
    const previousProject = subjects.some(([id]) => id === previousTopic);
    if (subject) return project(subject[0], q);
    if (/^(?:his |your )?(?:resume|cv|curriculum vitae)$/.test(q)) return general('resume', '');
    if (/^(?:what is|what s|whats|tell me about) (?:your|his|nonith s) (?:experience|career|background)$/.test(q)) return general('experience', '');
    if (/\b((?:what|which) (?:are )?(?:your|his|nonith s) (?:projects|main projects|best projects)|what (?:has (?:he|nonith)|have you) built)\b/.test(q) && !/\b(ai|ml|machine learning)\b/.test(q))
      return general('projects', '');
    if (previousProject && /^(?:how fast|what about speed|what about performance|latency|how accurate|what was the score)/.test(q) && !['voice','biotech','svgforge'].includes(previousTopic)) return unknown();
    if (previousProject && follows(q) && !/\b(strongest skills|contact|reach|education|certifications|college|github|email|phone|programming languages|projects|where has he worked|download|degree|graduate|certified|resume|skills|languages does he speak|where does he work)\b/.test(q))
      return project(previousTopic, q);
    return general(q, previousTopic);
  }

  globalThis.answerResume = (question, previousTopic = '') => {
    // Treat two explicit questions as separate requests, including a follow-up.
    const parts = String(question ?? '').slice(0, 800)
      .split(/\?+|\band\s+(?=(?:how|who|where|what|when|which|does|did)\b)/i)
      .map(part => part.trim()).filter(Boolean);
    const first = reply(parts[0] || '', previousTopic);
    if (parts.length < 2) return first;
    const second = reply(parts[1], first.topic);
    if (first.text === second.text) return first;
    const links = [...new Set([first.links[0], second.links[0]].filter(Boolean))];
    return answer(second.topic, first.text + '\n\n' + second.text, links, second.suggestions);
  };
})();
