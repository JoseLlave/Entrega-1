import { createHash } from './index.js';
import CustomFaker from './faker.js';

class MockingModule {
    static generateMockUsers = async (count) => {
        const users = [];
        
        for (let i = 0; i < count; i++) {
            const firstName = CustomFaker.getFirstName();
            const lastName = CustomFaker.getLastName();
            const email = CustomFaker.getEmail(firstName, lastName);
            
            const hashedPassword = await createHash('coder123');
            
            const role = CustomFaker.getRole();
            
            const user = {
                _id: CustomFaker.getObjectId(),
                first_name: firstName,
                last_name: lastName,
                email: email,
                password: hashedPassword,
                role: role,
                pets: [],
                createdAt: CustomFaker.getPastDate(2),
                updatedAt: CustomFaker.getRecentDate()
            };
            
            users.push(user);
        }
        
        return users;
    }

    static generateMockPets = async (count) => {
        const pets = [];
        
        for (let i = 0; i < count; i++) {
            const pet = {
                _id: CustomFaker.getObjectId(),
                name: CustomFaker.getPetName(),
                specie: CustomFaker.getSpecie(),
                birthDate: CustomFaker.getBirthDate(),
                adopted: false,
                image: CustomFaker.getRandomImageUrl(),
                createdAt: CustomFaker.getPastDate(1),
                updatedAt: CustomFaker.getRecentDate()
            };
            
            pets.push(pet);
        }
        
        return pets;
    }

    static generateUsersForDB = async (count) => {
        const users = [];
        
        for (let i = 0; i < count; i++) {
            const firstName = CustomFaker.getFirstName();
            const lastName = CustomFaker.getLastName();
            const email = CustomFaker.getEmail(firstName, lastName);
            
            const hashedPassword = await createHash('coder123');

            const role = CustomFaker.getRole();
            
            const user = {
                first_name: firstName,
                last_name: lastName,
                email: email,
                password: hashedPassword,
                role: role,
                pets: []
            };
            
            users.push(user);
        }
        
        return users;
    }

    static generatePetsForDB = async (count) => {
        const pets = [];
        
        for (let i = 0; i < count; i++) {
            const pet = {
                name: CustomFaker.getPetName(),
                specie: CustomFaker.getSpecie(),
                birthDate: CustomFaker.getBirthDate(),
                adopted: false,
                image: CustomFaker.getRandomImageUrl()
            };
            
            pets.push(pet);
        }
        
        return pets;
    }
}

export default MockingModule;