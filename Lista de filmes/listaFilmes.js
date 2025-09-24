/*console.log('teste');

const filmes = [

{
    nome:"shrek",
    dataLançamento:2025,
    linguagem: "ingles",
    favorito: true
},

{
    nome:"sonic",
    dataLançamento:2025,
    linguagem:"mandarim",
    favorito:false
},

{
    nome: "batima",
    dataLançamento:1820,
    linguagem: "mongol",
favorito:true
}


]
const filmeOdiados = filmes.filter(filme => filme.favorito===false);
console.log('Os filmes não favoritos são: ',filmeOdiados);



console.log('Filmes')

const filmes = [
 {
 "nome": "O Labirinto do Fauno",
 "lancamento": 2006,
 "diretores": ["Guillermo del Toro"],
 "generos": ["Fantasia"]
 },
 {
 "nome": "As Crônicas de Nárnia: O Leão, a Feiticeira e o Guarda-Roupa",
 "lancamento": 2005,
 "diretores": ["Andrew Adamson"],
 "generos": ["Fantasia", "Aventura"]
 }
 // ... mais filmes
];

const lista = filmes.forEach(fil);
console.log(lista.nome)
*/

const filmes = [
  {
    nome: "O Labirinto do Fauno",
    lancamento: 2006,
    diretores: ["Guillermo del Toro"],
    generos: ["Fantasia"]
  },
  {
    nome: "As Crônicas de Nárnia: O Leão, a Feiticeira e o Guarda-Roupa",
    lancamento: 2005,
    diretores: ["Andrew Adamson"],
    generos: ["Fantasia", "Aventura"]
  }
  // ... mais filmes
];

function extrairNomesELancamentos(filmesArray) {
  const resultado = [];

  filmesArray.forEach(filme => {
    resultado.push({
      nome: filme.nome,
      lancamento: filme.lancamento
    });
  });

  return resultado;
}

// Exemplo de uso:
const filmesResumidos = extrairNomesELancamentos(filmes);
console.log(filmesResumidos);
