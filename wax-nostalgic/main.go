package main

import (
	"encoding/json"
	"html/template"
	"log"
	"net/http"
)

type Record struct {
	ID          int     `json:"id"`
	Artist      string  `json:"artist"`
	Album       string  `json:"album"`
	Year        int     `json:"year"`
	Genre       string  `json:"genre"`
	Price       float64 `json:"price"`
	Condition   string  `json:"condition"`
	Description string  `json:"description"`
	Color       string  `json:"color"`
}

var records = []Record{
	{1, "Pink Floyd", "The Dark Side of the Moon", 1973, "Progressive Rock", 45.99, "Near Mint", "Original UK pressing. Iconic prism artwork.", "#1a1a2e"},
	{2, "Fleetwood Mac", "Rumours", 1977, "Soft Rock", 38.99, "Excellent", "The soundtrack to heartbreak. Every track a hit.", "#4a4e69"},
	{3, "Miles Davis", "Kind of Blue", 1959, "Jazz", 52.99, "Very Good", "The best-selling jazz album of all time.", "#22223b"},
	{4, "The Beatles", "Abbey Road", 1969, "Rock", 55.99, "Near Mint", "That crosswalk. Those suits. Perfection.", "#3d5a80"},
	{5, "Stevie Wonder", "Songs in the Key of Life", 1976, "Soul/Funk", 42.99, "Excellent", "Double album masterpiece with bonus 7\".", "#ee6c4d"},
	{6, "Led Zeppelin", "IV", 1971, "Hard Rock", 48.99, "Very Good", "Stairway to Heaven lives here.", "#293241"},
	{7, "Marvin Gaye", "What's Going On", 1971, "Soul", 44.99, "Excellent", "Socially conscious soul at its finest.", "#3a5a40"},
	{8, "Joni Mitchell", "Blue", 1971, "Folk", 39.99, "Near Mint", "Raw vulnerability on wax.", "#577590"},
	{9, "David Bowie", "The Rise and Fall of Ziggy Stardust", 1972, "Glam Rock", 46.99, "Excellent", "Bowie's alter ego masterwork.", "#9b2335"},
	{10, "Nirvana", "Nevermind", 1991, "Grunge", 35.99, "Near Mint", "The album that changed everything.", "#1d3557"},
	{11, "Prince", "Purple Rain", 1984, "Pop/Rock", 41.99, "Excellent", "Let's go crazy on this purple vinyl.", "#7b2cbf"},
	{12, "Radiohead", "OK Computer", 1997, "Alternative", 37.99, "Near Mint", "Paranoid android perfection.", "#2b2d42"},
}

func main() {
	http.HandleFunc("/", homeHandler)
	http.HandleFunc("/api/records", recordsHandler)
	http.Handle("/static/", http.StripPrefix("/static/", http.FileServer(http.Dir("static"))))

	log.Println("Wax Nostalgic server running on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}

func homeHandler(w http.ResponseWriter, r *http.Request) {
	tmpl := template.Must(template.ParseFiles("templates/index.html"))
	data := struct {
		Records []Record
	}{
		Records: records,
	}
	tmpl.Execute(w, data)
}

func recordsHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(records)
}
