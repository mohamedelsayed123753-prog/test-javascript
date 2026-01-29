$(function () {
    if ($("#country").length) {
        $("#country").select2();
    }

    let links = document.querySelectorAll(".menu-link");

    for (let i = 0; i < links.length; i++) {
        if (links[i].href === window.location.href) {
            links[i].classList.add("active");
        }
    }

});

$(document).ready(function () {
    loadCountries();
});




function loadCountries() {

    fetch("https://countriesnow.space/api/v0.1/countries/positions")

        .then(function (response) {
            return response.json();
        })

        .then(function (result) {

            console.log(result);

            var data = result.data;

            var countrySelect = $("#country");

            countrySelect.html('<option value="">Select Country</option>');

            data.sort(function (a, b) {
                return a.name.localeCompare(b.name);
            });

            data.forEach(function (country) {

                var name = country.name;
                var code = country.iso2.toLowerCase();

                countrySelect.append(
                    `<option value="${code}">${name}</option>`
                );

            });

            $("#country").select2();

        })

        .catch(function (error) {
            console.log("Error:", error);
        });

}







