// Import des modules
const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());            // autoriser les requêtes depuis ton React
app.use(express.json());    // lire du JSON dans les requêtes

// Exemple de "base de données" temporaire en mémoire
let models = [

];
let ronde =[
]

// Route GET pour récupérer les modèles
app.get("/models", (req, res) => {
  res.json(models);
});
app.get("/models/:id",(req,res)=>{
  const id = parseInt(req.params.id)
  res.json(models[id])
})

// Route POST pour ajouter un modèle
app.post("/models", (req, res) => {
  const newModel = req.body;
  models.push(newModel);
  res.status(201).json({ message: "Modèle sauvegardé", model: newModel });
});

// Route Delete pour supprimer un model
app.delete('/models/:id',(req,res)=>{
  const id= parseInt(req.params.id)
  const deletedModel= models[id]
  models.splice(id,1)
  res.status(201).json({ message: "Modèle supprimé", model : deletedModel });
});

// Route PUT pour modifier un model
app.put('/models/:id',(req,res)=>{
  const id = parseInt(req.params.id)
  const updatedModel=req.body
  models.splice(id,1,updatedModel)
  
})

// Route Get pour récupérer les Ronde
app.get('/ronde',(req,res)=>{
  res.json(ronde)
})

// Route Post pour ajouter les ronde
app.post('/ronde',(req,res)=>{
  const newRonde= req.body
  ronde.push(newRonde)  
  res.status(201).json({ message: "Modèle sauvegardé", model: newRonde })
})

// app.get("/models",(req,res)=>{
//   const reponsePage= parseInt(req.query.page)
//   const reponseLimit= parseInt(req.query.limit)
//   const startIndex= (reponsePage-1)*reponseLimit
//   const lastIndex = startIndex+reponseLimit

//   const results= models.slice(startIndex,lastIndex)
//   res.json(results)
// })

// Lancer le serveur
app.listen(5000, () => {
  console.log("✅ Backend démarré sur http://localhost:5000/models");
});