document.addEventListener('DOMContentLoaded',()=> {
    const cityIn=document.getElementById('city-input');
    const weather_btn=document.getElementById('weather-btn');
    const weatherInfo=document.getElementById('weatherInfo');
    const cityName=document.getElementById('city');
    const temp=document.getElementById('temp');
    const errmsg=document.getElementById("Errormsg");

    const API_KEY="fe34d7e8e84db96d2e598460e2dbfb29";

    weather_btn.addEventListener('click', async function () {
        const city=cityIn.value.trim();
        if (!city) return;

        try {
            const weatherdata= await fetchData(city);
            displayweather(weatherdata);
        }
        catch(error) {
            showErr();
        }
    })

    async function fetchData(city) {
        const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        const response= await fetch(url);
        console.log(response.ok);

        if(!response.ok) {
            showErr();
        }
        const data=await response.json();
        console.log(data)
        return data;
    }

    function displayweather(data) {
        const {name, main}=data;
        cityName.textContent=name;
        temp.textContent=`Temperature: ${main.temp}`;
        weatherInfo.classList.remove('hidden');
        errmsg.classList.add('hidden');
    }

    function showErr() {
        weatherInfo.classList.add('hidden');
        errmsg.classList.remove('hidden');
    }
})