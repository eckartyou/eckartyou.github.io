const sections = [
  {
    id: "5d",
    shortLabel: "5D",
    title: "Section 5D",
    caption: "Diagonalizability-focused exercises with full narration and current mp3s.",
    problems: [
      { key: "5d_ex1", label: "Exercise 5D.1", summary: "Polynomial identities forcing diagonalizability, plus the impossible idempotent counterexample.", audioReady: true },
      { key: "5d_ex2", label: "Exercise 5D.2", summary: "Why a diagonalizable operator splits the space into null space plus range.", audioReady: true },
      { key: "5d_ex3", label: "Exercise 5D.3", summary: "The same null space plus range theorem, but from the diagonal-matrix viewpoint.", audioReady: true },
      { key: "5d_ex4", label: "Exercise 5D.4", summary: "Equivalence of sum, direct sum, and trivial intersection for null space and range.", audioReady: true },
      { key: "5d_ex5", label: "Exercise 5D.5", summary: "Diagonalizability characterized through every shifted null-space and range decomposition.", audioReady: true },
      { key: "5d_ex7", label: "Exercise 5D.7", summary: "How eigenvectors behave under inversion and why the eigenvalues reciprocate.", audioReady: true },
      { key: "5d_ex8", label: "Exercise 5D.8", summary: "Why all eigenspaces for nonzero eigenvalues must live inside the range.", audioReady: true },
      { key: "5d_ex11", label: "Exercise 5D.11", summary: "A three-dimensional non-diagonalizable example with eigenvalues six and seven.", audioReady: true },
      { key: "5d_ex13", label: "Exercise 5D.13", summary: "Matrices commuting with a diagonal matrix whose diagonal entries are all distinct.", audioReady: true },
      { key: "5d_ex17", label: "Exercise 5D.17", summary: "Building a basis of the full operator space from diagonalizable operators.", audioReady: true },
      { key: "5d_ex20", label: "Exercise 5D.20", summary: "Why diagonalizability is equivalent for an operator and its dual.", audioReady: true },
      { key: "5d_ex21", label: "Exercise 5D.21", summary: "Diagonalizing the Fibonacci operator and deriving Binet's formula.", audioReady: true },
    ],
  },
  {
    id: "5e",
    shortLabel: "5E",
    title: "Section 5E",
    caption: "Commuting operators, invariant subspaces, and simultaneous structure.",
    problems: [
      { key: "5e_ex3", label: "Exercise 5E.3", summary: "Commutation with one operator forces invariance of null spaces and ranges of its polynomials.", audioReady: true },
      { key: "5e_ex4", label: "Exercise 5E.4", summary: "A counterexample showing diagonal and upper-triangular matrices do not automatically commute.", audioReady: true },
      { key: "5e_ex5", label: "Exercise 5E.5", summary: "Commutativity is preserved exactly when passing to dual operators.", audioReady: false },
      { key: "5e_ex7", label: "Exercise 5E.7", summary: "Simultaneously making one commuting operator diagonal and the other upper triangular.", audioReady: true },
      { key: "5e_ex8", label: "Exercise 5E.8", summary: "Choosing a monomial basis so both partial derivatives become upper triangular.", audioReady: true },
    ],
  },
  {
    id: "ch5_53_to_61",
    shortLabel: "53-61",
    title: "Chapter 5 Guides, 53 to 61",
    caption: "Earlier spoken guides and text handoffs for the Chapter 5 textbook results around 53 through 61.",
    problems: [
      { key: "ch5_53", label: "Chapter 5.53", summary: "Spoken guide for result 5.53.", audioReady: true, audioFile: "ch5_53_spoken_guide.mp3", textFile: "ch5_53_spoken_guide.txt" },
      { key: "ch5_54", label: "Chapter 5.54", summary: "Spoken guide for result 5.54.", audioReady: true, audioFile: "ch5_54_spoken_guide.mp3", textFile: "ch5_54_spoken_guide.txt" },
      { key: "ch5_55", label: "Chapter 5.55", summary: "Spoken guide for result 5.55.", audioReady: true, audioFile: "ch5_55_spoken_guide.mp3", textFile: "ch5_55_spoken_guide.txt" },
      { key: "ch5_57", label: "Chapter 5.57", summary: "Spoken guide for result 5.57.", audioReady: true, audioFile: "ch5_57_spoken_guide.mp3", textFile: "ch5_57_spoken_guide.txt" },
      { key: "ch5_58", label: "Chapter 5.58", summary: "Spoken guide for result 5.58.", audioReady: true, audioFile: "ch5_58_spoken_guide.mp3", textFile: "ch5_58_spoken_guide.txt" },
      { key: "ch5_59", label: "Chapter 5.59", summary: "Spoken guide text is available; mp3 is not copied yet.", audioReady: false, audioFile: "ch5_59_spoken_guide.mp3", textFile: "ch5_59_spoken_guide.txt" },
      { key: "ch5_60", label: "Chapter 5.60", summary: "Spoken guide text is available; mp3 is not copied yet.", audioReady: false, audioFile: "ch5_60_spoken_guide.mp3", textFile: "ch5_60_spoken_guide.txt" },
      { key: "ch5_61", label: "Chapter 5.61", summary: "Spoken guide text is available; mp3 is not copied yet.", audioReady: false, audioFile: "ch5_61_spoken_guide.mp3", textFile: "ch5_61_spoken_guide.txt" },
    ],
  },
];

