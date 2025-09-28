const thanksgivingMeal = {
    starter : { 
        fruit: "honeydew melon",
        wine: "moscato",
        calories: 180
    },
    entree : {
        meat: "Turkey",
        alt: "Stuffed green peppers",
        vegetables : {
            potatoes: "Creamed mashed potatoes",
            greens: "French beans",
            salad: "Radacchio"
            },
        sides : {
            bread: "garlic bread rolls",
            pasta: "Macaroni and Cheese"
            },
        calories: 450
        },
    dessert : {
        ice_cream: "pumpkin-vanilla",
        cake: "frosted pumpkin pie",
        calories: 300
    },
    total_cost : 25.0,
    senior_discount: .10,

    prettyPrint : function()
    {
       return `Feel free to start your meal with some ${this.starter["fruit"]} and ${this.starter["wine"]}. For your entrees we have ${this.entree["meat"]} or ${this.entree["alt"]}. 
       For veggies, treat yourself to ${this.entree.vegetables["potatoes"]}, ${this.entree.vegetables["greens"]}, or ${this.entree.vegetables["salad"]}. Side items include ${this.entree.sides["bread"]}
        and ${this.entree.sides["pasta"]}. For your desert you may enjoy ${this.dessert["ice_cream"]} or ${this.dessert["cake"]}`;
    },

    totalPrice: function(isSenior)
    { 
       return isSenior ? this.total_cost - this.total_cost*this.senior_discount : this.total_cost;
    },

    
    caloriesFrom: function(indicator)
    {
        let indicator2;
        switch (indicator)
        {
            case 1: 
                indicator2 = "starter";
                break;
            case 2:
                indicator2 = "entree";
                break;
            case 3:
                indicator2 = "dessert";
                break;
        }
        return indicator2 + ": " + this[indicator2].calories;
    },

    totalCalories: function()
    {
        return `Worried about calories? Here is the damage: ${this.starter.calories + this.entree.calories + this.dessert.calories} calories (${this.caloriesFrom(1)}, ${this.caloriesFrom(2)}, ${this.caloriesFrom(3)})`;
    }
};

let menu = document.querySelector(".fullMeal");
let price = document.querySelector(".priceInfo");
let calories = document.querySelector(".calorieInfo");
menu.innerHTML = thanksgivingMeal.prettyPrint();
console.log(thanksgivingMeal.totalPrice(true)+"\n")
price.innerHTML = `The total cost for this meal is usually $${thanksgivingMeal.totalPrice(false)}, but seniors receieve a 10% discount which comes out to $${thanksgivingMeal.totalPrice(true)}.`;
calories.innerHTML = thanksgivingMeal.totalCalories();