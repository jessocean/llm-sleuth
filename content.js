// AI Text Detection Patterns
const AI_MARKERS = {
  // Common AI buzzwords and overused phrases
  buzzwords: [
    'delve', 'tapestry', 'landscape', 'realm', 'navigate', 'multifaceted',
    'intricate', 'nuanced', 'robust', 'comprehensive', 'pivotal', 'paramount',
    'underscores', 'underscored', 'underscoring', 'showcases', 'showcased',
    'in conclusion', 'in summary', 'it is important to note', 'it should be noted',
    'moreover', 'furthermore', 'nevertheless', 'nonetheless', 'thus', 'hence',
    'ever-evolving', 'ever-changing', 'cutting-edge', 'state-of-the-art',
    'game-changer', 'game-changing', 'revolutionize', 'revolutionizing',
    'leverage', 'leveraging', 'synergy', 'paradigm', 'holistic',
    'embark', 'dive deep', 'deep dive',
    'facilitate', 'facilitates', 'utilization', 'utilize', 'utilizes',
    'optimize', 'optimizing', 'streamline', 'streamlining',
    'foster', 'fostering', 'cultivate', 'cultivating',
    'elucidate', 'elucidates', 'exemplify', 'exemplifies', 'illuminate', 'illuminates',
    'testament', 'quintessential', 'myriad', 'plethora', 'cornerstone', 'bedrock',
    'imperative', 'indispensable', 'salient', 'transformative',
    'seamless', 'seamlessly', 'unprecedented',
    'pivotal role', 'plays a key role', 'serves as', 'crucial aspect',
    'it\'s worth noting',
    'vital importance'
  ],

  // Common AI sentence starters
  starters: [
    'it is important to', 'it is worth noting', 'it should be emphasized',
    'one must consider', 'one should note', 'in today\'s', 'in the digital age',
    'in the modern world', 'as we navigate', 'when it comes to',
    'at the end of the day', 'the key takeaway', 'moving forward',
    'it is crucial to', 'it is essential to', 'it is imperative',
    'in recent years', 'in contemporary', 'in the current landscape',
    'as we delve into', 'as we explore', 'as we examine',
    'first and foremost', 'it goes without saying', 'needless to say',
    'on the other hand', 'in addition to', 'as a result',
    'this underscores', 'this highlights', 'this demonstrates',
    'what\'s more', 'equally important', 'by the same token',
    'with that said', 'having said that', 'that being said'
  ],

  // Hedging phrases common in AI text
  hedging: [
    'may help to', 'could potentially', 'might be considered', 'can be seen as',
    'it appears that', 'it seems that', 'arguably', 'to some extent',
    'in many ways', 'in some cases', 'generally speaking', 'broadly speaking',
    'tends to', 'often serves', 'typically', 'commonly', 'frequently',
    'in most cases', 'for the most part', 'by and large', 'more often than not',
    'it could be argued', 'one could argue', 'some would say', 'many believe',
    'suggests that', 'indicates that', 'implies that', 'points to'
  ],

  // Formal/stilted constructions
  formalPhrases: [
    'in order to', 'due to the fact', 'with regard to', 'in relation to',
    'with respect to', 'in terms of', 'for the purpose of', 'in the event that',
    'despite the fact that', 'owing to the fact', 'in light of', 'given that',
    'provided that', 'insofar as', 'inasmuch as', 'whereby', 'wherein'
  ],

  // AI-typical transition words (when overused)
  transitions: [
    'however', 'therefore', 'consequently', 'accordingly', 'subsequently',
    'conversely', 'alternatively', 'similarly', 'likewise', 'meanwhile',
    'nevertheless', 'nonetheless', 'moreover', 'furthermore', 'additionally'
  ],

  // "Conversational AI" phrases - modern LLM patterns trying to sound human
  conversationalAI: [
    'gave me pause', 'gives me pause', 'give me pause',
    'baked into', 'baked in',
    'the message is clear', 'sends a message', 'sends a few messages',
    'it says:', 'it says that', 'what it says is',
    'here\'s the thing', 'here\'s why', 'here\'s what',
    'the reality is', 'the truth is', 'the fact is',
    'let me be clear', 'make no mistake', 'to be clear',
    'full stop', 'period.', '. period',
    'imagine if', 'consider this', 'picture this',
    'treated as', 'viewed as', 'seen as',
    'if anything,', 'in fact,',
    'cost-prohibitive', 'cost-effective', 'time-sensitive',
    'evangelize', 'value proposition', 'pain point', 'pain points',
    'at the end of the day', 'when all is said and done',
    'the bottom line', 'bottom line is',
    'speaks volumes', 'speaks to',
    'raises questions', 'begs the question',
    'it\'s no secret', 'no secret that',
    'worth mentioning', 'bears mentioning',
    'cannot be overstated', 'can\'t be overstated',
    'food for thought', 'pause for thought',
    'a few things at once', 'multiple things at once',
    'double that', 'triple that',
    'and here\'s why', 'and that\'s',
    'not make them', 'not making them',
    'brings more value', 'bring more value', 'add value', 'adds value',
    'loyal members', 'loyal customers', 'loyal readers',
    'return visits', 'repeat visits',
    'regardless of how many', 'no matter how many',
    'one flat', 'flat rate',
    'walks through the door', 'walk through the door',
    'discouraging', 'encouraging'
  ],

  // Interpretive/analytical framing (AI loves to interpret and explain)
  interpretiveFraming: [
    'what this means is', 'what this tells us',
    'this is significant because', 'this matters because',
    'the implication is', 'the implications are',
    'subtle but', 'quietly',
    'a revealing', 'revealing message', 'revealing sign',
    'underlying message', 'underlying assumption',
    'unspoken', 'unsaid', 'unstated',
    'between the lines', 'reading between',
    'coded language', 'coded message',
    'dog whistle', 'signal',
    'normalizes', 'normalizing', 'normalization'
  ]
};

