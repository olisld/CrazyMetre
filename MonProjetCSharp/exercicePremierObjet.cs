class Livre
{
    public string Titre = "";
    public string Auteur = "";
    public int NombreDePages;
}

class Program
{
    static void Main(string[] args)
    {

        // TODO, étape 1 : instancier un objet de la classe Livre et affecter cet objet à une variable nommée monLivre
        Livre monLivre = new Livre();
        Livre tonLivre = new Livre();

        // TODO, étape 2 : affecter une valeur aux champs titre, auteur et nombre de pages de votre objet
        monLivre.Titre = "One Piece";
        monLivre.Auteur = "Eichiro Oda";
        monLivre.NombreDePages = 200;

        tonLivre.Titre = "jujutsu kaisen";
        tonLivre.Auteur = "gigi hotomo ";
        tonLivre.NombreDePages = 300;

        // Afficher le contenu des champs de cet objet 

        // Console.WriteLine("Le titre du livre est " + monLivre.Titre);
        // Console.WriteLine("Son auteur est " + monLivre.Auteur);
        // Console.WriteLine("Il compte " + monLivre.NombreDePages + " pages");

        // Console.WriteLine("Le titre du livre est " + tonLivre.Titre);
        // Console.WriteLine("Son auteur est " + tonLivre.Auteur);
        // Console.WriteLine("Il compte " + tonLivre.NombreDePages + " pages");


        // exercice declaration d'un tableau

        // TODO : Déclarer une variable nommée couleurs d'un array de string de longueur 5
        string[] couleurs = new string[5];

        // TODO : Remplir le tableau avec les couleurs demandées dans le README.md
        couleurs[0] = "rouge";
        couleurs[1] = "jaune";
        couleurs[2] = "orange";
        couleurs[3] = "vert";
        couleurs[4] = "bleu";

        // TODO : Remplacer vert par émeraude dans le tableau
        couleurs[3] = "emeraude";

        // Afficher le contenu du tableau

        // foreach (string couleur in couleurs)
        // {
        //     Console.WriteLine(couleur);
        // }

        // exercice sur les listes:

        // TODO : Remplacer le ?? par le code approprié pour créer une liste de chaînes

        IList<string> invites = new List<string>();

        // TODO : Ajouter Joe, Martin et Marie à la liste.
        invites.Add("Joe");
        invites.Add("Martin");
        invites.Add("Marie");

        // TODO : Compléter l'instruction suivante en remplaçant le ?? pour afficher la taille de la liste

        // Console.WriteLine(invites.Count);

        // TODO : Remplacer Martin par Jean dans la liste
        invites[1] = "Jean";

        // TODO : Retirer Joe de la liste
        invites.RemoveAt(0);

        // Afficher le contenu de la liste

        // Console.WriteLine("Les invités sont :");
        // foreach (string invite in invites)
        // {
        //     Console.WriteLine(invite);
        // }

        // exercice sur les ensembles:


        ISet<string> ingredients = new HashSet<string>();
        ingredients.Add("sucre");
        ingredients.Add("chocolat");
        ingredients.Add("beurre");
        ingredients.Add("vanille");

        // TODO : ajouter un autre ingrédient à l'ensemble
        ingredients.Add("oeuf");

        // TODO : retirer la vanille de l'ensemble
        ingredients.Remove("vanille");

        // Afficher la liste des ingrédients

        // Console.WriteLine("Voici la liste de nos ingrédients");
        // foreach (string ingredient in ingredients)
        // {
        //     Console.WriteLine(ingredient);
        // }

        // exercice sur les dictionnaires
        IDictionary<string, int> mois = new Dictionary<string, int>();

        // TODO : Remplacer les noms par des constantes de type chaine de caractères
        const string Juin = "Juin";
        const string Septembre = "Septembre";
        const string Mars = "Mars";
        mois.Add(Juin, 6);
        mois.Add(Septembre, 9);
        mois.Add(Mars, 5);

        // TODO : Corriger la valeur de Mars avec (3)
        mois["Mars"] = 3;

        // TODO : Retirer Juin
        mois.Remove("Juin");

        // Afficher le contenu du dictionnaire
        Console.WriteLine("La liste des mois est :");
        foreach (KeyValuePair<string, int> clePaire in mois)
        {
            Console.WriteLine(clePaire.Value + " est le numéro du mois de " + clePaire.Key.ToString() + " de l'année ");
        }


    }
}

