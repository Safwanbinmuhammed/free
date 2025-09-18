title: String,
ingredients: Array,
instructions: String,

validate() {
    if (!this.title || typeof this.title !== 'string') {
        throw new Error('Title is required and must be a string.');
    }
    if (!Array.isArray(this.ingredients) || this.ingredients.length === 0) {
        throw new Error('Ingredients are required and must be an array.');
    }
    if (!this.instructions || typeof this.instructions !== 'string') {
        throw new Error('Instructions are required and must be a string.');
    }
}
}

module.exports = Recipe;