// Calculate AI score for a text block
function calculateAIScore(text) {
  if (!text || text.trim().length < 50) return 0;

  const lowerText = text.toLowerCase();
  let score = 0;
  let wordCount = text.split(/\s+/).length;
  let sentenceCount = (text.match(/[.!?]+/g) || []).length || 1;

  // Check for buzzwords (high weight)
  AI_MARKERS.buzzwords.forEach(word => {
    const regex = new RegExp(`\\b${word.toLowerCase()}\\b`, 'gi');
    const matches = (lowerText.match(regex) || []).length;
    score += matches * 2;
  });

  // Check for AI sentence starters
  AI_MARKERS.starters.forEach(phrase => {
    if (lowerText.includes(phrase.toLowerCase())) {
      score += 2.5;
    }
  });

  // Check for hedging language
  AI_MARKERS.hedging.forEach(phrase => {
    if (lowerText.includes(phrase.toLowerCase())) {
      score += 1.5;
    }
  });

  // Check for formal/stilted phrases
  AI_MARKERS.formalPhrases.forEach(phrase => {
    if (lowerText.includes(phrase.toLowerCase())) {
      score += 2;
    }
  });

  // Check for "conversational AI" phrases (high weight - these are very distinctive)
  AI_MARKERS.conversationalAI.forEach(phrase => {
    if (lowerText.includes(phrase.toLowerCase())) {
      score += 3;
    }
  });

  // Check for interpretive framing (high weight)
  AI_MARKERS.interpretiveFraming.forEach(phrase => {
    if (lowerText.includes(phrase.toLowerCase())) {
      score += 2.5;
    }
  });

  // Check for transition word overuse
  let transitionCount = 0;
  AI_MARKERS.transitions.forEach(word => {
    const regex = new RegExp(`\\b${word.toLowerCase()}\\b`, 'gi');
    const matches = (lowerText.match(regex) || []).length;
    transitionCount += matches;
  });
  // Only penalize if EXCESSIVE transitions (more than 1 per 2 sentences)
  if (transitionCount / sentenceCount > 0.5) {
    score += transitionCount * 0.8;
  }

  // Check for semicolons and em-dashes (reduced weight - humans use these too)
  const semicolons = (text.match(/;/g) || []).length;
  const emDashes = (text.match(/—/g) || []).length;
  // Only penalize heavy use, not moderate use
  if (semicolons + emDashes > 3) {
    score += (semicolons + emDashes - 3) * 0.5;
  }

  // Check for numbered/bulleted list patterns
  const listPatterns = (text.match(/^\d+\.|^•|^-\s/gm) || []).length;
  if (listPatterns > 3) score += 3;

  // Check for overly long sentences (AI often writes long, complex sentences)
  const avgWordsPerSentence = wordCount / sentenceCount;
  if (avgWordsPerSentence > 25) {
    score += (avgWordsPerSentence - 25) * 0.3;
  }

  // Check for colons (AI overuses them for explanations)
  const colons = (text.match(/:/g) || []).length;
  if (colons > 1) {
    score += (colons - 1) * 0.8;
  }

  // Check for parenthetical asides (reduced weight - many human writers use these)
  const parentheticals = (text.match(/\([^)]+\)/g) || []).length;
  if (parentheticals > 4) {
    score += (parentheticals - 4) * 0.3;
  }

  // Check for quote usage patterns (AI often uses quotes for emphasis)
  const quotes = (text.match(/[""][^""]+[""]|'[^']+'/g) || []).length;
  if (quotes > 3) {
    score += (quotes - 3) * 0.5;
  }

  // Detect overly balanced/structured writing
  // AI tends to write very evenly distributed paragraphs
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 10);
  if (sentences.length >= 3) {
    const lengths = sentences.map(s => s.trim().split(/\s+/).length);
    const avgLength = lengths.reduce((a, b) => a + b, 0) / lengths.length;
    const variance = lengths.reduce((sum, len) => sum + Math.pow(len - avgLength, 2), 0) / lengths.length;
    // Low variance = suspiciously uniform sentences
    if (variance < 20 && avgLength > 12) {
      score += 3;
    }
  }

  // Count how many different signal types were detected
  let signalTypes = 0;
  if (AI_MARKERS.buzzwords.some(word => lowerText.includes(word.toLowerCase()))) signalTypes++;
  if (AI_MARKERS.starters.some(phrase => lowerText.includes(phrase.toLowerCase()))) signalTypes++;
  if (AI_MARKERS.hedging.some(phrase => lowerText.includes(phrase.toLowerCase()))) signalTypes++;
  if (AI_MARKERS.formalPhrases.some(phrase => lowerText.includes(phrase.toLowerCase()))) signalTypes++;
  if (AI_MARKERS.conversationalAI.some(phrase => lowerText.includes(phrase.toLowerCase()))) signalTypes++;
  if (AI_MARKERS.interpretiveFraming.some(phrase => lowerText.includes(phrase.toLowerCase()))) signalTypes++;
  if (transitionCount / sentenceCount > 0.5) signalTypes++;

  // Require at least 2 different signal types to avoid false positives
  // Single indicators (like one transition word) shouldn't trigger
  // But conversationalAI or interpretiveFraming patterns are strong signals on their own
  const hasStrongSignal = AI_MARKERS.conversationalAI.some(phrase => lowerText.includes(phrase.toLowerCase())) ||
                          AI_MARKERS.interpretiveFraming.some(phrase => lowerText.includes(phrase.toLowerCase()));

  if (signalTypes < 2 && !hasStrongSignal) {
    score = score * 0.3;
  }

  // Normalize score by word count (but less aggressively)
  const normalizedScore = (score / wordCount) * 50;

  return normalizedScore;
}

