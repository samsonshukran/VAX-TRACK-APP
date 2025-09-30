CREATE TABLE IF NOT EXISTS vaccine_stock (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vaccine_name TEXT NOT NULL,
    quantity INTEGER NOT NULL
);


INSERT INTO vaccine_stock (vaccine_name, quantity) VALUES
("BCG", 10),
("OPV", 25),
("Pentavalent", 15),
("Measles-Rubella", 0),
("Yellow Fever", 5);























CREATE TABLE IF NOT EXISTS child_vaccinations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    child_id INTEGER NOT NULL,
    vaccine_name TEXT NOT NULL,
    due_date TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    FOREIGN KEY (child_id) REFERENCES children(id)
);
