import { Router } from 'express';
import MockingModule from '../utils/mocking.module.js';
import { usersService, petsService } from '../services/index.js';

const router = Router();

router.get('/mockingpets', async (req, res) => {
    try {
        const count = parseInt(req.query.count) || 100;
        const pets = await MockingModule.generateMockPets(count);
        
        res.send({
            status: 'success',
            message: `Generadas ${count} mascotas mock`,
            payload: pets
        });
    } catch (error) {
        console.error('Error generando mascotas mock:', error);
        res.status(500).send({
            status: 'error',
            error: 'Error generando mascotas mock'
        });
    }
});

router.get('/mockingusers', async (req, res) => {
    try {
        const users = await MockingModule.generateMockUsers(50);
        
        res.send({
            status: 'success',
            message: 'Generados 50 usuarios mock',
            payload: users
        });
    } catch (error) {
        console.error('Error generando usuarios mock:', error);
        res.status(500).send({
            status: 'error',
            error: 'Error generando usuarios mock'
        });
    }
});

router.post('/generateData', async (req, res) => {
    try {
        const { users: usersCount, pets: petsCount } = req.body;
        
        if (!usersCount && !petsCount) {
            return res.status(400).send({
                status: 'error',
                error: 'Debe proporcionar al menos un parámetro (users o pets)'
            });
        }
        
        const results = {
            users: null,
            pets: null
        };
        
        if (usersCount && usersCount > 0) {
            const usersToInsert = await MockingModule.generateUsersForDB(usersCount);

            const insertedUsers = [];
            for (const user of usersToInsert) {
                try {
                    const result = await usersService.create(user);
                    insertedUsers.push(result);
                } catch (error) {
                    console.warn(`Error insertando usuario ${user.email}:`, error.message);
                }
            }
            
            results.users = {
                requested: usersCount,
                inserted: insertedUsers.length,
                data: insertedUsers
            };
        }
        
        if (petsCount && petsCount > 0) {
            const petsToInsert = await MockingModule.generatePetsForDB(petsCount);
            
            const insertedPets = [];
            for (const pet of petsToInsert) {
                try {
                    const result = await petsService.create(pet);
                    insertedPets.push(result);
                } catch (error) {
                    console.warn(`Error insertando mascota ${pet.name}:`, error.message);
                }
            }
            
            results.pets = {
                requested: petsCount,
                inserted: insertedPets.length,
                data: insertedPets
            };
        }
        
        res.send({
            status: 'success',
            message: 'Datos generados e insertados correctamente',
            payload: results
        });
        
    } catch (error) {
        console.error('Error generando datos:', error);
        res.status(500).send({
            status: 'error',
            error: 'Error generando e insertando datos'
        });
    }
});

router.get('/verifyData', async (req, res) => {
    try {
        const [users, pets] = await Promise.all([
            usersService.getAll(),
            petsService.getAll()
        ]);
        
        res.send({
            status: 'success',
            payload: {
                totalUsers: users.length,
                totalPets: pets.length,
                users: users.slice(0, 5),
                pets: pets.slice(0, 5)
            }
        });
    } catch (error) {
        console.error('Error verificando datos:', error);
        res.status(500).send({
            status: 'error',
            error: 'Error verificando datos'
        });
    }
});

export default router;