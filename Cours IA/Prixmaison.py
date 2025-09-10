import sys
print("Version Python utilisée :", sys.version)

import numpy as np
from sklearn.linear_model import LinearRegression

# Données d'entraînement
surface = np.array([[30], [50], [70], [90], [110]])
prix = np.array([150000, 200000, 250000, 300000, 350000])

# Création du modèle
model = LinearRegression()
model.fit(surface, prix)

# Nouvelles surfaces à prédire
nouvellesSurfaces = np.array([[60], [80], [40], [100]])
nouveauxPrix = model.predict(nouvellesSurfaces)

# Affichage clair
for surface, prix in zip(nouvellesSurfaces, nouveauxPrix):
    print(f"La maison pour une surface de {surface[0]} m² aura un prix de {prix:.2f} €")