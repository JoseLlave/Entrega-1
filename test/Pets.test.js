import { expect } from "chai";
import mongoose from "mongoose";
import { config } from "dotenv";
import supertest from "supertest";
import MockingModule from "../src/utils/mocking.module.js";

// Configurar dotenv para testing
config({ path: "test/.test.env" });

// Crear instancia de supertest
import app, { connectDB } from "../src/app.js";
const requester = supertest(app);

// TESTEAREMOS LOS ENDPOINTS DE MASCOTAS
describe("Test de endpoints de pets", function () {
  // Variables para almacenar datos de prueba
  let petId;
  let mockPetData;

  // Aumentar timeout para pruebas asíncronas
  this.timeout(15000);

    before(async function () {
    // Conectar a la base de datos de testing usando dotenv
    // AGREGAR VALOR POR DEFECTO
    const MONGO_URL_TEST = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/test_entrega1';
    
    console.log('URL de conexión:', MONGO_URL_TEST);
    
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }
    
    await mongoose.connect(MONGO_URL_TEST, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });
    
    console.log('Conectado a MongoDB de testing:', MONGO_URL_TEST);

    const mockPets = await MockingModule.generatePetsForDB(1);
    mockPetData = mockPets[0];
    
    // Eliminar el _id que viene del mock para que MongoDB genere uno nuevo
    delete mockPetData._id;
    });

  after(async function () {
    // Limpiar la colección de mascotas después de las pruebas
    if (mongoose.connection.db) {
      await mongoose.connection.db.collection("pets").deleteMany({});
      await mongoose.connection.db.collection("users").deleteMany({});
    }
    await mongoose.disconnect();
    console.log('Desconectado de MongoDB de testing');
  });

  beforeEach(async function () {
    // Limpiar la colección de mascotas antes de cada test
    if (mongoose.connection.db) {
      await mongoose.connection.db.collection("pets").deleteMany({});
    }
  });

  // Test para creación de mascota
  describe("POST /api/pets", function () {
    it("debe crear correctamente una mascota", async function () {
      const response = await requester
        .post("/api/pets")
        .send(mockPetData);

      expect([200, 201]).to.include(response.status);
      
      expect(response.body).to.have.property("status", "success");
      expect(response.body.payload).to.have.property("_id");
      expect(response.body.payload.name).to.equal(mockPetData.name);
      expect(response.body.payload.specie).to.equal(mockPetData.specie);
      expect(response.body.payload.adopted).to.be.false;
      
      petId = response.body.payload._id;
    });

    it("debe fallar al crear mascota sin datos requeridos (sin nombre)", async function () {
      const invalidPet = { 
        specie: mockPetData.specie, 
        birthDate: mockPetData.birthDate 
      };

      const response = await requester
        .post("/api/pets")
        .send(invalidPet)
        .expect(400);

      expect(response.body).to.have.property("status", "error");
      expect(response.body).to.have.property("error", "Incomplete values");
    });

    it("debe fallar al crear mascota sin datos requeridos (sin especie)", async function () {
      const invalidPet = { 
        name: mockPetData.name, 
        birthDate: mockPetData.birthDate 
      };

      const response = await requester
        .post("/api/pets")
        .send(invalidPet)
        .expect(400);

      expect(response.body).to.have.property("status", "error");
      expect(response.body).to.have.property("error", "Incomplete values");
    });

    it("debe fallar al crear mascota sin datos requeridos (sin birthDate)", async function () {
      const invalidPet = { 
        name: mockPetData.name, 
        specie: mockPetData.specie 
      };

      const response = await requester
        .post("/api/pets")
        .send(invalidPet)
        .expect(400);

      expect(response.body).to.have.property("status", "error");
      expect(response.body).to.have.property("error", "Incomplete values");
    });
  });

  // Test para obtener todas las mascotas (GET /api/pets)
  describe("GET /api/pets", function () {
    it("debe obtener todas las mascotas", async function () {
      // Primero crear una mascota
      const createResponse = await requester
        .post("/api/pets")
        .send(mockPetData);
      
      petId = createResponse.body.payload._id;

      const response = await requester
        .get("/api/pets")
        .expect(200);

      expect(response.body).to.have.property("status", "success");
      expect(response.body.payload).to.be.an("array");
      expect(response.body.payload.length).to.be.at.least(1);
      
      // Verificar que la mascota creada está en la lista
      const foundPet = response.body.payload.find(pet => pet._id === petId);
      expect(foundPet).to.exist;
      expect(foundPet.name).to.equal(mockPetData.name);
    });

    it("debe devolver array vacío cuando no hay mascotas", async function () {
      // Asegurarse de que no hay mascotas
      await mongoose.connection.db.collection("pets").deleteMany({});
      
      const response = await requester
        .get("/api/pets")
        .expect(200);

      expect(response.body).to.have.property("status", "success");
      expect(response.body.payload).to.be.an("array");
      expect(response.body.payload).to.have.lengthOf(0);
    });
  });

  // Test para actualizar mascota (PUT /api/pets/:pid)
  describe("PUT /api/pets/:pid", function () {
    beforeEach(async function () {
      // Crear una mascota antes de cada test de actualización
      const createResponse = await requester
        .post("/api/pets")
        .send(mockPetData);
      
      petId = createResponse.body.payload._id;
    });

    it("debe actualizar correctamente el nombre de una mascota", async function () {
      const updatedData = {
        name: "Nuevo Nombre Actualizado"
      };

      const response = await requester
        .put(`/api/pets/${petId}`)
        .send(updatedData)
        .expect(200);

      expect(response.body).to.have.property("status", "success");
      expect(response.body).to.have.property("message", "pet updated");

      // Verificar que realmente se actualizó
      const allPetsResponse = await requester.get("/api/pets");
      const updatedPet = allPetsResponse.body.payload.find(pet => pet._id === petId);
      expect(updatedPet.name).to.equal(updatedData.name);
    });

    it("debe actualizar correctamente la especie de una mascota", async function () {
      const updatedData = {
        specie: "Nueva Especie"
      };

      const response = await requester
        .put(`/api/pets/${petId}`)
        .send(updatedData)
        .expect(200);

      expect(response.body).to.have.property("status", "success");
      expect(response.body).to.have.property("message", "pet updated");

      // Verificar que realmente se actualizó
      const allPetsResponse = await requester.get("/api/pets");
      const updatedPet = allPetsResponse.body.payload.find(pet => pet._id === petId);
      expect(updatedPet.specie).to.equal(updatedData.specie);
    });

    it("debe actualizar múltiples campos a la vez", async function () {
      const updatedData = {
        name: "Nombre Completamente Nuevo",
        specie: "Especie Diferente",
        adopted: true
      };

      const response = await requester
        .put(`/api/pets/${petId}`)
        .send(updatedData)
        .expect(200);

      expect(response.body).to.have.property("status", "success");
      expect(response.body).to.have.property("message", "pet updated");

      // Verificar que realmente se actualizó
      const allPetsResponse = await requester.get("/api/pets");
      const updatedPet = allPetsResponse.body.payload.find(pet => pet._id === petId);
      expect(updatedPet.name).to.equal(updatedData.name);
      expect(updatedPet.specie).to.equal(updatedData.specie);
      expect(updatedPet.adopted).to.be.true;
    });
  });

  // Test para eliminar mascota (DELETE /api/pets/:pid)
  describe("DELETE /api/pets/:pid", function () {
    beforeEach(async function () {
      // Crear una mascota antes de cada test de eliminación
      const createResponse = await requester
        .post("/api/pets")
        .send(mockPetData);
      
      petId = createResponse.body.payload._id;
    });

    it("debe eliminar correctamente una mascota", async function () {
      const response = await requester
        .delete(`/api/pets/${petId}`)
        .expect(200);

      expect(response.body).to.have.property("status", "success");
      expect(response.body).to.have.property("message", "pet deleted");
      
      // Verificar que la mascota ya no está en la lista
      const allPetsResponse = await requester.get("/api/pets");
      const pets = allPetsResponse.body.payload;
      const deletedPet = pets.find(pet => pet._id === petId);
      expect(deletedPet).to.not.exist;
    });

    it("debe devolver éxito al intentar eliminar mascota inexistente", async function () {
      const nonExistentId = new mongoose.Types.ObjectId();
      const response = await requester
        .delete(`/api/pets/${nonExistentId}`)
        .expect(200);

      expect(response.body).to.have.property("status", "success");
      expect(response.body).to.have.property("message", "pet deleted");
    });
  });

  // Test adicional: Verificar el MockingModule
  describe("MockingModule", function () {
    it("debe generar mascotas válidas", async function () {
      const mockPets = await MockingModule.generatePetsForDB(3);
      
      expect(mockPets).to.be.an("array");
      expect(mockPets).to.have.lengthOf(3);
      
      mockPets.forEach(pet => {
        expect(pet).to.have.property("name");
        expect(pet).to.have.property("specie");
        expect(pet).to.have.property("birthDate");
        expect(pet.adopted).to.be.false;
      });
    });
  });
});