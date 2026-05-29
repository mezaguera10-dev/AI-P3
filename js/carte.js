/**
 * Composant Carte — carte produit / forfait réutilisable (vanilla JS)
 * @param {Object} options
 * @param {string} options.titre
 * @param {string|number} options.prix
 * @param {string[]} options.caractéristiques
 * @param {string} [options.boutonLabel] - libellé du bouton (optionnel)
 * @param {function} [options.onBoutonClick] - callback au clic (optionnel)
 * @returns {{ element: HTMLElement, mount: function }}
 */
function Carte({ titre, prix, caractéristiques = [], boutonLabel, onBoutonClick }) {
  const article = document.createElement("article");
  article.className = "carte";

  const titleEl = document.createElement("h2");
  titleEl.className = "carte__title";
  titleEl.textContent = titre;

  const priceEl = document.createElement("p");
  priceEl.className = "carte__price";
  priceEl.textContent = typeof prix === "number" ? `${prix}€` : String(prix);

  const listEl = document.createElement("ul");
  listEl.className = "carte__features";
  caractéristiques.forEach((texte) => {
    const li = document.createElement("li");
    li.textContent = texte;
    listEl.appendChild(li);
  });

  article.append(titleEl, priceEl, listEl);

  if (boutonLabel) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "carte__btn";
    btn.textContent = boutonLabel;
    if (typeof onBoutonClick === "function") {
      btn.addEventListener("click", onBoutonClick);
    }
    article.appendChild(btn);
  }

  return {
    element: article,

    /**
     * Monte la carte dans un élément parent
     * @param {HTMLElement} parent
     * @returns {ReturnType<typeof Carte>}
     */
    mount(parent) {
      if (!parent || !(parent instanceof HTMLElement)) {
        throw new Error("Carte.mount() : parent doit être un HTMLElement");
      }
      parent.appendChild(this.element);
      return this;
    },
  };
}
