// criando a variavel para segurar as informações da key da API utilizada
const VITE_TOKEN = import.meta.env.VITE_TOKEN

// criação de variaveis que são usadas no codigo
const selectedCity = document.querySelector('#cityInput');
const searchBtn = document.querySelector('#searchBtn');
const cityWthr = document.querySelector('#w-city');
const tempWthr = document.querySelector('#w-temp');
const descWthr = document.querySelector('#w-desc');
const humidityWthr = document.querySelector('#w-humidity');
const windWthr = document.querySelector('#w-wind');
const loadingInfo = document.querySelector('#loading');
const infoWindow = document.querySelector('#campo-de-info');
const errorText = document.querySelector('#error');
const form = document.querySelector('#searchForm');
const citySug = document.querySelector('#sugestoes-de-cidade');
const forecastList = document.querySelector('#resultado-de-previsao');

// deixa desabilitado ao abrir a pagina assim ele ja começa desabilitado des do inicio
if(selectedCity.value === '') {
  searchBtn.disabled = true;
};
// desabilitar o botão enquanto não houver um valor no search input / ele fica lendo o que esta escrito no input para que no momento que algo for
// escrito ele ativa e quando estiver sem nada ele desabilita.
selectedCity.addEventListener('input', async () => {
  searchBtn.disabled = selectedCity.value.trim() === '';
// faz com que ao escrever menos de 3 letras e apertar enter nada acontece
  const input = selectedCity.value.trim();
  if(input < 2) {
    citySug.innerHTML = '';
    return;
  }
  // faz com que a variavel segure o resultado da função utilizando o input(nesse caso o selectedCity.value, com trim para ele ignorar os espaços entre as palavras)
  const resultados = await searchLocations(selectedCity.value.trim());
  // reseta o campo de informações da tela para a preencher com as novas informações mais adiante
  forecastList.innerHTML = '';
  citySug.innerHTML = '';
    cityWthr.innerText = '';
  tempWthr.innerText = '';
  descWthr.innerText = '';
  humidityWthr.innerText = '';
  windWthr.innerText = '';
  // faz com que rode um "for" para que crie um li que armazenara um array com as informações de cada cidade que foi autopreenchida 
  resultados.forEach(local => {
    const li = document.createElement('li');
    // botanto as informações que retornaram da API para o li
    li.textContent = `${local.name}, ${local.region}, ${local.country}`;
    //cria um botão que ao clicar ele me da uma previsão do tempo daqui a 7 dias
    const previsionButton = document.createElement('button');
    previsionButton.id = "prevision";
    previsionButton.innerText = 'Ver previsão';
    li.appendChild(previsionButton);
    // cria um listener que ao clicar ele me da as informações dos proximos 7 dias
    previsionButton.addEventListener('click', async (event) => {
      event.stopPropagation()
      citySug.innerHTML = '';
      // Peço a requisição da API com &q=${local.lat},${local.lon} para pegar latitude e longitude para pegar o local exato, mais seguro que só o nome
      const url = `http://api.weatherapi.com/v1/forecast.json?key=${VITE_TOKEN}&q=${local.lat},${local.lon}&days=7&lang=pt`
      try {
        const response = await fetch(url);
        if(!response.ok) {
          throw new Error(`HTTP error ${response.status}`);
        }
        const data = await response.json();
   
        const forecastList = document.querySelector('#resultado-de-previsao');
        const forecastDay = data.forecast.forecastday;
        const cityTitle = document.createElement('div');
        cityTitle.innerText = `${data.location.name} - previsão 7 dias`;
        forecastList.appendChild(cityTitle);

        for(let index = 1; index < forecastDay.length; index += 1) {
          const day = forecastDay[index];

          const dayElement = document.createElement('div');
          dayElement.innerHTML = `
          <h3>${day.date}</h3>
          <p>Max: ${day.day.maxtemp_c}</p>
          <p>Min: ${day.day.mintemp_c}</p>
          <p>Clima ${day.day.condition.text}</p>`;

          forecastList.appendChild(dayElement);
        }
      } catch(error) {
        console.log(`Erro ao buscar locais ${error.message}`);
        return
      }
    })
    // ao clicar no li ele seleciona a cidade e exibe as informações do tempo dela atraves da função getWeather()
    li.addEventListener('click', () => {
      selectedCity.value = local.name;
      citySug.innerHTML = '';
      getWeather()
    })
    citySug.appendChild(li);
  });
});
// função para pegar as informações do tempo do local selecionado e exibir na tela
const  getWeather = async () => {
  citySug.innerHTML = "";
// se ao ao ativar a função não tiver nada escrito no input ele vai abrir uma mensagem de erro avisando que esta vazio
  if(selectedCity.value === '') {
    document.querySelector('#custom-alert').style.display = 'flex';
    //ao clicar no botão ele fecha a mensagem
    document.querySelector('#close-btn').onclick = function() {
    document.querySelector('#custom-alert').style.display = 'none';
    };
  }
  // ao acionar a função primeiro ele apaga todas as informações da tela
  cityWthr.innerText = '';
  tempWthr.innerText = '';
  descWthr.innerText = '';
  humidityWthr.innerText = '';
  windWthr.innerText = '';
  // enquanto o programa esta lendo as informações para apresenta-las na tela vai ficar escrito na janela um loading...
  loadingInfo.style.display = "flex";
  //Usamos a função encodeURIComponent().Ela transforma caracteres problemáticos (espaços, acentos, símbolos) em uma forma segura para URL.
  // Exemplo no console: encodeURIComponent("rio de janeiro") retorna "rio%20de%20janeiro"
  // seleciona o que esta no input e deixa escrito de uma maneira para ser lida pela requisição da API
  const cidade = encodeURIComponent(selectedCity.value.trim());
  const url = `http://api.weatherapi.com/v1/current.json?key=${VITE_TOKEN}&q=${cidade}&lang=pt`;
  // faz o fetch do que foi requisitado e transfere para as variaveis que representam cada informação de clima 
  try {
    const response = await fetch(url);
    if(!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    if(data.error) {
      throw new Error(data.error.message);
    }
    cityWthr.innerText = data.location.name;
    tempWthr.innerText = `Temperatura de ${data.current.temp_c} celcius`;
    descWthr.innerText = `Clima ${data.current.condition.text}`;
    humidityWthr.innerText = `Humidade de ${data.current.humidity}%`;
    windWthr.innerText = `Ventos de ${data.current.wind_kph} Kph`; 
    errorText.innerText = "";
    loadingInfo.style.display = "none";
  } catch (error) {
    console.log(`Error getting data: ${error.message}`);
    document.querySelector('#custom-alert').style.display = 'flex';
    document.getElementById('close_btn').onclick = function() {
      document.getElementById('custom-alert').style.display = 'none';
    };
  }
}
// faz com que eu posso ativar a informação do input tanto clicando no botão de pesquisar quanto apertando enter na propria barra do input.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  getWeather();
})
// função criada para pegar os locais que aparaceram quando o autocomplete pegar tudo que tiver a palavra do input em questão
// ex: se escrever 'rio' no input e apertar enter, ele vai me dar todos os locais no database da API que tenham rio no nome.
// o event nesse caso seria o resutado do input ex: se escrever "rio" a palavra "rio" substituirá o event.
const searchLocations = async (event) => {
  const url = `http://api.weatherapi.com/v1/search.json?key=${VITE_TOKEN}&q=${encodeURIComponent(event)}&lang=pt`

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP status ${response.status}`);
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(`Erro ao buscar locais: ${error.message}`);
    return [];
    
  }
}

