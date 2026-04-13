const knapp = document.getElementById("sokeKnapp");
const felt = document.getElementById("skrivefelt");
const visning = document.getElementById("visning");

const data = {
    "characters": [
        {
            "id": 1344,
            "name": "Naruto Uzumaki",
            "images": ["https://static.wikia.nocookie.net/naruto/images/d/d6/Naruto_Part_I.png"],
            "personal": { "birthdate": "October 10" },
            "natureType": ["Wind", "Lightning", "Earth"]
        },
        {
            "id": 1307,
            "name": "Sasuke Uchiha",
            "images": ["https://static.wikia.nocookie.net/naruto/images/2/21/Sasuke_Part_1.png"],
            "personal": { "birthdate": "July 23" },
            "natureType": ["Lightning", "Fire"]
        },
    
        {
            "id": 1306,
            "name": "Minato Namikaze",
            "images": ["https://static.wikia.nocookie.net/naruto/images/7/71/Minato_Namikaze.png/revision/latest?cb=20160125175116"],
            "personal": { "birthdate": "January 25" },
            "natureType": ["Lightning", "Wind-style"]
        },

         {
            "id": 1305,
            "name": "itachi uchiha",
            "images": ["https://static.wikia.nocookie.net/fourworldseries/images/a/a1/Itachi_Uchiha.png/revision/latest?cb=20170606095251"],
            "personal": { "birthdate": " June 9th" },
            "natureType": ["Fire"]
        }


    ]
};

knapp.onclick = function() {
    
    let sok = felt.value.toLowerCase();

    
    let funnet = data.characters.find(k => k.name.toLowerCase().includes(sok));

    if (funnet) {
        let navn = funnet.name;
        let bilde = funnet.images[0];
        let bursdag = funnet.personal.birthdate;
        
        let evner = funnet.natureType || funnet.uniqueTraits || "Ingen spesielle evner";

        visning.innerHTML = `
            <div class="karakter-kort">
                <img src="${bilde}" alt="${navn}">
                <h2>Name: ${navn}</h2>
                <p><strong>Birthdate:</strong> ${bursdag}</p>
                <p><strong>Unique Traits:</strong> ${evner}</p>
            </div>
        `;
    } else {
        visning.innerHTML = "<p>Fant ingen karakter. Prøv f.eks 'Sasuke'</p>";
    }
};