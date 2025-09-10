# Exercice 1:Écris un programme qui demande un nombre à l’utilisateur et affiche s’il est pair ou impair.

# valeur=int(input("Donne moi un nombre et je te dirais si il est pair ou impair"))
# if valeur%2==1:
#     print(f"{valeur} est impair")
# else :
#     print(f"{valeur} est pair")


# Exercice 2:Demande un nombre à l’utilisateur, puis affiche la table de multiplication de ce nombre jusqu’à 10.
# valeur2=int(input("Doonne moi un nombre et je te donnerais sa table de multiplication"))

# for i in range(11):
#     résultat = i*valeur2
#     print(résultat)

# print("Maintenant tu vas me donner deux nombres et j'afficherais les tables se situant entre les 2  nombres")
# PremièreValeur=int(input("Donne moi la première valeur "))
# DeuxièmeValeur=int(input("Donne moi la deuxième valeur maintenant "))
# if DeuxièmeValeur>PremièreValeur:
#     NombreDeTableàAfficher=DeuxièmeValeur-PremièreValeur+1
# else:
#     print("La deuxième valeur doit être supérieur à la première")
#     exit()
# for i in range(NombreDeTableàAfficher):
#     print(f"Voici la table de {PremièreValeur}")
#     for j in range(11):
#         résultat=PremièreValeur*j
#         print (f"{j} * {PremièreValeur} = {résultat}")
#     PremièreValeur+=1


# Exercice 3:Écris un programme qui prend une liste de notes (ex : [12, 14, 9, 16]) et calcule : La moyenne,La note la plus haute,La note la plus basse

# TableauDeNote=[12,14,9,16]
# Total=0
# for i in range(len(TableauDeNote)):
#     Total+=TableauDeNote[i]
# Moyenne=Total/len(TableauDeNote)
# print(f'La moyenne de ces valeurs {TableauDeNote} est {Moyenne}')

# Ecris un programmme permettant d'afficher les nombres ^remiers situé entre 1 et 100


        
# Ecris un programme permettant d'afficher une pyramide d'étoile de la taille du nombre demander
TAillePyramide=int(input('DE quelle hauteur doit être la pyramide?'))

for i in range(1,TAillePyramide):
    print(i)
    print('#'*i)