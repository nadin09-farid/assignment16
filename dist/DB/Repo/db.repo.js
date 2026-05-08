class DBRepo {
    Model;
    constructor(Model) {
        this.Model = Model;
    }
    async create({ data, options }) {
        return await this.Model.create(data, options);
    }
    async findOne({ filter, projection, options, }) {
        return await this.Model.findOne(filter, projection, options);
    }
    async findById({ id, projection, options, }) {
        return await this.Model.findById(id, projection, options);
    }
    async updateOne({ filter, update, options }) {
        return await this.Model.updateOne(filter, update, options);
    }
}
export default DBRepo;
//# sourceMappingURL=db.repo.js.map