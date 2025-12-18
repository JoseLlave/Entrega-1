// src/utils/faker.js - Módulo personalizado para generar datos falsos

class CustomFaker {
    // Nombres en español
    static firstNames = [
        'Juan', 'María', 'Carlos', 'Ana', 'Luis', 'Laura', 'Pedro', 'Sofía', 
        'Miguel', 'Elena', 'José', 'Isabel', 'Javier', 'Carmen', 'Francisco', 
        'Rosa', 'Antonio', 'Lucía', 'Manuel', 'Patricia', 'David', 'Paula',
        'Daniel', 'Martina', 'Jorge', 'Claudia', 'Pablo', 'Valeria', 'Ángel',
        'Andrea', 'Fernando', 'Eva', 'Raúl', 'Olga', 'Sergio', 'Nuria'
    ];

    static lastNames = [
        'Gómez', 'Rodríguez', 'Fernández', 'López', 'Martínez', 'Pérez', 
        'García', 'Sánchez', 'Romero', 'Torres', 'Díaz', 'Vázquez', 'Ramos',
        'Gil', 'Ruiz', 'Serrano', 'Muñoz', 'Ortega', 'Delgado', 'Castro',
        'Ortiz', 'Rubio', 'Marín', 'Sanz', 'Núñez', 'Iglesias', 'Medina',
        'Garrido', 'Cortés', 'Santos'
    ];

    static petNames = [
        'Max', 'Luna', 'Rocky', 'Bella', 'Charlie', 'Lola', 'Milo', 'Coco',
        'Teddy', 'Lucy', 'Daisy', 'Oscar', 'Molly', 'Leo', 'Chloe', 'Simba',
        'Nala', 'Toby', 'Zoe', 'Bruno', 'Maya', 'Loki', 'Lily', 'Zeus', 'Mia'
    ];

    static species = ['perro', 'gato', 'conejo', 'hamster', 'pájaro', 'pez', 'tortuga', 'hurón'];

    static domains = ['gmail.com', 'hotmail.com', 'yahoo.com', 'outlook.com', 'icloud.com'];

    // Métodos para generar datos
    static getFirstName() {
        return this.firstNames[Math.floor(Math.random() * this.firstNames.length)];
    }

    static getLastName() {
        return this.lastNames[Math.floor(Math.random() * this.lastNames.length)];
    }

    static getPetName() {
        return this.petNames[Math.floor(Math.random() * this.petNames.length)];
    }

    static getSpecie() {
        return this.species[Math.floor(Math.random() * this.species.length)];
    }

    static getEmail(firstName, lastName) {
        const randomNum = Math.floor(Math.random() * 100);
        const domain = this.domains[Math.floor(Math.random() * this.domains.length)];
        return `${firstName.toLowerCase()}.${lastName.toLowerCase()}${randomNum}@${domain}`;
    }

    static getBirthDate() {
        // Fecha entre 1 y 10 años atrás
        const start = new Date();
        start.setFullYear(start.getFullYear() - 10);
        
        const end = new Date();
        end.setFullYear(end.getFullYear() - 1);
        
        return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    }

    static getPastDate(yearsAgo = 5) {
        const start = new Date();
        start.setFullYear(start.getFullYear() - yearsAgo);
        
        const end = new Date();
        return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    }

    static getRecentDate() {
        const hoursAgo = Math.floor(Math.random() * 72); // Hasta 3 días atrás
        const date = new Date();
        date.setHours(date.getHours() - hoursAgo);
        return date;
    }

    static getObjectId() {
        // Genera un string que simula un ObjectId de MongoDB (24 caracteres hex)
        const timestamp = Math.floor(new Date().getTime() / 1000).toString(16).padStart(8, '0');
        const random = Array(16).fill(0)
            .map(() => Math.floor(Math.random() * 16).toString(16))
            .join('');
        return timestamp + random;
    }

    static getRandomImageUrl() {
        const animals = [
            'https://cdn.pixabay.com/photo/2017/09/25/13/12/dog-2785074_640.jpg',
            'https://cdn.pixabay.com/photo/2014/11/30/14/11/cat-551554_640.jpg',
            'https://cdn.pixabay.com/photo/2017/04/30/19/42/rabbit-2273528_640.jpg',
            'https://cdn.pixabay.com/photo/2016/02/18/18/37/puppy-1207816_640.jpg',
            'https://cdn.pixabay.com/photo/2016/12/13/05/15/puppy-1903313_640.jpg',
            'https://cdn.pixabay.com/photo/2018/05/07/10/48/husky-3380548_640.jpg',
            'https://cdn.pixabay.com/photo/2017/02/20/18/03/cat-2083492_640.jpg',
            'https://cdn.pixabay.com/photo/2019/07/30/05/53/dog-4372036_640.jpg'
        ];
        return animals[Math.floor(Math.random() * animals.length)];
    }

    static getRole() {
        return Math.random() > 0.5 ? 'admin' : 'user';
    }
}

export default CustomFaker;