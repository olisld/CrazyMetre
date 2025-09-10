const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NTI2M2Y4ZDg0ZTIwZDFkNTNlNjM5M2EyMDI4N2RlOSIsIm5iZiI6MTc1NTYxMDUxMS43MjMsInN1YiI6IjY4YTQ3ZDhmZTMwOWZiN2ZlNGZlNWNiNyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.2AcIHP7LbJk1_f7bRSEGat8U9DbLH5llqiwwd68yT58'
  }
};
// Recupération des différentes balises html
let TitreFilm = document.querySelector("#film");
let FormulaireFilm = document.querySelector("#FormFilm")
let AffichageTitre = document.querySelector("#FilmChoisi")
let AffichageDiv = document.querySelector("#FilmInfo")

AffichageDiv.style.display ="none"

FormulaireFilm.addEventListener("submit",function(e){
    e.preventDefault();
    let FilmChoisi = TitreFilm.value;
    AffichageDiv.style.display = FilmChoisi ? "block" : "none";
    AffichageTitre.textContent = FilmChoisi;

    CallAPI(FilmChoisi,options)
})

function CallAPI(Film,options){
    let td1=document.createElement("td");
    let td2=document.createElement("td");
    let td3=document.createElement("td");

    let tr=document.createElement("tr")
    let Table = document.querySelector("#CorpsTableFilm")
    fetch(`https://api.themoviedb.org/3/search/movie?query=${Film}&include_adult=false&language=fr-FR&page=1`, options)
  .then(res => res.json())
  .then(data => 
    {
        let film = data.results[0];
        console.log(data)
        let Titre =film.original_title;
        let DateSortie= film.release_date;
        let Resume = film.overview;
        let image= film.poster_path;
        console.log("Titre du film: "+ Titre);
        return {
            Titre,
            DateSortie,
            Resume,
            image
        }
    })
    .then(Info =>{
        td1.textContent = Info.Titre
        td2.textContent = Info.DateSortie
        td3.textContent = Info.Resume
        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        Table.appendChild(tr);
    })
  .catch(err => console.error(err));
}