// Check if page is in dark mode
function isDarkMode() {
  // Check CSS media query
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return true;
  }

  // Check body/html background color
  const bodyBg = window.getComputedStyle(document.body).backgroundColor;
  const htmlBg = window.getComputedStyle(document.documentElement).backgroundColor;

  function isColorDark(color) {
    if (!color || color === 'transparent' || color === 'rgba(0, 0, 0, 0)') return null;
    const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (match) {
      const [, r, g, b] = match.map(Number);
      // Calculate luminance - dark if below threshold
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b);
      return luminance < 128;
    }
    return null;
  }

  const bodyDark = isColorDark(bodyBg);
  const htmlDark = isColorDark(htmlBg);

  return bodyDark === true || htmlDark === true;
}

// Check if element is a title, link, or navigation element that should be skipped
function shouldSkipElement(element) {
  const tagName = element.tagName.toLowerCase();

  // Skip headings (titles)
  if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tagName)) {
    return true;
  }

  // Skip if element is or is inside a link
  if (tagName === 'a' || element.closest('a')) {
    return true;
  }

  // Skip navigation elements
  if (element.closest('nav') || element.closest('[role="navigation"]')) {
    return true;
  }

  // Skip elements with link-like classes (common in search results)
  const className = (element.className || '').toLowerCase();
  if (className.includes('title') || className.includes('link') ||
      className.includes('url') || className.includes('breadcrumb') ||
      className.includes('nav') || className.includes('menu') ||
      className.includes('header') || className.includes('cite')) {
    return true;
  }

  // Skip short text blocks (likely titles/snippets, not full content)
  const text = element.textContent || '';
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount < 20) {
    return true;
  }

  // Skip elements that contain mostly links
  const linkText = Array.from(element.querySelectorAll('a'))
    .map(a => a.textContent || '')
    .join('').length;
  const totalText = text.length;
  if (totalText > 0 && linkText / totalText > 0.5) {
    return true;
  }

  return false;
}

