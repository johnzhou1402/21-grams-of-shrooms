use wasm_bindgen::prelude::*;
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Clone)]
pub struct Bonsai {
    pub id: u32,
    pub name: String,
    pub species: String,
    pub age: u32,
    pub style: String,
    pub price: f64,
    pub height: String,
    pub care_level: String,
    pub description: String,
}

#[wasm_bindgen]
pub fn get_bonsai_data() -> String {
    let bonsais = vec![
        Bonsai {
            id: 1,
            name: "Ancient Pine",
            species: "Japanese Black Pine",
            age: 45,
            style: "Informal Upright",
            price: 1250.00,
            height: "24 inches",
            care_level: "Advanced",
            description: "A masterpiece of patience. Dramatic deadwood features and powerful trunk.",
        },
        Bonsai {
            id: 2,
            name: "Serene Maple",
            species: "Japanese Maple",
            age: 15,
            style: "Broom",
            price: 450.00,
            height: "18 inches",
            care_level: "Intermediate",
            description: "Stunning autumn colors. Delicate ramification and elegant structure.",
        },
        Bonsai {
            id: 3,
            name: "Windswept Juniper",
            species: "Shimpaku Juniper",
            age: 30,
            style: "Windswept",
            price: 890.00,
            height: "16 inches",
            care_level: "Intermediate",
            description: "Tells the story of mountain winds. Dramatic movement and aged bark.",
        },
        Bonsai {
            id: 4,
            name: "Cascade Elm",
            species: "Chinese Elm",
            age: 12,
            style: "Cascade",
            price: 320.00,
            height: "20 inches",
            care_level: "Beginner",
            description: "Perfect for newcomers. Hardy, forgiving, and beautiful year-round.",
        },
        Bonsai {
            id: 5,
            name: "Forest Grove",
            species: "Trident Maple",
            age: 20,
            style: "Forest",
            price: 780.00,
            height: "14 inches",
            care_level: "Advanced",
            description: "Seven trees creating a miniature forest scene. Breathtaking composition.",
        },
        Bonsai {
            id: 6,
            name: "Flowering Azalea",
            species: "Satsuki Azalea",
            age: 25,
            style: "Informal Upright",
            price: 550.00,
            height: "15 inches",
            care_level: "Intermediate",
            description: "Explosion of pink blooms in spring. A seasonal showstopper.",
        },
        Bonsai {
            id: 7,
            name: "Twisted Ficus",
            species: "Ficus Retusa",
            age: 8,
            style: "S-Curve",
            price: 180.00,
            height: "12 inches",
            care_level: "Beginner",
            description: "Ideal indoor bonsai. Aerial roots and tropical character.",
        },
        Bonsai {
            id: 8,
            name: "Literati Pine",
            species: "Japanese White Pine",
            age: 35,
            style: "Literati",
            price: 1100.00,
            height: "28 inches",
            care_level: "Advanced",
            description: "Minimalist elegance. Sparse foliage, dramatic trunk line.",
        },
    ];

    serde_json::to_string(&bonsais).unwrap_or_default()
}

#[wasm_bindgen]
pub fn calculate_total(prices: Vec<f64>) -> f64 {
    prices.iter().sum()
}

#[wasm_bindgen(start)]
pub fn main() {
    web_sys::console::log_1(&"Zen Grove WASM module loaded!".into());
}
