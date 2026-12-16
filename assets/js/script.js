document.addEventListener("DOMContentLoaded", () => {
  if (typeof QUIZ_CONFIG === "undefined") return;

  const app = document.getElementById("quiz-app");
  let currentIndex = 0;
  let answers = new Array(QUIZ_CONFIG.questions.length).fill(null);
  let userInfo = { prenom: "", nom: "", email: "" };
  let leadSent = false;

  renderIntro();

  function renderIntro() {
    const metaHtml = QUIZ_CONFIG.metaItems
      .map((item) => `<span>• ${escapeHtml(item)}</span>`)
      .join("");

    app.innerHTML = `
      <div class="badge">${escapeHtml(QUIZ_CONFIG.badge)}</div>
      <h1>${escapeHtml(QUIZ_CONFIG.title)}</h1>
      <p class="muted">${escapeHtml(QUIZ_CONFIG.subtitle)}</p>
      <div class="meta-bar">${metaHtml}</div>

      <form id="lead-form">
        <div class="form-grid">
          <div class="form-group">
            <label for="prenom">Prénom *</label>
            <input type="text" id="prenom" name="prenom" required placeholder="Votre prénom" value="${escapeHtml(userInfo.prenom)}" />
          </div>
          <div class="form-group">
            <label for="nom">Nom *</label>
            <input type="text" id="nom" name="nom" required placeholder="Votre nom" value="${escapeHtml(userInfo.nom)}" />
          </div>
          <div class="form-group full-width">
            <label for="email">Adresse e-mail *</label>
            <input type="email" id="email" name="email" required placeholder="exemple@domaine.fr" value="${escapeHtml(userInfo.email)}" />
          </div>
        </div>
        <div class="rgpd-box">
  <label class="rgpd-label" for="rgpd-consent">
    <input type="checkbox" id="rgpd-consent" name="rgpdConsent" required />
    <span>
      J'accepte que <strong>CtonCap</strong> collecte et traite mes données personnelles (prénom, nom, adresse e-mail, réponses au test et choix de recontact) afin d'afficher mon résultat, enregistrer ma participation et, si je le souhaite, me recontacter dans le cadre de ma démarche d'évolution professionnelle, conformément à la politique de confidentialité RGPD de CtonCap. *
    </span>
  </label>
</div>
        <div style="margin-top: 22px;">
          <button type="submit" class="btn btn-primary">Commencer le test</button>
        </div>
      </form>

      <p class="disclaimer-small">${escapeHtml(QUIZ_CONFIG.disclaimerSmall)}</p>
    `;

    document.getElementById("lead-form").addEventListener("submit", (e) => {
      e.preventDefault();
      userInfo = {
        prenom: document.getElementById("prenom").value.trim(),
        nom: document.getElementById("nom").value.trim(),
        email: document.getElementById("email").value.trim()
      };
      const rgpdInput = document.getElementById("rgpd-consent");
if (!rgpdInput || !rgpdInput.checked) {
  alert("Merci de cocher la case d'acceptation RGPD pour démarrer le test.");
  if (rgpdInput) rgpdInput.focus();
  return;
}
      if (!userInfo.prenom || !userInfo.nom || !userInfo.email) return;
      currentIndex = 0;
      renderQuestion();
    });
  }

  function renderQuestion() {
    const total = QUIZ_CONFIG.questions.length;
    const questionText = QUIZ_CONFIG.questions[currentIndex];
    const progressPercent = Math.round(((currentIndex + 1) / total) * 100);
    const selectedChoiceIndex = answers[currentIndex];

    const optionsHtml = QUIZ_CONFIG.choices
      .map((choice, idx) => {
        const isSelected = selectedChoiceIndex === idx ? "selected" : "";
        return `
          <button type="button" class="option-btn ${isSelected}" data-choice="${idx}">
            <span>${escapeHtml(choice.label)}</span>
          </button>
        `;
      })
      .join("");

    app.innerHTML = `
      <div class="progress-wrapper">
        <div class="progress-header">
          <span>Question ${currentIndex + 1} sur ${total}</span>
          <span>${progressPercent}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${progressPercent}%;"></div>
        </div>
      </div>

      <h2>${escapeHtml(questionText)}</h2>
      <p class="muted">Choisissez la réponse qui correspond le mieux à votre situation.</p>

      <div class="options-list">
        ${optionsHtml}
      </div>

      <div class="nav-buttons">
        <button type="button" id="prev-btn" class="btn btn-secondary" ${currentIndex === 0 ? "disabled" : ""}>
          Précédent
        </button>
        <button type="button" id="next-btn" class="btn btn-primary" ${selectedChoiceIndex === null ? "disabled" : ""}>
          ${currentIndex === total - 1 ? "Voir mon résultat" : "Suivant"}
        </button>
      </div>

      <p class="disclaimer-small">${escapeHtml(QUIZ_CONFIG.disclaimerSmall)}</p>
    `;

    document.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const choiceIdx = Number(btn.getAttribute("data-choice"));
        answers[currentIndex] = choiceIdx;
        document.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        document.getElementById("next-btn").disabled = false;
      });
    });

    document.getElementById("prev-btn").addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
      }
    });

    document.getElementById("next-btn").addEventListener("click", () => {
      if (answers[currentIndex] === null) return;
      if (currentIndex < total - 1) {
        currentIndex++;
        renderQuestion();
      } else {
        const totalScore = calculateScore();
        const profile = getProfile(totalScore);
        // Envoi automatique du résultat initial (recontact = false)
        sendToGoogleSheets(totalScore, profile, false);
        renderResult(totalScore, profile);
      }
    });
  }

  function calculateScore() {
    return answers.reduce((sum, choiceIdx) => {
      if (choiceIdx === null) return sum;
      return sum + QUIZ_CONFIG.choices[choiceIdx].points;
    }, 0);
  }

  function getProfile(score) {
    return (
      QUIZ_CONFIG.profiles.find((p) => score >= p.min && score <= p.max) ||
      QUIZ_CONFIG.profiles[QUIZ_CONFIG.profiles.length - 1]
    );
  }

  function formatDetailedAnswers() {
    return QUIZ_CONFIG.questions
      .map((q, i) => {
        const c = answers[i] !== null ? QUIZ_CONFIG.choices[answers[i]].label : "Non répondu";
        const pts = answers[i] !== null ? QUIZ_CONFIG.choices[answers[i]].points : 0;
        return `Q${i + 1}: ${c} (${pts} pt)`;
      })
      .join(" | ");
  }

  function sendToGoogleSheets(score, profile, recontact) {
    if (
      !QUIZ_CONFIG.googleScriptUrl ||
      QUIZ_CONFIG.googleScriptUrl.startsWith("COLLE_ICI")
    ) {
      return Promise.resolve({ skipped: true });
    }

    const payload = {
      prenom: userInfo.prenom,
      nom: userInfo.nom,
      email: userInfo.email,
      score: score,
      profil: profile.name,
      orientation: profile.orientation,
      recontact: recontact,
      reponses: formatDetailedAnswers()
    };

    return fetch(QUIZ_CONFIG.googleScriptUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    }).then(() => ({ skipped: false }));
  }

  function renderResult(score, profile) {
    app.innerHTML = `
      <div class="badge">Votre synthèse · ${escapeHtml(userInfo.prenom)}</div>
      <div class="result-banner">
        <div class="result-score">Score obtenu : ${score} / 45</div>
        <h2>Profil : ${escapeHtml(profile.name)}</h2>
        <div class="result-orientation">Orientation suggérée : ${escapeHtml(profile.orientation)}</div>
      </div>

      <h3>Ce que reflète votre score</h3>
      <p>${escapeHtml(profile.summary)}</p>

      <h3>Pour aller au-delà de l'étiquette</h3>
      <p>${escapeHtml(profile.nuance)}</p>

      <h3>Une première piste concrète</h3>
      <p>${escapeHtml(profile.actionTip)}</p>

      <h3>Recommandation CtonCap</h3>
      <p>${escapeHtml(profile.recommendation)}</p>

      <div class="recontact-box">
        <label class="checkbox-label" for="recontact-checkbox">
          <input type="checkbox" id="recontact-checkbox" />
          <span>Souhaitez-vous être recontacté(e) par CtonCap pour échanger sur votre situation ?</span>
        </label>
        <div id="recontact-status" class="status-msg"></div>
      </div>

      <p class="disclaimer-small">${escapeHtml(QUIZ_CONFIG.gridDisclaimer)}<br />${escapeHtml(QUIZ_CONFIG.disclaimerSmall)}</p>

      <div style="margin-top: 22px; display: flex; gap: 12px; flex-wrap: wrap;">
        <button type="button" id="restart-btn" class="btn btn-secondary">Refaire le test</button>
        <a href="https://www.ctoncap.com/" target="_blank" rel="noopener" class="btn btn-primary">Découvrir CtonCap</a>
      </div>
    `;

    const checkbox = document.getElementById("recontact-checkbox");
    const statusEl = document.getElementById("recontact-status");

    checkbox.addEventListener("change", () => {
      const wantsContact = checkbox.checked;
      sendToGoogleSheets(score, profile, wantsContact).then((res) => {
        if (res.skipped) {
          statusEl.className = "status-msg";
          statusEl.textContent = wantsContact
            ? "Choix enregistré (pensez à ajouter l'URL Google Apps Script dans quiz.js pour la réception en ligne)."
            : "";
          return;
        }
        statusEl.className = "status-msg status-success";
        statusEl.textContent = wantsContact
          ? "Merci, votre souhait d'être recontacté(e) a bien été enregistré."
          : "Votre préférence a été mise à jour.";
      });
    });

    document.getElementById("restart-btn").addEventListener("click", () => {
      answers = new Array(QUIZ_CONFIG.questions.length).fill(null);
      currentIndex = 0;
      renderIntro();
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
});
