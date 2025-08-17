function handleClick() {
  const countryName = document.getElementById("country-name").value;
  const error = document.getElementById("error");
  const apiKey = "142d0f48e0ccf5d407999092e876c49a";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${countryName}&appid=${apiKey}&units=metric`;
  console.log("search bar " + countryName);

  if (countryName == "") {
    alert("please enter the country Name");
    return;
  }

  fetch(url)
    .then((res) => {
      if (!res.ok) {
        throw new Error(" Invalid Country Name");
      }

      return res.json();
    })

    .then((data) => {
      document.getElementById("data").innerText =
        "Country Name: " + countryName;
      const humidity = data.main.humidity;
      const temperature = data.main.temp;
      const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
      const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();
      const windSpeed = data.wind.speed;
      document.getElementById("humidity").innerText = humidity + "%";
      document.getElementById("temperature").innerText = temperature + "";
      document.getElementById("sunrise").innerText = sunrise + "";
      document.getElementById("sunset").innerText = sunset + "";
      document.getElementById("wind").innerText = windSpeed + "";
    })

    .catch((err) => {
      error.textContent = "please enter a valid Country ";
      console.log("Error fetching data", err);
    });
}
