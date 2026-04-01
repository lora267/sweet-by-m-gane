// Base de données des produits
const produits = [
    {
        id: 1,
        nom: "Forêt Noire",
        description: "Gâteau au chocolat avec cerises fraîches",
        prix: 24.99,
        emoji: "🍰"
    },
    {
        id: 2,
        nom: "Framboisier",
        description: "Couches de blanc et framboise",
        prix: 26.99,
        emoji: "🍰"
    },
    {
        id: 3,
        nom: "Choux à la Crème",
        description: "Profiteroles artisanales",
        prix: 18.99,
        emoji: "🍮"
    },
    {
        id: 4,
        nom: "Tarte au Citron",
        description: "Crème de citron et pâte sablée",
        prix: 19.99,
        emoji: "🟨"
    },
    {
        id: 5,
        nom: "Tiramisu",
        description: "Classique italien aux saveurs délicates",
        prix: 16.99,
        emoji: "🟫"
    },
    {
        id: 6,
        nom: "Pavlova",
        description: "Meringue avec fruits rouges",
        prix: 22.99,
        emoji: "🍓"
    },
    {
        id: 7,
        nom: "Cheesecake New York",
        description: "Riche et onctueux",
        prix: 23.99,
        emoji: "🧀"
    },
    {
        id: 8,
        nom: "Éclair au Chocolat",
        description: "Pâte à choux farcie au chocolat",
        prix: 5.99,
        emoji: "🍫"
    }
];

// Panier
let panier = JSON.parse(localStorage.getItem('panier')) || [];

// Initialiser le site
document.addEventListener('DOMContentLoaded', () => {
    afficherProduits();
    mettreAJourPanier();
});

// Afficher tous les produits
function afficherProduits() {
    const grille = document.getElementById('grille-produits');
    grille.innerHTML = '';

    produits.forEach(produit => {
        const div = document.createElement('div');
        div.className = 'produit';
        div.innerHTML = `
            <div class="produit-image">${produit.emoji}</div>
            <div class="produit-info">
                <h3>${produit.nom}</h3>
                <p>${produit.description}</p>
                <div class="produit-prix">${produit.prix.toFixed(2)} €</div>
                <button class="btn-ajouter" onclick="ajouterAuPanier(${produit.id})">
                    Ajouter au panier
                </button>
            </div>
        `;
        grille.appendChild(div);
    });
}

// Ajouter un produit au panier
function ajouterAuPanier(idProduit) {
    const produit = produits.find(p => p.id === idProduit);
    const itemPanier = panier.find(item => item.id === idProduit);

    if (itemPanier) {
        itemPanier.quantite++;
    } else {
        panier.push({
            id: produit.id,
            nom: produit.nom,
            prix: produit.prix,
            quantite: 1
        });
    }

    sauvegarderPanier();
    mettreAJourPanier();
    
    // Animation feedback
    afficherNotification(`${produit.nom} ajouté au panier!`);
}

// Supprimer un produit du panier
function supprimerDuPanier(idProduit) {
    panier = panier.filter(item => item.id !== idProduit);
    sauvegarderPanier();
    mettreAJourPanier();
}

// Modifier la quantité
function modifierQuantite(idProduit, delta) {
    const item = panier.find(item => item.id === idProduit);
    if (item) {
        item.quantite += delta;
        if (item.quantite <= 0) {
            supprimerDuPanier(idProduit);
        } else {
            sauvegarderPanier();
            mettreAJourPanier();
        }
    }
}

// Mettre à jour l'affichage du panier
function mettreAJourPanier() {
    // Mettre à jour le compteur
    const countPanier = document.getElementById('count-panier');
    countPanier.textContent = panier.reduce((total, item) => total + item.quantite, 0);

    // Mettre à jour le contenu du panier dans la modal
    const contenuPanier = document.getElementById('contenu-panier');
    
    if (panier.length === 0) {
        contenuPanier.innerHTML = '<p style="text-align: center; color: #999;">Votre panier est vide</p>';
    } else {
        contenuPanier.innerHTML = panier.map(item => `
            <div class="item-panier">
                <div class="item-panier-info">
                    <h4>${item.nom}</h4>
                    <p class="item-panier-prix">${item.prix.toFixed(2)} € x ${item.quantite}</p>
                </div>
                <div class="item-panier-actions">
                    <button class="btn-quantite" onclick="modifierQuantite(${item.id}, -1)">-</button>
                    <span style="padding: 0 0.5rem; font-weight: bold;">${item.quantite}</span>
                    <button class="btn-quantite" onclick="modifierQuantite(${item.id}, 1)">+</button>
                    <button class="btn-supprimer" onclick="supprimerDuPanier(${item.id})">Supprimer</button>
                </div>
            </div>
        `).join('');
    }

    // Mettre à jour le total
    const total = panier.reduce((sum, item) => sum + (item.prix * item.quantite), 0);
    document.getElementById('total-prix').textContent = total.toFixed(2);
}

// Sauvegarder le panier dans localStorage
function sauvegarderPanier() {
    localStorage.setItem('panier', JSON.stringify(panier));
}

// Ouvrir/Fermer le modal du panier
function afficherPanier() {
    document.getElementById('modal-panier').style.display = 'block';
}

function fermerPanier() {
    document.getElementById('modal-panier').style.display = 'none';
}

// Clic sur le bouton panier
document.addEventListener('DOMContentLoaded', () => {
    const btnPanier = document.querySelector('.panier-btn');
    if (btnPanier) {
        btnPanier.addEventListener('click', afficherPanier);
    }
});

// Fermer le modal en cliquant en dehors
window.onclick = function(event) {
    const modal = document.getElementById('modal-panier');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Commander
function commander() {
    if (panier.length === 0) {
        alert('Votre panier est vide!');
        return;
    }

    const total = panier.reduce((sum, item) => sum + (item.prix * item.quantite), 0);
    alert(`Commande confirmée!\nTotal: ${total.toFixed(2)} €\n\nNous vous rappellerons pour confirmer la livraison.`);
    panier = [];
    sauvegarderPanier();
    mettreAJourPanier();
    fermerPanier();
}

// Afficher notification
function afficherNotification(message) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #d4a5a5 0%, #a77575 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 999;
        animation: slideIn 0.3s ease-out;
    `;
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(() => notif.remove(), 3000);
}

// Animation CSS pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Gestion du formulaire de contact
document.addEventListener('DOMContentLoaded', () => {
    const formulaire = document.querySelector('.formulaire-contact');
    if (formulaire) {
        formulaire.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Merci pour votre message! Nous vous répondrons très bientôt.');
            formulaire.reset();
        });
    }
});
