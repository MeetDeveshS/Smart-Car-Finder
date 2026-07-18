document.getElementById('submit-btn').addEventListener('click', function () {
    const make = document.getElementById('car-make').value;
    const priceRange = document.getElementById('car-price-range').value;
    const outputArea = document.getElementById('output-area');

    const cars = [
        { name: "Hyundai Verna", type: "sedan", range: "under-50-lakh", horsepower: "160", torque: "253", efficiency: "20.0", tank: "45", price: "18.5 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw3Ij0UUwDuedoYKoo7gYzpUbw_9oTh9wYQA9het6PtQ&s=10" },
        { name: "Honda City", type: "sedan", range: "under-50-lakh", horsepower: "125", torque: "253", efficiency: "18.4", tank: "40", price: "21 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBzdGVmGRhd5rsI7mO_slpZTgrpzh3BkZY87Hs3EYdpA&s=10" },
        { name: "Volkswagen Virtus GT", type: "sedan", range: "under-50-lakh", horsepower: "148", torque: "250", efficiency: "17.0", tank: "45", price: "24 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUUWUCrnClsJoS25sjdMSsNUewN8OMrPvOWgiHFaK35A&s" },
        { name: "Skoda Slavia", type: "sedan", range: "under-50-lakh", horsepower: "148", torque: "250", efficiency: "17.0", tank: "45", price: "24.3 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFrVQDLz2c2ZZHq5k5pvR1CgRuxy-dhXQTkTPpd62LMw&s=10" },
        { name: "Toyota Camery", type: "sedan", range: "50-lakh-to-1-crore", horsepower: "227", torque: "225", efficiency: "25.0", tank: "50", price: "56 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL0wNL3ac1Z_ZkH1x-4IEn9a4OxiDAHcMk-x9W-3C7Gw&s=10" },
        { name: "Mercedes C-Class AMG", type: "sedan", range: "50-lakh-to-1-crore", horsepower: "255", torque: "400", efficiency: "14.0", tank: "66", price: "68 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJEz1kZnM0qnKNir5sccFmt2ZXmGJxkqqMJeMKShMpcw&s=10" },
        { name: "Volvo S90", type: "sedan", range: "50-lakh-to-1-crore", horsepower: "250", torque: "350", efficiency: "14.0", tank: "60", price: "74 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROOrZnEFSzjf0PTsnlQE3DoXu_b2gaLlMwaEDl88fm3Q&s=10" },
        { name: "Audi A6", type: "sedan", range: "50-lakh-to-1-crore", horsepower: "261", torque: "370", efficiency: "14.1", tank: "73", price: "76 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4nB8B_gec3U4fpeK66vK6_4t2a7opZVTF8UAGdnuWug&s=10" },
        { name: "BMW M340i ", type: "sedan", range: "50-lakh-to-1-crore", horsepower: "382", torque: "500", efficiency: "13.0", tank: "59", price: "85 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY3huFwlGzlEtM1u9mM53pVI3pN4FwAMBoszYQfHahMQ&s=10" },
        { name: "Mercedes E-Class AMG", type: "sedan", range: "50-lakh-to-1-crore", horsepower: "375", torque: "500", efficiency: "12.0", tank: "66", price: "88 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZHQiBHQb_XcRLmZKPvi05E47qNSpBC3VIr_0xH54qkw&s=10" },
        { name: "Mahindra Thar Roxx", type: "suv", range: "under-50-lakh", horsepower: "175", torque: "370", efficiency: "12.0", tank: "57", price: "26 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeRmN3yAAoo69Ljc0UFQhl-xftk5yV-A7M4Q9NAaQBzg&s=10" },
        { name: "Mahindra Scorpio N", type: "suv", range: "under-50-lakh", horsepower: "200", torque: "400", efficiency: "13.0", tank: "57", price: "28 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9m33nnwpW3i3IkI_azeUTPgbLdYQN_oC5iMocMa_M_g&s=10" },
        { name: "Mahindra 7XO", type: "suv", range: "under-50-lakh", horsepower: "190", torque: "450", efficiency: "13.0", tank: "60", price: "29 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn9_FAtQ1mUd83lGhMbR2Q2TfaHwZfDMZ8vpcsxcCj9A&s=10" },
        { name: "TATA Safari", type: "suv", range: "under-50-lakh", horsepower: "168", torque: "350", efficiency: "14.0", tank: "50", price: "30.6 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_OJ6865FHH1ANrydJeYGFn5LMzo3vfDG8ccwvKidpXg&s=10" },
        { name: "Innova Crysta", type: "suv", range: "under-50-lakh", horsepower: "147", torque: "343", efficiency: "15.0", tank: "55", price: "33 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6nVxVgrtkak-zP1JSygrXuhcxlNxpvWEubsiQt-UfEA&s" },
        { name: "Innova Hycross", type: "suv", range: "under-50-lakh", horsepower: "187", torque: "200", efficiency: "23.24", tank: "52", price: "37 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWj7AtHnvqnWzq3rBLbIJ3g5VBCPlECvrFuYUBhWAQ3w&s=10" },
        { name: "MG Majestor", type: "suv", range: "under-50-lakh", horsepower: "213", torque: "480", efficiency: "9.8", tank: "80", price: "49.8 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI-GHAZCVpSnF9RnawVy6IbpCPfmAMzVyGdEtoMSg0qQ&s=10" },
        { name: "Toyota Fortuner Legender", type: "suv", range: "50-lakh-to-1-crore", horsepower: "201", torque: "500", efficiency: "10.0", tank: "80", price: "58 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHxsIyKEpdb9_JSkySoRwLYC8OBkrQEiQImM6DidS7Dw&s=10" },
        { name: "Jeep Grand Cherokee", type: "suv", range: "50-lakh-to-1-crore", horsepower: "268", torque: "400", efficiency: "7.2", tank: "87", price: "68 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV-WCZ3nY0Ol2iMLoiA7ymdLZ7gODgoMPeyq2B5FxnQQ&s=10" },
        { name: "Jeep Wrangler Rubicon", type: "suv", range: "50-lakh-to-1-crore", horsepower: "268", torque: "400", efficiency: "10.0", tank: "81", price: "78 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5LQT_UaQJZ3rKxOR-p4DscfPAnMe35JUhqhU0HbwNNA&s=10" },
        { name: "Toyota Vellfire", type: "suv", range: "50-lakh-to-1-crore", horsepower: "191", torque: "245", efficiency: "15.0", tank: "60", price: "92 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAvfFWb1jALuXVQuUqJM0a0u2jJ4ODs3wuDfius_Vkng&s=10" },
        { name: "BMW X7", type: "suv", range: "1-crore-plus", horsepower: "381", torque: "520", efficiency: "10.0", tank: "83", price: "1.52 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgKnlylInjF6y1E0rSpp4sbq3ZU3DUwjc00WGyAHBfEQ&s=10" },
        { name: "Mercedes GLS AMG", type: "suv", range: "1-crore-plus", horsepower: "376", torque: "500", efficiency: "9.0", tank: "90", price: "1.54 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs2MkPyaSHxnmSPZsSMl212TKQCXVXFYBkP2jM0EY-kQ&s=10" },
        { name: "BMW 7 Series", type: "sedan", range: "1-crore-plus", horsepower: "376", torque: "520", efficiency: "12.0", tank: "74", price: "2.32 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBeIDi3ng1aqoRm9mOZEgtUnOyv7KmdUkbXRtqMTNIuQ&s=10" },
        { name: "Mercedes S-Class AMG", type: "sedan", range: "1-crore-plus", horsepower: "802", torque: "1430", efficiency: "9.2", tank: "76", price: "4.22 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSs628N7wxg14KpauzeRZmn5as7PauMzR0Pos5zrp8cw&s=10" },
        { name: "Audi RS Q8", type: "suv", range: "1-crore-plus", horsepower: "684", torque: "850", efficiency: "9.0", tank: "85", price: "2.51 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl2rssmz6iOaoeUN500-qsaeJCZC1eyX8JSCqig4hX_A&s" },
        { name: "Toyota Land Cruiser", type: "suv", range: "1-crore-plus", horsepower: "305", torque: "700", efficiency: "8.0", tank: "110", price: "2.8 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4UXA8znk3VObbTcdeoQ2RIXR_9hJVP27XKfxs8yovIA&s=10" },
        { name: "Land Rover Defender Octa", type: "suv", range: "1-crore-plus", horsepower: "626", torque: "750", efficiency: "5.0", tank: "90", price: "3.48 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYAc0ijUhUceFLi4nmlnSC9ssuX44I_0c-4w1A1cY_Sw&s=10" },
        { name: "Land Rover Autobiography", type: "suv", range: "1-crore-plus", horsepower: "530", torque: "750", efficiency: "9.0", tank: "90", price: "4.18 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZzRgLczQGU2sk43XDHOCAQonxHytYOwD-o_7mkUja7w&s=10" },
        { name: "Mercedes GLS Maybach", type: "suv", range: "1-crore-plus", horsepower: "550", torque: "760", efficiency: "8.0", tank: "90", price: "4.25 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFbQclTFzwsGvR7v9Hcfn09YrGJiH5-qKy-oam0_dRiQ&s=10" },
        { name: "Mercedes G63 AMG", type: "suv", range: "1-crore-plus", horsepower: "577", torque: "850", efficiency: "5.0", tank: "100", price: "4.65 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOxljXEqLHmdvHk8IAb5_9if23xGBb4l1FRBVp-CkdGU24AmyS_3q2UF4&s=10" },
        { name: "Lamborghini Urus", type: "suv", range: "1-crore-plus", horsepower: "657", torque: "850", efficiency: "7.0", tank: "100", price: "4.90 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbz4bC___wJPTefCCul3bR4Izlmg-xI9BF3774NLrNqw&s=10" },
        { name: "Rolls Royce Cullinan", type: "suv", range: "1-crore-plus", horsepower: "600", torque: "900", efficiency: "6.0", tank: "100", price: "14.8 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoTUR1ymVnzoE8pxlterwzuheb4mCU14imxavhkNoqdw&s" },
        { name: "Rolls Royce Wraith", type: "sedan", range: "1-crore-plus", horsepower: "624", torque: "900", efficiency: "8.0", tank: "83", price: "6.91 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1nk-5qvQUvx9n3y_9XoHtVywmK-9UO25qg1Em7j3bqg&s=10" },
        { name: "Bentley Flying Spur", type: "sedan", range: "1-crore-plus", horsepower: "626", torque: "900", efficiency: "8.4", tank: "90", price: "7.30 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwAoeQm9G6M6iW-WCmEK65JS5LYC94b0WLQ-1xNOmLxA&s=10" },
        { name: "Rolls Royce Ghost", type: "sedan", range: "1-crore-plus", horsepower: "563", torque: "820", efficiency: "7.6", tank: "100", price: "9.60 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDFxdaaolT3GQRDGpVusvfBAwzWDsq9HHncojnhFofU4UJf5BkPQvRrGIR&s=10" },
        { name: "Mahindra BE 6", type: "electric", range: "under-50-lakh", horsepower: "282", torque: "380", efficiency: "557", Battery: "79kWh", price: "29 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCIwaZF3pM65m-qgug0qfggVaMWKSIt1wbq1QEQ6_xJw&s=10" },
        { name: "Mahindra XEV 9E", type: "electric", range: "under-50-lakh", horsepower: "282", torque: "380", efficiency: "656", Battery: "79kWh", price: "32 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8UOhbxok7NnXSSjD0dDnxNJsJu2jaT8CC0XXQ06sHuw&s=10" },
        { name: "TATA Harrier.EV", type: "electric", range: "under-50-lakh", horsepower: "390", torque: "504", efficiency: "622", Battery: "75kWh", price: "33 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuFAEHXCTCb2yI9VbcbI7aUWONIKeA72D7XVjEPEzaeQ&s=10" },
        { name: "Mahindra XEV 9S", type: "electric", range: "under-50-lakh", horsepower: "286", torque: "380", efficiency: "656", Battery: "79kWh", price: "34 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-YlXhLs_ltcwVlrliiKFT7NFR9f9USpEnCk-PwrVevQ&s=10" },
        { name: "BYD Seal", type: "electric", range: "50-lakh-to-1-crore", horsepower: "523", torque: "670", efficiency: "580", Battery: "82.56kWh", price: "60 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT93adcz5ukmbZXwGlGX_xNZQUIVtqsE6fsZS15VsbiIQ&s=10" },
        { name: "Tesla Model Y", type: "electric", range: "50-lakh-to-1-crore", horsepower: "456", torque: "493", efficiency: "681", Battery: "88kWh", price: "67 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHBQd3bui_B8HpbTUgNkkrCuBYLVxaPLlHiqN1I7wYjg&s" },
        { name: "Kia EV6", type: "electric", range: "50-lakh-to-1-crore", horsepower: "325", torque: "605", efficiency: "663", Battery: "84kWh", price: "75 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzVpVqbeOm8F1aysQAevYkWxpIzVe1L3r3mKuFhDaZCw&s=10" },
        { name: "MG Cyberster", type: "electric", range: "50-lakh-to-1-crore", horsepower: "503", torque: "725", efficiency: "580", Battery: "77kWh", price: "76 Lakh", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPN0GiVPvXHW7KBKgqfuSGa1UpGfy2s5R4WO5N37ZrnA&s=10" },
        { name: "Kia EV9", type: "electric", range: "50-lakh-to-1-crore", horsepower: "379", torque: "700", efficiency: "561", Battery: "99.8kWh", price: "1.42 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX3ksqBvFRz9zf-fXQ0abVtcW043THhZ4wpm5x0DrdIw&s=10" },
        { name: "Mercedes AMG EQS53 sedan", type: "electric", range: "1-crore-plus", horsepower: "751", torque: "1020", efficiency: "580", Battery: "107.8kWh", price: "2.82 Crore", image: "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/131249/eqs-exterior-right-front-three-quarter-28.jpeg?isig=0&q=80&q=80" },
        { name: "BMW i7", type: "electric", range: "1-crore-plus", horsepower: "651", torque: "1015", efficiency: "560", Battery: "101.7kWh", price: "2.89 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA-Q5OaI6B5MHmW-ujXkCaShu0K441OJ7X0s0CYOzopw&s=10" },
        { name: "Mercedes G580 EQS", type: "electric", range: "1-crore-plus", horsepower: "587", torque: "1164", efficiency: "473", Battery: "116kWh", price: "3.56 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO79rwjyEUZUEmrtLfs25Sk7ylyUL9TCsIKdc7nylArg&s=10" },
        { name: "Rolls Royce Spectre", type: "electric", range: "1-crore-plus", horsepower: "659", torque: "1075", efficiency: "530", Battery: "102 kWh", price: "9 Crore", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNqmvSvU6hunSFDTqhmBGcizt5V8G0BIu1_tHVOkRnyA&s=10" }
    ];

    const carHashMap = new Map();

    cars.forEach(car => {
        const key = `${car.type}_${car.range}`;
        if (!carHashMap.has(key)) {
            carHashMap.set(key, []);
        }
        carHashMap.get(key).push(car);
    });

    const searchKey = `${make}_${priceRange}`;
    const filteredCars = carHashMap.get(searchKey) || [];

    if (filteredCars.length > 0) {
        let resultHtml = `<h3>Available ${make.toUpperCase()}s:</h3>`;
        filteredCars.forEach(car => {
            resultHtml += `
                <div style="display: flex; margin-bottom: 30px; border: 1px solid #ccc; padding: 15px; border-radius: 8px; align-items: center;">
                    <div style="flex: 1; padding-right: 20px;">
                        <h4>${car.name}</h4>
                        <p><strong>Horsepower:</strong> ${car.horsepower} hp</p>
                        <p><strong>Torque:</strong> ${car.torque} Nm</p>
                        <p><strong>Fuel Efficiency:</strong> ${car.efficiency}</p>
                        <p><strong>Tank Capacity:</strong> ${car.tank}</p>
                        <p><strong>Price:</strong> ${car.price}</p>
                    </div>
                    <div style="flex: 1; text-align: right;">
                        <img src="${car.image}" alt="${car.name}" style="width: 100%; max-width: 350px; height: auto; border-radius: 4px;">
                    </div>
                </div>
            `;
        });
        outputArea.innerHTML = resultHtml;
    } else {
        outputArea.innerHTML = '<p>No results found for your selection.</p>';
    }
});