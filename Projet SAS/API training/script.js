let test = document.querySelector("#Test");

let formulaire = document.querySelector("#FormMeteo");
let Ville = document.querySelector("#Ville");
document.querySelector("#MeteoVille").style.display="none";

function KelvinToCelsius(Température){
    let résultat = (Température-273.5).toFixed(1);
    return résultat
}
formulaire.addEventListener("submit",function(e){
    e.preventDefault();
    let VilleAChoisir = Ville.value;
    document.querySelector("#MeteoVille").style.display= VilleAChoisir ? "block" : "none";
    

    // Appel de l'API : 
    const ApiKey ='bbbbc50d65a2e39507fba064734c9d4f';
    let API=fetch(`http://api.openweathermap.org/data/2.5/forecast?q=${VilleAChoisir}&appid=${ApiKey}`)
        .then(response =>{
            if(!response.ok){
                throw new Error(`http error : ${response.status}`)
            }
            return response.json();
        })
    
        .then(data=>{
            console.log("Météo : ",data);
            // console.log("Température",KelvinToCelsius(data.list[0].main.temp),"°C");
            document.querySelector('#NomVille').innerHTML= data.city.name? data.city.name: "";
            const Temperatures = [];
            const Horaires= [];
            const Ressentis=[]
            data.list.forEach(item => {
                const temperature = KelvinToCelsius(item.main.temp)
                const horaire = item.dt_txt.split(" ")[1].substring(0, 5);
                const Ressenti = KelvinToCelsius(item.main.feels_like);
                Temperatures.push(temperature)
                Horaires.push(horaire);
                Ressentis.push(Ressenti);
                

            });
            return {
                Temperatures,
                Horaires,
                Ressentis
            }

        })
        .then(Table=>{
            const Corps = document.querySelector("#CorpsTable");
            Corps.innerHTML = "";

            for(let i=0;i<Table.Ressentis.length;i++){
                // Creation de cellules
                let td1= document.createElement("td");
                let td2= document.createElement("td");
                let td3 =document.createElement("td");
                // Mise à l'intérieur des informations
                td1.textContent = Table.Horaires[i]+"h";
                td2.textContent = Table.Temperatures[i]+ "°C";
                td3.textContent = Table.Ressentis[i]+ "°C";
                // Creation de la ligne
                let tr = document.createElement("tr");
                // Ajout des cellules dans la ligne
                tr.appendChild(td1);
                tr.appendChild(td2);
                tr.appendChild(td3);
                let Corps = document.querySelector("#CorpsTable")
                Corps.appendChild(tr)
            }

        })
        .catch(error => console.error("Erreur :", error))
})

        