// Find text nodes and their parent elements
function findTextBlocks() {
  const blocks = [];
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function(node) {
        // Skip script, style, and other non-visible elements
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;

        const tagName = parent.tagName.toLowerCase();
        if (['script', 'style', 'noscript', 'iframe'].includes(tagName)) {
          return NodeFilter.FILTER_REJECT;
        }

        // Only consider text nodes with substantial content
        if (node.textContent.trim().length > 30) {
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_REJECT;
      }
    }
  );

  let node;
  while (node = walker.nextNode()) {
    // Group text nodes by their paragraph/div/article parent
    let parent = node.parentElement;
    while (parent && !['p', 'div', 'article', 'section', 'li', 'td', 'blockquote'].includes(parent.tagName.toLowerCase())) {
      parent = parent.parentElement;
    }

    if (parent && !parent.hasAttribute('data-ai-checked')) {
      // Skip titles, links, and navigation elements
      if (!shouldSkipElement(parent)) {
        blocks.push(parent);
      }
      parent.setAttribute('data-ai-checked', 'true');
    }
  }

  return blocks;
}

// Apply highlighting to detected AI text
function highlightAIText() {
  chrome.storage.sync.get(['enabled'], (result) => {
    const enabled = result.enabled !== false; // Default to true

    if (!enabled) {
      // Remove all highlights
      document.querySelectorAll('.ai-text-highlight').forEach(el => {
        el.classList.remove('ai-text-highlight', 'dark-mode');
      });
      return;
    }

    const blocks = findTextBlocks();
    const darkMode = isDarkMode();
    let highlightedCount = 0;

    blocks.forEach(block => {
      const text = block.textContent;
      const score = calculateAIScore(text);

      // Threshold for highlighting (adjust sensitivity here)
      // Lower threshold = more sensitive detection
      if (score > 1.2) {
        block.classList.add('ai-text-highlight');
        if (darkMode) {
          block.classList.add('dark-mode');
        }
        block.setAttribute('data-ai-score', score.toFixed(2));
        highlightedCount++;
      }
    });

    console.log(`AI Text Detector: Highlighted ${highlightedCount} blocks`);
  });
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggle') {
    highlightAIText();
  }
});

// Run detection when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', highlightAIText);
} else {
  highlightAIText();
}

// Re-run detection when DOM changes (for dynamic content)
const observer = new MutationObserver((mutations) => {
  let shouldRecheck = false;
  mutations.forEach(mutation => {
    if (mutation.addedNodes.length > 0) {
      shouldRecheck = true;
    }
  });

  if (shouldRecheck) {
    // Debounce to avoid excessive rechecking
    clearTimeout(window.aiDetectorTimeout);
    window.aiDetectorTimeout = setTimeout(highlightAIText, 1000);
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
