describe('Recipe API', () => {
    const request = require('supertest');
    const app = require('../src/app'); // Adjust the path as necessary

    it('should add a new recipe', async () => {
        const newRecipe = {
            title: 'Pasta Primavera',
            ingredients: ['Pasta', 'Vegetables', 'Olive Oil', 'Garlic'],
            instructions: 'Cook pasta and sauté vegetables in olive oil with garlic.'
        };

        const response = await request(app)
            .post('/api/recipes')
            .send(newRecipe)
            .expect(201);

        expect(response.body).toHaveProperty('id');
        expect(response.body.title).toBe(newRecipe.title);
    });

    it('should get all recipes', async () => {
        const response = await request(app)
            .get('/api/recipes')
            .expect(200);

        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should get a recipe by ID', async () => {
        const response = await request(app)
            .get('/api/recipes/1') // Adjust ID as necessary
            .expect(200);

        expect(response.body).toHaveProperty('id', 1); // Adjust ID as necessary
    });

    it('should return 404 for a non-existent recipe', async () => {
        const response = await request(app)
            .get('/api/recipes/999') // Non-existent ID
            .expect(404);

        expect(response.body.message).toBe('Recipe not found');
    });

    it('should update a recipe by ID', async () => {
        const updatedRecipe = {
            name: 'Updated Spaghetti Carbonara',
            ingredients: ['400g spaghetti', '200g pancetta', '4 eggs', '100g parmesan cheese', 'Black pepper', 'Salt'],
            instructions: '1. Cook pasta\n2. Fry pancetta\n3. Mix eggs and cheese\n4. Combine all ingredients\n5. Season with salt'
        };

        const response = await request(app)
            .put('/api/recipes/1')
            .send(updatedRecipe)
            .expect(200);

        expect(response.body.name).toBe(updatedRecipe.name);
        expect(response.body.ingredients).toEqual(updatedRecipe.ingredients);
    });

    it('should return 404 when updating a non-existent recipe', async () => {
        const updatedRecipe = {
            name: 'Non-existent Recipe'
        };

        const response = await request(app)
            .put('/api/recipes/999')
            .send(updatedRecipe)
            .expect(404);

        expect(response.body.message).toBe('Recipe not found');
    });

    it('should delete a recipe by ID', async () => {
        const response = await request(app)
            .delete('/api/recipes/1')
            .expect(200);

        expect(response.body.message).toBe('Recipe deleted successfully');
    });

    it('should return 404 when deleting a non-existent recipe', async () => {
        const response = await request(app)
            .delete('/api/recipes/999')
            .expect(404);

        expect(response.body.message).toBe('Recipe not found');
    });
});
