using System;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
// TODO, étape 1 : instancier un objet de la classe Livre et affecter cet objet à une variable nommée monLivre
class Livre
{
    public string Titre;
    public string Auteur;
    public int NombreDePages;
}

// TODO, étape 2 : affecter une valeur aux champs titre, auteur et nombre de pages de votre objet
// class VentedeTicket
// {
//     public string Nom;
//     public string[] CatégoriePlace = ["tcheap", "Normal", "Luxe"];
//     public int NombredePlace;

//     public int PrixTotal;


//     public void Acheter()
//     {
//         Console.WriteLine("Quel est votre Nom?");
//         Nom = Console.ReadLine();
//         Console.WriteLine("Choisissez lacatégorie entre les différentes places" + NomCategorie(CatégoriePlace));


//     }
//     static string NomCategorie(string[] Tableaux)
//     {
//         return string.Join(",", Tableaux);
//     }

// }

class Produit
{
    public string nom;
    public float prix;
    public int quantité;

    public float ValeurTotaleProduitPossede()
    {
        float Total = 0;
        Total = prix * quantité;
        return Total;
    }

    public void AffichageProduit()
    {
        Console.WriteLine(nom + " à l'unité coûte " + prix + "€. Vous  possédé" + quantité + " produits. Ce qui donne une valeur totale de " + ValeurTotaleProduitPossede());
    }

}
class Program
{
    static void Main()
    {
        Console.WriteLine("Combien de Produit Voulez Vous enregistrer?");
        int NombredeProduit = int.Parse(Console.ReadLine());

        List<Produit> produits = new List<Produit>();
        for (int i = 0; i < NombredeProduit; i++)
        {

            Produit produit = new Produit();
            string suffixe;
            if (i + 1 == 1)
            {
                suffixe = "er";
            }
            else
            {
                suffixe = "eme";
            }

            Console.WriteLine("Quel est le nom du " + (i + 1) + suffixe + " produit");
            produit.nom = Console.ReadLine();

            Console.WriteLine("Quel est le prix à l'unité de" + produit.nom);
            produit.prix = float.Parse(Console.ReadLine());

            Console.WriteLine("Quelle est la quantité de" + produit.nom);
            produit.quantité = int.Parse(Console.ReadLine());
            produits.Add(produit);
        }
        foreach (Produit p in produits)
        {
            p.AffichageProduit();
        }

    }
    public static void DireBonjour()
    {
        Console.WriteLine("");
    }

}