const textRoot = {
  "5d": "./assets/text/5d",
  "5e": "./assets/text/5e",
  "ch5_53_to_61": "./assets/text/ch5_53_to_61",
};

const audioRoot = {
  "5d": "./assets/audio/5d",
  "5e": "./assets/audio/5e",
  "ch5_53_to_61": "./assets/audio/ch5_53_to_61",
};

function buildPrompt(problem, narration) {
  return [
    `Teach me ${problem.label} in ChatGPT voice as an interactive tutor.`,
    `Use the narration below as the source content.`,
    `Be conversational and engaged, but keep the math precise.`,
    `Start with intuition, then ask me short check questions as you go.`,
    `Do not skip logical steps, but do not read equations symbol by symbol unless truly necessary.`,
    ``,
    `Narration source:`,
    narration.trim(),
  ].join("\n");
}

async function copyToClipboard(text) {
  await navigator.clipboard.writeText(text);
}

async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to load ${url}`);
  }
  return response.text();
}

function createSection(section) {
  const container = document.createElement("section");
  container.className = "section-block";

  const header = document.createElement("div");
  header.className = "section-header";
  header.innerHTML = `
    <div>
      <h2>${section.title}</h2>
      <p class="section-caption">${section.caption}</p>
    </div>
  `;
  container.appendChild(header);

  const grid = document.createElement("div");
  grid.className = "problem-grid";

  for (const problem of section.problems) {
    grid.appendChild(createCard(problem, section));
  }

  container.appendChild(grid);
  return container;
}

function createCard(problem, section) {
  const template = document.getElementById("problem-card-template");
  const fragment = template.content.cloneNode(true);
  const baseId = section.id;
  const mp3Url = `${audioRoot[baseId]}/${problem.audioFile ?? `${problem.key}.mp3`}`;
  const textUrl = `${textRoot[baseId]}/${problem.textFile ?? `${problem.key}_narration.txt`}`;

  const title = fragment.querySelector("h2");
  const sectionLabel = fragment.querySelector(".section-label");
  const summary = fragment.querySelector(".problem-summary");
  const badge = fragment.querySelector(".status-badge");
  const audioLink = fragment.querySelector(".audio-link");
  const audioPlayer = fragment.querySelector(".audio-player");
  const details = fragment.querySelector(".narration-panel");
  const narrationToggle = fragment.querySelector(".narration-toggle");
  const narrationContent = fragment.querySelector(".narration-content");
  const rawTextLink = fragment.querySelector(".raw-text-link");
  const copyPromptButton = fragment.querySelector(".copy-prompt-button");
  const copyTextButton = fragment.querySelector(".copy-text-button");

  title.textContent = problem.label;
  sectionLabel.textContent = section.shortLabel;
  summary.textContent = problem.summary;
  rawTextLink.href = textUrl;

  audioLink.href = mp3Url;
  audioPlayer.src = mp3Url;

  if (problem.audioReady) {
    badge.textContent = "Audio Ready";
    badge.classList.add("status-ready");
  } else {
    badge.textContent = "Narration Only";
    badge.classList.add("status-missing");
    audioLink.textContent = "MP3 Missing";
    audioLink.classList.remove("action-primary");
    audioLink.classList.add("action-secondary");
    audioLink.removeAttribute("href");
    audioLink.setAttribute("aria-disabled", "true");
    audioPlayer.hidden = true;
  }

  let cachedNarration = null;
  let loadingNarration = null;

  async function ensureNarration() {
    if (cachedNarration) {
      return cachedNarration;
    }
    if (!loadingNarration) {
      loadingNarration = fetchText(textUrl).then((text) => {
        cachedNarration = text;
        narrationContent.textContent = text;
        return text;
      }).catch((error) => {
        narrationContent.textContent = "Failed to load narration text.";
        throw error;
      });
    }
    return loadingNarration;
  }

  details.addEventListener("toggle", async () => {
    if (details.open) {
      await ensureNarration();
      narrationToggle.textContent = "Hide Narration";
    } else {
      narrationToggle.textContent = "Show Narration";
    }
  });

  narrationToggle.addEventListener("click", async () => {
    details.open = !details.open;
    if (details.open) {
      await ensureNarration();
    }
  });

  copyPromptButton.addEventListener("click", async () => {
    const narration = await ensureNarration();
    await copyToClipboard(buildPrompt(problem, narration));
    copyPromptButton.textContent = "Copied";
    window.setTimeout(() => {
      copyPromptButton.textContent = "Copy ChatGPT Prompt";
    }, 1300);
  });

  copyTextButton.addEventListener("click", async () => {
    const narration = await ensureNarration();
    await copyToClipboard(narration);
    copyTextButton.textContent = "Copied";
    window.setTimeout(() => {
      copyTextButton.textContent = "Copy narration text";
    }, 1300);
  });

  return fragment;
}

function main() {
  const app = document.getElementById("app");
  sections.forEach((section) => {
    app.appendChild(createSection(section));
  });
}

main();
