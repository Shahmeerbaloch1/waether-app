let form = document.getElementById("form");
        let profile = document.getElementById("profile");
        let getUser = async (userName) => {
          let response = await fetch(`https://api.weatherapi.com/v1/current.json?key=8060f298a97c40c498942850243011&q=${userName}&aqi=no`);
          return await response.json();
        };
        
        function htmlRender(res) {
          profile.innerHTML = `
            <div class="name">
                    <div>${res.location.name}</div>
                </div>
                <div class="location">
                    <div>${res.location.country}</div>
                    <div>localtime </div>
                </div>
                <div class="temp">
                    <div>${res.location.localtime}</div>
                </div>
                 <div class="temp">
                <div>${res.current.temp_c}°C</div>
                </div>
                <div class="text">
                    <div>${res.current.condition.text}</div>
                </div>
               
                <div class="icon">
                    <img src="${res.current.condition.icon}" alt="">
                </div>
            `;
        }
        
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          let userValue = e.target.search.value;
          if (userValue == "") {
            return alert("Please Enter User Name");
          } else {
            getUser(userValue)
              .then((res) => {
                htmlRender(res);
              })
              .catch((err) => {
                console.log(err);
              });
          }
          form.reset();
        });
        
        window.addEventListener("load", () => {
          getUser("London")
            .then((res) => {
              htmlRender(res);
            })
            .catch((err) => {
              console.log(err);
            });
        });
