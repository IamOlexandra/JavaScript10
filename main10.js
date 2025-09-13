const bankAccount = {
    ownerName: "Michael",
    accountNumber: 1734,
    balance: 237.36,
    deposit: function(amount) {
        this.balance += amount;
    },
    withdraw: function(amount) {
        this.balance -= amount;
    },
}
let amount
if(confirm("Хочеш зняти якусь суму з рахунку?")) {
    amount = prompt("Введи суму");
    if(amount !== null) {
        amount = Number(amount.trim())
        if(!isNaN(amount)) {
            bankAccount.withdraw(amount);
            alert(`У вас на рахунку залишилось ${bankAccount.balance} гривень`);
        } else {
            alert("Помилка: неправильне заповнення");
        }
    } else {
        alert("Помилка: неправильне заповнення");
    }
}
if(confirm("Хочеш зняти якусь додати якусь суму до рахунку?")) {
    amount = prompt("Введи суму");
    if(amount !== null) {
        amount = Number(amount.trim())
        if(!isNaN(amount)) {
            bankAccount.deposit(amount);
            alert(`У вас на рахунку стало ${bankAccount.balance} гривень`);
        } else {
            alert("Помилка: неправильне заповнення");
        }
    } else {
        alert("Помилка: неправильне заповнення");
    }
}

const weather = {
    temperature: null,
    humidity: 20,
    windSpeed: 85,
    checkTempreture: function(newTemp) {
        this.temperature = newTemp;
        return newTemp < 0 ? "температура нижче 0 градусів Цельсія" : "температура вижче чи дорівнює 0 градусів Цельсія";
    },
}
let newTemperature = prompt("Яка температура?");
if(newTemperature !== null) {
    newTemperature = Number(newTemperature.trim())
    if(!isNaN(newTemperature)) {
        alert(weather.checkTempreture(newTemperature));
    } else {
        alert("Помилка: неправильне заповнення");
    }
} else {
    alert("Помилка: неправильне заповнення");
}

const user = {
    name: "Michael",
    email: "cool.michael@gmail.com",
    password: "Michaeel's_password123",
    login: function(email, password) {
        return email === this.email && password === this.password;
    },
}
alert(user.login(prompt("Введіть свій e-mail"), prompt("Введіть свій пароль")) ? "Вхід виконано" : "Помилка: не правильний e-mail чи паррль");

const movie = {
    title: "Inside Out 2",
    director: "Kelsey Mann",
    year: 2024,
    raiting: 9.2,
    isFilmNice: function() {
        return this.raiting > 8;
    }
}
console.log(movie);
console.log(movie.isFilmNice());