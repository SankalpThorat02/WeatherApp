const API_KEY = "7ef9a9660e95c6abcb2ef03d51ca8442";
const url = "https://api.openweathermap.org/data/2.5/forecast?units=metric&appid=7ef9a9660e95c6abcb2ef03d51ca8442&q=";

async function getWeather(country) {
    try {
        const resp = await axios.get(url+country);
        return resp.data
    } catch (err) {
        console.error(err);
        return "No city found"
    }
}

let btn = document.querySelector("button");
let input = document.querySelector("input");

input.addEventListener("focus", () => {
    document.querySelector(".card").classList.add("shadow");
})

input.addEventListener("blur", () => {
    document.querySelector(".card").classList.remove("shadow");
})

btn.addEventListener("click", async () => {
    let country = input.value;
    let temp = await getWeather(country);

    if(temp == "No city found") {
        document.querySelector(".display").innerText = temp;
        document.querySelector(".info").innerText = "";
        console.log("No city found");
    }
    else {
        document.querySelector("p").innerText = temp.city.name;
        document.querySelector("h1").innerText = temp.list[1].main.temp + "° c";
        document.querySelector("img").setAttribute("src", "/assets/" + temp.list[1].weather[0].main + ".png");
        document.querySelector("#humidity").innerText = temp.list[1].main.humidity + "%";
        document.querySelector("#wind").innerText = temp.list[1].wind.speed + "km/hr"
    }
});

