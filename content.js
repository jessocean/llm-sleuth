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

  // Check for transition word overuse
  let transitionCount = 0;
  AI_MARKERS.transitions.forEach(word => {
    const regex = new RegExp(`\\b${word.toLowerCase()}\\b`, 'gi');
    const matches = (lowerText.match(regex) || []).length;
    transitionCount += matches;
  });
  // Only penalize if EXCESSIVE transitions (more than 1 per 2 sentences)
  if (transitionCount / sentenceCount > 0.5) {
    score += transitionCount * 1;
  }

  // Check for excessive semicolons and em-dashes (AI loves these)
  const semicolons = (text.match(/;/g) || []).length;
  const emDashes = (text.match(/—/g) || []).length;
  score += (semicolons + emDashes) * 1.5;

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

  // Check for parenthetical asides (common in AI text)
  const parentheticals = (text.match(/\([^)]+\)/g) || []).length;
  if (parentheticals > 2) {
    score += (parentheticals - 2) * 1;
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
  if (transitionCount / sentenceCount > 0.5) signalTypes++;
  if (semicolons + emDashes > 1) signalTypes++;

  // Require at least 2 different signal types to avoid false positives
  // Single indicators (like one transition word) shouldn't trigger
  if (signalTypes < 2) {
    score = score * 0.3;
  }

  // Normalize score by word count (but less aggressively)
  const normalizedScore = (score / wordCount) * 50;

  return normalizedScore;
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
      blocks.push(parent);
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
        el.classList.remove('ai-text-highlight');
      });
      return;
    }

    const blocks = findTextBlocks();
    let highlightedCount = 0;

    blocks.forEach(block => {
      const text = block.textContent;
      const score = calculateAIScore(text);

      // Threshold for highlighting (adjust sensitivity here)
      // Lower threshold = more strict detection
      if (score > 1.5) {
        block.classList.add('ai-text-highlight');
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
