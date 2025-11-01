const carData = [
    {
        id: 1,
        brand: "bmw",
        model: "m3",
        color: "red",
        year: '2005',
        price: 20000,
        priceday: '500/day',
        img: '../static/img/1.jpg',
    },
    {
        id: 2,
        brand: "audi",
        model: "a4",
        color: "black",
        year: '2010',
        price: 25000,
        priceday: '600/day',
    },
    {
        id: 3,
        brand: "mercedes",
        model: "c300",
        color: "white",
        year: '2015',
        price: 30000,
        priceday: '700/day',
        img: '../static/img/2.jpg',   
    },
    {
        id: 4,
        brand: "tesla",
        model: "model 3",
        color: "blue",
        year: '2020',
        price: 40000,
        priceday: '800/day',
    },
    {
        id: 5,
        brand: "ford",
        model: "mustang",
        color: "yellow",
        year: '2018',
        price: 35000,
        priceday: '750/day',
    },
    {
        id: 6,
        brand: "chevrolet",
        model: "camaro",
        color: "green",
        year: '2016',
        price: 32000,
        priceday: '720/day',
    }

];

const modeLEL = document.querySelector('.model');

textContent = carData.price;



function CreateCarCard(carData) {
    const carCard = document.createElement('div');
    carCard.className = 'car-card';
    carCard.dataset.carId = carData.id;

    const badge = carCard.type === 'rent' ? 
        '<span class="badge rent-badge">For Rent</span>' :
        '<span class="badge sale-badge">For Sale</span>';

    const button = carCard.type === 'rent' ?
        `<button class="rent-button" data-car-id="${carData.id}">Rent Now - ${carData.priceday}</button>` :
        `<button class="buy-button" data-car-id="${carData.id}">Buy Now - $${carData.price}</button>`;
    
    carCard.innerHTML = `
        ${badge}
        <img src="statik/images/cars/${carData.brand}_${carData.model}.jpg" alt="${carData.brand} ${carData.model}" class="car-image"/>
        <h3>${carData.brand.toUpperCase()} ${carData.model.toUpperCase()}</h3>
        <div class="car-price">
            ${carCard.type === 'rent' ? `<span class="price-day">${carData.priceday}</span>` : `<span class="price-total">$${carData.price}</span>`}
        </div>
        <dav class="car-details">
            <span>Color: ${carData.color}</span>
            <span>Year: ${carData.year}</span>
        </dav>
        ${button}
        ${carData.type === 'rent' ? `<a href="car_details.html?carId=${carData.id}" class="details-link">View Details</a>` : ''
    }
    `;
    return carCard;


}

function filterCarsByType(carData, type) {
    const container = document.getElementById(`${type}-cars-container`);
    container.innerHTML = '';

    const filteredCars = carData.filter(car => car.type === type);

    filteredCars.forEach(car => {
        const carCard = CreateCarCard(car);
        container.appendChild(carCard);
    });
}

function rentCar(carId) {
    const car = carData.find(c => c.id === parseInt(carId));
    alert(`You have rented the ${car.brand.toUpperCase()} ${car.model.toUpperCase()} for ${car.priceday}.`);
}
function buyCar(carId) {
    const car = carData.find(c => c.id === parseInt(carId));
    alert(`You have purchased the ${car.brand.toUpperCase()} ${car.model.toUpperCase()} for $${car.price}.`);
}

function addNewCar(carData) {
    const newCar = {
        id: carData.length + 1,
        ...carData
    };
    carData.push(newCar);
    
    const container = document.getElementById(`${newCar.type}-cars-container`);
    const carCard = CreateCarCard(newCar);
    container.appendChild(carCard);
}
// document.addEventListener('DOMContentLoaded', () => {
//     displayAllCars();

//     const filterHTML = `
//     <div style='text-align: center; margin-bottom: 20px;'>
//         <button id="show-all" class="filter-button">Show All</button>
//         <button id="show-rent" class="filter-button">Show Rent</button>
//         <button id="show-sale" class="filter-button">Show Sale</button>
//     </div>
//     `;
//     document.body.insertAdjacentHTML('afterbegin', filterHTML);
// });

    
